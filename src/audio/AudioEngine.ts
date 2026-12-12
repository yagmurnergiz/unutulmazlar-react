import type { RecordEntry } from "@/data/types";
import { useAudio, writePref } from "@/store/audioStore";
import { runtime } from "@/experience/runtime";
import { FORMAT } from "@/experience/media";
import {
  makeCrackle,
  makeMechanism,
  makeNeedleDrop,
  makeRadioTuning,
  makeRoomTone,
  makeSleeveFriction,
  makeTick,
  renderPlaceholder,
} from "./synth";

type Fx = "needle" | "sleeve" | "mechanism" | "radio" | "tick";

/**
 * A prepared recording.
 *  media   a supplied file, streamed through an <audio> element into the graph.
 *          Nothing is decoded up front, so a seven-minute song costs a few MB,
 *          not the ~140 MB a fully decoded buffer would.
 *  buffer  the short synthesised study, for records without a supplied file.
 */
type Track =
  | { kind: "media"; el: HTMLAudioElement; node: MediaElementAudioSourceNode; placeholder: false; start: number; end: number; duration: number }
  | { kind: "buffer"; buffer: AudioBuffer; placeholder: true; start: number; end: number; duration: number };

/** One sounding instance of a track, with its own fade. */
interface Voice {
  gain: GainNode;
  position(): number;
  stop(fade: number, brake: boolean): void;
}

const MAX_TRACKS = 3; // the current record, the one just left, the one about to be entered

/**
 * Centralised audio. One AudioContext, created on the visitor's first click
 * (ENTER ARCHIVE), never before. Buses:
 *
 *   music voice ─ voice gain ─┬─ analyser
 *                             └─ musicGain ─┐
 *   fx ─────────────────────────────────────┼─ master ─ destination
 *   crackle ────────────────────────────────┤
 *   ambience ───────────────────────────────┘
 *
 * Only one music voice exists at a time; starting one fades the previous out.
 * Every public method is safe to call when audio is unavailable: the
 * experience continues silently.
 */
