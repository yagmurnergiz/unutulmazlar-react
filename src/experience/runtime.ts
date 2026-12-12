import type Lenis from "lenis";

/**
 * Mutable, non-reactive state shared between DOM, GSAP and the render loop.
 * The render loop reads it every frame, so it must never trigger React renders.
 */
export interface SequenceValues {
  /** neighbours on the rail retreat into darkness 0..1 */
  retreat: number;
  /** sleeve presence 0..1 */
  sleeve: number;
  /** sleeve offset along the disc plane (units) */
  sleeveX: number;
  /** disc offset along its own plane while handled near the sleeve */
  vinylX: number;
  /** 0 floating in the selector, 1 seated in the playback device */
  seat: number;
  /** playback device presence 0..1 */
  device: number;
  /** tonearm swing 0 = rest, 1 = over the lead-in groove */
  arm: number;
  /** stylus lift 1 = raised, 0 = in the groove */
  lift: number;
  /** discovery: the record retreats into darkness */
  exit: number;
}

export const runtime = {
  lenis: null as Lenis | null,
  scrollY: 0,
  viewportH: 1,
  /** absolute document offsets for each chapter section, measured on refresh */
  sections: {} as Record<string, { top: number; height: number }>,
  pointer: { x: 0, y: 0 },
  audioLevel: 0,
  /** current platter speed in rad/s (smoothed) and its target */
  spin: 0,
  targetSpin: 0,
  /** continuous rail position; integer = a record exactly at the centre */
  railPos: 0,
  /** live drag offset in rail units, added on top of railPos */
  dragOffset: 0,
  /** a click that ends a drag must not also select or enter */
  dragGuardUntil: 0,
  /** the last URL the rail wrote in place; any other path change is a real navigation */
  railUrl: null as string | null,
  /** progress through the selector section: 0 at the rail, 1 when THE RECORD begins */
  entry: 0,
  /** progress through KEEP DIGGING */
  discovery: 0,
  /** continuous position on the KEEP DIGGING shelf; integer = a record in front */
  digPos: 0,
  /** live drag offset on that shelf, in records */
  digDrag: 0,
  seq: {
    retreat: 0,
    sleeve: 0,
    sleeveX: -3.4,
    vinylX: 0,
    seat: 0,
    device: 0,
    arm: 0,
    lift: 1,
    exit: 0,
  } as SequenceValues,
  /** intro dolly 0 (deep darkness) .. 1 (selector framing) */
  intro: 0,
};

/** Rotational speeds (rad/s) for each playback speed. */
export const RPM = {
  r33: (33 + 1 / 3) * ((Math.PI * 2) / 60),
  r45: 45 * ((Math.PI * 2) / 60),
  r78: 78 * ((Math.PI * 2) / 60),
};
export const IDLE_SPIN = 0.18;

export function measureSections() {
  if (typeof document === "undefined") return;
  const out: typeof runtime.sections = {};
  document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((el) => {
    const r = el.getBoundingClientRect();
    out[el.dataset.chapter as string] = { top: r.top + window.scrollY, height: r.height };
  });
  runtime.sections = out;
  runtime.viewportH = window.innerHeight;
}
