import { getRecord } from "@/data";
import { useExperience } from "@/store/experienceStore";
import { useAudio } from "@/store/audioStore";
import { audio } from "@/audio/AudioEngine";
import { runtime, IDLE_SPIN } from "./runtime";

/**
 * SCROLL DOWN = ENTER THAT MEMORY.
 *
 * Every physical value of the entry is a pure function of scroll position,
 * so scrolling back up plays the whole thing in reverse: the needle rises,
 * the record lifts out of the machine, returns to its sleeve and to the rail,
 * and the neighbours come back out of the dark.
 *
 *   0.00–0.12  neighbours retreat into darkness
 *   0.10–0.20  selector controls fade (DOM, via --entry)
 *   0.20–0.36  the record approaches the camera (camera track)
 *   0.30–0.64  its sleeve: in, half out, withdrawn
 *   0.50–0.70  the playback machine rises out of the dark
 *   0.56–0.72  the record turns flat and is set down
 *   0.72–0.80  the tonearm swings over the lead-in
 *   0.80–0.86  the needle lowers; crackle; the song begins
 */
const sm = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

const CONTACT = 0.86;
const DEVICE_AT_REST = 0; // the rail stays clean: the machine rises only as you enter

let wantPlay = false;
let startTimer: number | null = null;
let lastEntryVar = -1;

function progress() {
  const sel = runtime.sections.selector;
  const disc = runtime.sections.discovery;
  const vh = runtime.viewportH;
  const y = runtime.scrollY;
  // the floor keeps the entry a real distance even when the rail collapses (no-WebGL layout)
  runtime.entry = sel ? clamp01(y / Math.max(vh * 0.6, sel.height - vh)) : 0;
  runtime.discovery = disc ? clamp01((y - disc.top + vh * 0.5) / Math.max(1, disc.height - vh * 0.5)) : 0;
}

export function tickChoreography() {
  progress();
  const p = runtime.entry;
  const d = runtime.discovery;
  const s = runtime.seq;

  s.retreat = sm(0, 0.12, p);
  s.sleeve = sm(0.3, 0.4, p) * (1 - sm(0.56, 0.64, p));
  s.sleeveX = -3.4 + 1.62 * sm(0.3, 0.42, p) - 2.0 * sm(0.52, 0.62, p);
  s.vinylX = -0.62 * sm(0.38, 0.46, p) + 0.94 * sm(0.47, 0.55, p) - 0.32 * sm(0.56, 0.64, p);
  s.seat = sm(0.56, 0.72, p);
  s.device = Math.max(DEVICE_AT_REST, sm(0.5, 0.7, p));
  s.arm = sm(0.72, 0.8, p) * (1 - sm(0.3, 0.5, d));
  s.lift = Math.max(1 - sm(0.8, CONTACT, p), sm(0.15, 0.3, d));
  s.exit = sm(0.35, 0.8, d);

  // DOM reads entry through a CSS custom property (controls fade, names retreat)
  if (Math.abs(p - lastEntryVar) > 0.002) {
    lastEntryVar = p;
    const root = document.documentElement;
    root.style.setProperty("--entry", p.toFixed(3));
    root.dataset.inside = p > 0.12 ? "true" : "false";
  }

  syncAudio(p, d);
}

/** The song follows the needle: down in the groove it plays, lifted it fades. */
function syncAudio(p: number, d: number) {
  const st = useExperience.getState();
  if (!st.hasEntered || !st.activeSlug) return;
  const shouldPlay = p >= CONTACT && d < 0.2;
  const shouldStop = p < CONTACT - 0.04 || d > 0.26;

  if (shouldPlay && !wantPlay) {
    wantPlay = true;
    audio.playFx("needle", 0.8);
    audio.setCrackle(0.34, 0.2);
    if (startTimer) window.clearTimeout(startTimer);
    const slug = st.activeSlug;
    startTimer = window.setTimeout(() => {
      startTimer = null;
      const record = getRecord(slug);
      if (record && wantPlay && !audio.userPaused) void audio.play(record);
    }, 420);
  } else if (shouldStop && wantPlay) {
    wantPlay = false;
    if (startTimer) window.clearTimeout(startTimer);
    startTimer = null;
    if (d > 0.26) audio.playFx("mechanism", 0.55);
    audio.stop(1.6);
    audio.userPaused = false;
  }

  // the record turns slowly on the rail, rests still on the platter until the song
  if (!wantPlay && useAudio.getState().status !== "playing") {
    runtime.targetSpin = runtime.seq.seat < 0.3 ? IDLE_SPIN : 0;
  }
}

/** Called when the active record changes at the rail: nothing may keep playing. */
export function resetForNewRecord() {
  if (wantPlay) {
    wantPlay = false;
    audio.stop(1.2);
  }
  audio.userPaused = false;
}
