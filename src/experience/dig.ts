import gsap from "gsap";
import { useExperience } from "@/store/experienceStore";
import { runtime } from "./runtime";
import { audio } from "@/audio/AudioEngine";

/**
 * KEEP DIGGING is a second rail: every other record, oldest first.
 * LEFT / RIGHT walks through time; it stops at both ends rather than wrapping,
 * because the order is chronological.
 */

let count = 0;
let tween: gsap.core.Tween | null = null;

/** The shelf takes input once its records have come out of the dark. */
export function canDig() {
  const st = useExperience.getState();
  return count > 0 && st.phase === "ready" && st.chapter === "discovery" && runtime.discovery > 0.45 && !st.searchOpen && !st.menuOpen;
}

/** A new memory brings a new shelf: place it without animating. */
export function resetDig(n: number, index: number) {
  count = n;
  tween?.kill();
  runtime.digPos = index;
  runtime.digDrag = 0;
  useExperience.getState().setDigIndex(index);
}

export function digTo(index: number) {
  if (!count) return;
  const i = Math.max(0, Math.min(count - 1, index));
  const st = useExperience.getState();
  const from = runtime.digPos + runtime.digDrag;
  runtime.digPos = from;
  runtime.digDrag = 0;
  st.setDigIndex(i);
  tween?.kill();
  if (st.reducedMotion) {
    runtime.digPos = i;
    return;
  }
  tween = gsap.to(runtime, {
    digPos: i,
    duration: Math.min(1.9, 0.8 + Math.abs(i - from) * 0.16),
    ease: "power3.inOut",
  });
}

export function digStep(dir: -1 | 1) {
  if (!canDig()) return;
  const next = useExperience.getState().digIndex + dir;
  if (next < 0 || next >= count) return;
  audio.playFx("tick", 0.35);
  digTo(next);
}

/** A drag let go between records settles on the nearest one. */
export function settleDigDrag(fallbackSteps: number) {
  let steps = Math.round(runtime.digDrag);
  if (steps === 0) steps = fallbackSteps;
  if (steps !== 0) digTo(useExperience.getState().digIndex + steps);
  else gsap.to(runtime, { digDrag: 0, duration: 0.5, ease: "power3.out" });
}
