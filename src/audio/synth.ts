import type { PlaceholderScore } from "@/data/types";

/**
 * Synthesised foley and placeholder music. Everything is generated at
 * runtime, so the archive ships no copyrighted or third-party audio.
 */

type Ctx = BaseAudioContext;

function buffer(ctx: Ctx, seconds: number, channels = 2) {
  return ctx.createBuffer(channels, Math.max(1, Math.floor(ctx.sampleRate * seconds)), ctx.sampleRate);
}

/** Loopable vinyl surface noise: sparse pops, soft hiss, faint rumble. */
export function makeCrackle(ctx: Ctx, seconds = 7) {
  const b = buffer(ctx, seconds);
  const sr = ctx.sampleRate;
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let pink = 0;
    let rumble = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      pink = pink * 0.97 + w * 0.03;
      rumble = rumble * 0.999 + w * 0.001;
      d[i] = pink * 0.05 + rumble * 0.6;
    }
    // pops: short decaying clicks with random polarity
    const pops = Math.floor(seconds * 26);
    for (let p = 0; p < pops; p++) {
      const at = Math.floor(Math.random() * (d.length - 400));
      const amp = Math.pow(Math.random(), 3) * 0.55 + 0.02;
      const len = 30 + Math.floor(Math.random() * 180);
      const sign = Math.random() < 0.5 ? -1 : 1;
      for (let k = 0; k < len; k++) d[at + k] += sign * amp * Math.exp(-k / (len * 0.18)) * (k % 2 ? 1 : -0.6);
    }
    // a couple of louder ticks per loop, like dust in the groove
    for (let p = 0; p < 2; p++) {
      const at = Math.floor(Math.random() * (d.length - sr * 0.01));
      for (let k = 0; k < 90; k++) d[at + k] += (Math.random() * 2 - 1) * 0.5 * Math.exp(-k / 20);
    }
    // crossfade the loop seam
    const fade = Math.floor(sr * 0.05);
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      d[i] = d[i] * t + d[d.length - fade + i] * (1 - t);
    }
  }
  return b;
}

/** Stylus meeting the lead-in groove: a low thump, a scuff, then grain. */
export function makeNeedleDrop(ctx: Ctx) {
  const b = buffer(ctx, 0.9);
  const sr = ctx.sampleRate;
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / sr;
      const thump = Math.sin(2 * Math.PI * 58 * t) * Math.exp(-t * 22) * 0.9;
      const w = Math.random() * 2 - 1;
      lp = lp * 0.82 + w * 0.18;
      const scuff = lp * Math.exp(-t * 35) * 0.7;
      const tail = w * 0.03 * Math.exp(-t * 4);
      d[i] = thump + scuff + tail;
    }
  }
  return b;
}

/** Paper sliding over vinyl. */
export function makeSleeveFriction(ctx: Ctx, seconds = 1.1) {
  const b = buffer(ctx, seconds);
  const sr = ctx.sampleRate;
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let bp1 = 0;
    let bp2 = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / d.length;
      const env = Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 1.5;
      const w = Math.random() * 2 - 1;
      // crude band-pass: difference of two one-pole lowpasses
      bp1 = bp1 * 0.6 + w * 0.4;
      bp2 = bp2 * 0.93 + w * 0.07;
      const grainMod = 0.7 + 0.3 * Math.sin(i / sr * 2 * Math.PI * (9 + t * 6));
      d[i] = (bp1 - bp2) * env * grainMod * 0.35;
    }
  }
  return b;
}

/** Tonearm lift/cue mechanism: a damped double click. */
export function makeMechanism(ctx: Ctx) {
  const b = buffer(ctx, 0.35);
  const sr = ctx.sampleRate;
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    const click = (at: number, amp: number) => {
      const s = Math.floor(at * sr);
      for (let k = 0; k < 600 && s + k < d.length; k++) {
        const t = k / sr;
        d[s + k] += (Math.sin(2 * Math.PI * 1900 * t) * 0.4 + (Math.random() * 2 - 1) * 0.6) * amp * Math.exp(-t * 180);
      }
    };
    click(0.005, 0.25);
    click(0.11, 0.14);
  }
  return b;
}

/** The rail moving one record: a soft felt-and-wood knock, barely there. */
export function makeTick(ctx: Ctx) {
  const b = buffer(ctx, 0.12);
  const sr = ctx.sampleRate;
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / sr;
      const w = Math.random() * 2 - 1;
      lp = lp * 0.7 + w * 0.3;
      d[i] = (Math.sin(2 * Math.PI * 180 * t) * 0.5 + lp * 0.5) * Math.exp(-t * 60) * 0.5;
    }
  }
  return b;
}

/** Room tone: brown noise, very low, gives the darkness a size. */
export function makeRoomTone(ctx: Ctx, seconds = 9) {
  const b = buffer(ctx, seconds);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 2.4;
    }
    const fade = Math.floor(ctx.sampleRate * 0.4);
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      d[i] = d[i] * t + d[d.length - fade + i] * (1 - t);
    }
  }
  return b;
}