class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private musicGain!: GainNode;
  private fxGain!: GainNode;
  private crackleGain!: GainNode;
  private ambGain!: GainNode;
  private analyser!: AnalyserNode;
  private analyserData!: Uint8Array<ArrayBuffer>;
  private fx: Partial<Record<Fx, AudioBuffer>> = {};
  private tracks = new Map<string, Promise<Track | null>>();
  private current: { slug: string; track: Track; rpm: number } | null = null;
  private voice: Voice | null = null;
  /** every play()/stop() takes a ticket; a play that resolves after a newer request is dropped */
  private ticket = 0;
  /** music voices still producing sound (including ones fading out) */
  private live = 0;
  /** the visitor paused by hand; the needle choreography will not restart the song */
  userPaused = false;
  private offset = 0;
  private crackleSrc: AudioBufferSourceNode | null = null;
  private roomSrc: AudioBufferSourceNode | null = null;
  private uiTimer: number | null = null;
  private levelSmoothed = 0;

  get available() {
    return this.ctx !== null;
  }

  /** Must be called from a user gesture. */
  async unlock() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") await this.ctx.resume().catch(() => undefined);
      return;
    }
    try {
      const Ctor: typeof AudioContext =
        window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctor({ latencyHint: "interactive" });
      this.ctx = ctx;
      this.master = ctx.createGain();
      this.musicGain = ctx.createGain();
      this.fxGain = ctx.createGain();
      this.crackleGain = ctx.createGain();
      this.ambGain = ctx.createGain();
      this.analyser = ctx.createAnalyser();
      this.analyser.fftSize = 512;
      this.analyser.smoothingTimeConstant = 0.6;
      this.analyserData = new Uint8Array(new ArrayBuffer(this.analyser.fftSize));

      this.musicGain.connect(this.master);
      this.analyser.connect(this.musicGain);
      this.fxGain.gain.value = 0.7;
      this.fxGain.connect(this.master);
      this.crackleGain.gain.value = 0;
      this.crackleGain.connect(this.master);
      this.ambGain.gain.value = 0;
      this.ambGain.connect(this.master);
      this.master.connect(ctx.destination);
      this.applyVolume();

      this.fx = {
        needle: makeNeedleDrop(ctx),
        sleeve: makeSleeveFriction(ctx),
        mechanism: makeMechanism(ctx),
        radio: makeRadioTuning(ctx),
        tick: makeTick(ctx),
      };
      if (ctx.state === "suspended") await ctx.resume().catch(() => undefined);
      useAudio.getState().set({ unlocked: true });
      this.uiTimer = window.setInterval(() => this.publishPosition(), 250);
    } catch (err) {
      console.warn("[audio] unavailable, continuing silently", err);
      this.ctx = null;
      useAudio.getState().set({ status: "error" });
    }
  }

  applyVolume() {
    if (!this.ctx) return;
    const { muted, volume } = useAudio.getState();
    const target = muted ? 0 : volume;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
  }

  setMuted(muted: boolean) {
    useAudio.getState().set({ muted });
    writePref("unutulmazlar:muted", muted);
    this.applyVolume();
  }

  setVolume(volume: number) {
    const v = Math.max(0, Math.min(1, volume));
    useAudio.getState().set({ volume: v });
    writePref("unutulmazlar:volume", v);
    this.applyVolume();
  }

  /** Low room tone. Present from ENTER, under everything. */
  startRoomTone() {
    if (!this.ctx || this.roomSrc) return;
    const src = this.ctx.createBufferSource();
    src.buffer = makeRoomTone(this.ctx);
    src.loop = true;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 260;
    src.connect(lp).connect(this.ambGain);
    src.start();
    this.roomSrc = src;
    this.ambGain.gain.setTargetAtTime(0.09, this.ctx.currentTime, 1.2);
  }

  playFx(name: Fx, gain = 1) {
    if (!this.ctx) return;
    const b = this.fx[name];
    if (!b) return;
    const src = this.ctx.createBufferSource();
    src.buffer = b;
    const g = this.ctx.createGain();
    g.gain.value = gain;
    src.connect(g).connect(this.fxGain);
    src.start();
  }

  /** Surface noise level: 0 silent, ~0.35 between songs, ~0.12 under music. */
  setCrackle(level: number, time = 0.4) {
    if (!this.ctx) return;
    if (!this.crackleSrc && level > 0) {
      const src = this.ctx.createBufferSource();
      src.buffer = makeCrackle(this.ctx);
      src.loop = true;
      const hp = this.ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 120;
      src.connect(hp).connect(this.crackleGain);
      src.start();
      this.crackleSrc = src;
    }
    this.crackleGain.gain.setTargetAtTime(level * 0.35, this.ctx.currentTime, time / 3);
  }

  private manifestJob: Promise<Set<string> | null> | null = null;
  /** The recordings present in public/audio; null when the list itself is unavailable. */
  private manifest() {
    if (!this.manifestJob) {
      this.manifestJob = fetch("/audio-manifest.json")
        .then((r) => (r.ok ? r.json() : null))
        .then((j: { files?: string[] } | null) => (j?.files ? new Set(j.files) : null))
        .catch(() => null);
    }
    return this.manifestJob;
  }

  /** Open a supplied recording as a streamed element; resolves once its duration is known. */
  private openMedia(record: RecordEntry): Promise<Track | null> {
    const ctx = this.ctx;
    if (!ctx) return Promise.resolve(null);
    return new Promise((resolve) => {
      const el = new Audio();
      el.preload = "auto";
      // a turntable changes pitch with speed; so does the song while the platter spins up
      el.preservesPitch = false;
      (el as HTMLAudioElement & { webkitPreservesPitch?: boolean }).webkitPreservesPitch = false;
      const done = (ok: boolean) => {
        window.clearTimeout(timer);
        el.onloadedmetadata = null;
        el.onerror = null;
        if (!ok || !Number.isFinite(el.duration)) {
          console.warn(`[audio] ${record.audio.src} could not be opened`);
          el.removeAttribute("src");
          el.load();
          resolve(null);
          return;
        }
        const duration = el.duration;
        const end = Math.min(duration, record.audio.end ?? duration);
        // a start that does not fit the file falls back to the beginning rather than failing
        const start = record.audio.start !== undefined && record.audio.start < end - 5 ? record.audio.start : 0;
        const node = ctx.createMediaElementSource(el);
        resolve({ kind: "media", el, node, placeholder: false, start, end, duration });
      };
      const timer = window.setTimeout(() => done(false), 20000);
      el.onloadedmetadata = () => done(true);
      el.onerror = () => done(false);
      el.src = record.audio.src;
    });
  }

  /**
   * Prepare the record's own recording from `record.audio.src`. When the file
   * is not in the archive (absent from the manifest, or it fails to open) a
   * synthesised study stands in for records that have one, and the player says so.
   */
  prepare(record: RecordEntry): Promise<Track | null> {
    const hit = this.tracks.get(record.slug);
    if (hit) {
      // most recently used goes to the back of the queue
      this.tracks.delete(record.slug);
      this.tracks.set(record.slug, hit);
      return hit;
    }
    // before the visitor has entered there is no AudioContext: do not cache that answer
    if (!this.ctx) return Promise.resolve(null);
    const job = (async (): Promise<Track | null> => {
      const available = await this.manifest();
      if (available === null || available.has(record.audio.src)) {
        const media = await this.openMedia(record);
        if (media) return media;
      }
      if (!record.audio.placeholder) return null;
      try {
        const buffer = await renderPlaceholder(record.audio.placeholder, 30, this.ctx?.sampleRate ?? 44100);
        return { kind: "buffer", buffer, placeholder: true, start: 0, end: buffer.duration, duration: buffer.duration };
      } catch {
        return null;
      }
    })();
    this.tracks.set(record.slug, job);
    // a failed load is not remembered: the next needle drop tries again
    void job.then((t) => {
      if (!t && this.tracks.get(record.slug) === job) this.tracks.delete(record.slug);
    });
    this.evict();
    return job;
  }

  /** Keep at most MAX_TRACKS prepared; release the oldest, never the one playing. */
  private evict() {
    for (const [slug, job] of this.tracks) {
      if (this.tracks.size <= MAX_TRACKS) break;
      if (slug === this.current?.slug) continue;
      this.tracks.delete(slug);
      void job.then((t) => {
        if (t?.kind === "media") {
          t.el.pause();
          t.node.disconnect();
          t.el.removeAttribute("src");
          t.el.load();
        }
      });
    }
  }

  /** Begin playback of a record at its needle point (or resume if it is current). */
  async play(record: RecordEntry) {
    const rpm = FORMAT[record.media.format].rpm;
    const ticket = ++this.ticket;
    this.userPaused = false;
    if (!this.ctx) {
      // no audio: the platter still turns
      runtime.targetSpin = rpm;
      return;
    }
    const store = useAudio.getState();
    store.set({ title: record.song.title, artist: record.artist.name, status: "loading" });
    const track = await this.prepare(record);
    // superseded while loading (another record chosen, or the needle lifted): do nothing
    if (ticket !== this.ticket) return;
    if (!track) {
      store.set({ status: "error" });
      runtime.targetSpin = rpm;
      return;
    }
    store.set({ isPlaceholder: track.placeholder });
    if (this.current?.slug !== record.slug) {
      this.stopVoice(0.6, false);
      this.current = { slug: record.slug, track, rpm };
      this.offset = track.start;
    }
    this.startVoice(true);
  }

  private startVoice(rampUp: boolean) {
    if (!this.ctx || !this.current) return;
    const ctx = this.ctx;
    this.stopVoice(0.05, false);
    const { track } = this.current;
    const g = ctx.createGain();
    const now = ctx.currentTime;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(1, now + (rampUp ? 0.9 : 0.3));
    g.connect(this.analyser);
    this.voice = track.kind === "media" ? this.mediaVoice(track, g, rampUp) : this.bufferVoice(track, g, rampUp);
    runtime.targetSpin = this.current.rpm;
    useAudio.getState().set({ status: "playing", duration: track.duration });
    this.setCrackle(0.14);
  }

  private mediaVoice(track: Extract<Track, { kind: "media" }>, g: GainNode, rampUp: boolean): Voice {
    const { el, node, start, end } = track;
    // the element's single source node moves to this voice's gain
    node.disconnect();
    node.connect(g);
    const id = Symbol("voice");
    (el as HTMLAudioElement & { __voice?: symbol }).__voice = id;
    const mine = () => (el as HTMLAudioElement & { __voice?: symbol }).__voice === id;
    let rateTimer: number | null = null;
    const rampRate = (from: number, to: number, seconds: number) => {
      if (rateTimer) window.clearInterval(rateTimer);
      const t0 = performance.now();
      el.playbackRate = from;
      rateTimer = window.setInterval(() => {
        const k = Math.min(1, (performance.now() - t0) / (seconds * 1000));
        el.playbackRate = from + (to - from) * k * (2 - k);
        if (k >= 1 && rateTimer) window.clearInterval(rateTimer), (rateTimer = null);
      }, 30);
    };
    // loop the song's own region while the visitor explores
    el.ontimeupdate = () => {
      if (mine() && el.currentTime >= end - 0.12) el.currentTime = start;
    };
    el.onended = () => {
      if (!mine()) return;
      el.currentTime = start;
      void el.play().catch(() => undefined);
    };
    el.currentTime = this.wrap(this.offset);
    if (rampUp) rampRate(0.72, 1, 0.8);
    else el.playbackRate = 1;
    this.live++;
    void el.play().catch((err) => {
      console.warn("[audio] playback was refused", err);
      useAudio.getState().set({ status: "error" });
    });
    let stopped = false;
    return {
      gain: g,
      position: () => el.currentTime,
      stop: (fade, brake) => {
        if (stopped) return;
        stopped = true;
        const ctx = this.ctx!;
        const now = ctx.currentTime;
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(g.gain.value, now);
        g.gain.linearRampToValueAtTime(0, now + fade);
        if (brake) rampRate(el.playbackRate, 0.55, fade);
        window.setTimeout(() => {
          if (rateTimer) window.clearInterval(rateTimer);
          // only pause if no newer voice has taken the element meanwhile
          if (mine()) el.pause();
          g.disconnect();
          this.live--;
        }, fade * 1000 + 60);
      },
    };
  }

  private bufferVoice(track: Extract<Track, { kind: "buffer" }>, g: GainNode, rampUp: boolean): Voice {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = track.buffer;
    src.loop = true;
    src.loopStart = track.start;
    src.loopEnd = track.end;
    const now = ctx.currentTime;
    if (rampUp) {
      src.playbackRate.setValueAtTime(0.72, now);
      src.playbackRate.exponentialRampToValueAtTime(1, now + 0.8);
    }
    src.connect(g);
    this.live++;
    src.onended = () => {
      this.live--;
      g.disconnect();
    };
    const offset = this.wrap(this.offset);
    src.start(now, offset);
    const startedAt = now - offset;
    return {
      gain: g,
      position: () => this.wrap(ctx.currentTime - startedAt),
      stop: (fade, brake) => {
        const t = ctx.currentTime;
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(g.gain.value, t);
        g.gain.linearRampToValueAtTime(0, t + fade);
        if (brake) {
          src.playbackRate.cancelScheduledValues(t);
          src.playbackRate.setValueAtTime(src.playbackRate.value, t);
          src.playbackRate.linearRampToValueAtTime(0.55, t + fade);
        }
        src.stop(t + fade + 0.05);
      },
    };
  }

  private stopVoice(fade: number, brake: boolean) {
    if (!this.voice) return;
    this.voice.stop(fade, brake);
    this.voice = null;
  }

  pause() {
    if (!this.ctx || !this.current || !this.voice) return;
    this.offset = this.wrap(this.voice.position());
    this.stopVoice(0.5, true);
    runtime.targetSpin = 0;
    this.userPaused = true;
    this.setCrackle(0.06);
    useAudio.getState().set({ status: "paused" });
  }

  resume() {
    if (!this.ctx || !this.current) return;
    this.userPaused = false;
    this.startVoice(true);
  }

  toggle(record: RecordEntry) {
    const s = useAudio.getState().status;
    if (s === "playing") this.pause();
    else if (this.current?.slug === record.slug && s === "paused") this.resume();
    else void this.play(record);
  }

  /** Needle up: fade the song, keep the surface quiet. */
  stop(fade = 1.2) {
    this.ticket++; // cancels any play() still loading
    this.stopVoice(fade, true);
    this.current = null;
    this.offset = 0;
    runtime.targetSpin = 0;
    this.setCrackle(0, fade);
    useAudio.getState().set({ status: "idle", position: 0 });
    this.evict();
  }

  isCurrent(slug: string) {
    return this.current?.slug === slug;
  }

  private publishPosition() {
    if (!this.voice || useAudio.getState().status !== "playing") return;
    useAudio.getState().set({ position: this.voice.position() });
  }

  /** Read-out for automated checks (?debug): what is sounding, where, how loud, how many voices. */
  debugState() {
    return {
      slug: this.voice ? (this.current?.slug ?? null) : null,
      position: this.voice ? Math.round(this.voice.position() * 10) / 10 : null,
      start: this.current?.track.start ?? null,
      kind: this.current?.track.kind ?? null,
      liveSources: this.live,
      prepared: this.tracks.size,
      level: Math.round(this.levelSmoothed * 1000) / 1000,
      state: this.ctx?.state ?? "none",
    };
  }

  /** ?debug only: jump the playing recording, to test the loop without waiting minutes. */
  debugSeek(seconds: number) {
    if (this.current?.track.kind === "media") this.current.track.el.currentTime = seconds;
    return this.current?.track.end ?? null;
  }

  /** Map elapsed time onto the looping region, so position and resume stay truthful. */
  private wrap(t: number) {
    if (!this.current) return t;
    const { start, end } = this.current.track;
    if (t <= end) return Math.max(0, t);
    return start + ((t - start) % Math.max(1, end - start));
  }

  /** Smoothed RMS of the music bus, 0..1. Called from the render loop. */
  level() {
    if (!this.ctx || !this.voice) {
      this.levelSmoothed *= 0.92;
      return this.levelSmoothed;
    }
    this.analyser.getByteTimeDomainData(this.analyserData);
    let sum = 0;
    for (let i = 0; i < this.analyserData.length; i++) {
      const v = (this.analyserData[i] - 128) / 128;
      sum += v * v;
    }
    const rms = Math.min(1, Math.sqrt(sum / this.analyserData.length) * 4);
    this.levelSmoothed += (rms - this.levelSmoothed) * 0.12;
    return this.levelSmoothed;
  }

  dispose() {
    if (this.uiTimer) window.clearInterval(this.uiTimer);
    void this.ctx?.close();
    this.ctx = null;
  }
}

export const audio = new AudioEngine();

if (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("debug")) {
  const w = window as unknown as { __unutulmazlarAudio: () => object; __unutulmazlarAudioSeek: (s: number) => number | null };
  w.__unutulmazlarAudio = () => audio.debugState();
  w.__unutulmazlarAudioSeek = (s) => audio.debugSeek(s);
}