/** A radio dial passing stations: filtered static with a drifting carrier. */
export function makeRadioTuning(ctx: Ctx, seconds = 1.8) {
  const b = buffer(ctx, seconds);
  const sr = ctx.sampleRate;
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let bp1 = 0;
    let bp2 = 0;
    let phase = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / d.length;
      const env = Math.sin(Math.PI * t) ** 0.8;
      const w = Math.random() * 2 - 1;
      bp1 = bp1 * 0.4 + w * 0.6;
      bp2 = bp2 * 0.9 + w * 0.1;
      const freq = 700 + Math.sin(t * Math.PI * 3) * 500;
      phase += (2 * Math.PI * freq) / sr;
      const carrier = Math.sin(phase) * 0.06 * Math.max(0, Math.sin(t * Math.PI * 5));
      d[i] = ((bp1 - bp2) * 0.22 + carrier) * env;
    }
  }
  return b;
}

const MODES: Record<PlaceholderScore["mode"], number[]> = {
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  major: [0, 2, 4, 5, 7, 9, 11],
};

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

/**
 * Renders a 30-second placeholder "tone study" for a record. It is audibly a
 * placeholder (soft pads and a plucked line), stands in until a licensed
 * preview URL is supplied, and gives the music-reactive lighting a signal.
 */
export async function renderPlaceholder(score: PlaceholderScore, seconds = 30, sampleRate = 44100): Promise<AudioBuffer> {
  const OfflineCtx: typeof OfflineAudioContext =
    window.OfflineAudioContext ?? (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext }).webkitOfflineAudioContext;
  const ctx = new OfflineCtx(2, Math.floor(sampleRate * seconds), sampleRate);
  const scale = MODES[score.mode];
  const beat = 60 / score.bpm;
  const bar = beat * 4;
  const deg = (d: number, oct = 0) => score.root + scale[((d % 7) + 7) % 7] + 12 * (Math.floor(d / 7) + oct);

  const master = ctx.createGain();
  master.gain.value = 0.55;
  const warm = ctx.createBiquadFilter();
  warm.type = "lowpass";
  warm.frequency.value = 3200;
  warm.connect(master);
  master.connect(ctx.destination);

  // tape wow, shared
  const wow = ctx.createOscillator();
  wow.frequency.value = 0.55;
  const wowDepth = ctx.createGain();
  wowDepth.gain.value = 4; // cents
  wow.connect(wowDepth);
  wow.start();

  const progression = [0, 5, 3, 4, 0, 5, 6, 4];
  const bars = Math.ceil(seconds / bar);

  for (let b = 0; b < bars; b++) {
    const t0 = b * bar;
    const root = progression[b % progression.length];
    // pad chord
    [0, 2, 4].forEach((iv, k) => {
      const f = mtof(deg(root + iv, 0));
      [-6, 6].forEach((det) => {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = f;
        o.detune.value = det;
        wowDepth.connect(o.detune);
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.setValueAtTime(500, t0);
        lp.frequency.linearRampToValueAtTime(1100 + k * 120, t0 + bar * 0.5);
        lp.frequency.linearRampToValueAtTime(600, t0 + bar);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t0);
        g.gain.linearRampToValueAtTime(0.028, t0 + 0.6);
        g.gain.setValueAtTime(0.028, t0 + bar - 0.4);
        g.gain.linearRampToValueAtTime(0, t0 + bar + 0.2);
        o.connect(lp).connect(g).connect(warm);
        o.start(t0);
        o.stop(t0 + bar + 0.3);
      });
    });
    // bass
    const bo = ctx.createOscillator();
    bo.type = "sine";
    bo.frequency.value = mtof(deg(root, -2));
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0, t0);
    bg.gain.linearRampToValueAtTime(0.22, t0 + 0.04);
    bg.gain.exponentialRampToValueAtTime(0.06, t0 + bar * 0.9);
    bg.gain.linearRampToValueAtTime(0, t0 + bar);
    bo.connect(bg).connect(warm);
    bo.start(t0);
    bo.stop(t0 + bar);
    // plucked line: eighths, some rests, walking the chord
    for (let s = 0; s < 8; s++) {
      if ((b * 8 + s) % 5 === 3) continue;
      const tt = t0 + s * (beat / 2);
      const note = deg(root + [0, 2, 4, 7, 4, 2, 4, 5][s], 1);
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = mtof(note);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, tt);
      g.gain.linearRampToValueAtTime(0.07, tt + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0008, tt + beat * 0.9);
      const pan = ctx.createStereoPanner();
      pan.pan.value = s % 2 ? 0.25 : -0.25;
      o.connect(g).connect(pan).connect(warm);
      o.start(tt);
      o.stop(tt + beat);
    }
    // soft brushed pulse on 2 and 4
    [1, 3].forEach((q) => {
      const tt = t0 + q * beat;
      const nb = buffer(ctx, 0.12, 1);
      const d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.25));
      const src = ctx.createBufferSource();
      src.buffer = nb;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 5000;
      const g = ctx.createGain();
      g.gain.value = 0.05;
      src.connect(hp).connect(g).connect(master);
      src.start(tt);
    });
  }
  // fade in/out
  master.gain.setValueAtTime(0, 0);
  master.gain.linearRampToValueAtTime(0.55, 1.2);
  master.gain.setValueAtTime(0.55, seconds - 2.5);
  master.gain.linearRampToValueAtTime(0, seconds);
  return ctx.startRendering();
}
