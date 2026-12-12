import gsap from "gsap";
import { RECORDS, SITE, indexOfSlug } from "@/data";
import { useExperience } from "@/store/experienceStore";
import { runtime } from "./runtime";
import { chapterY } from "./director";
import { audio } from "@/audio/AudioEngine";

/**
 * LEFT / RIGHT chooses a memory. This module owns the rail position and the
 * active record; everything downstream reads `activeSlug`.
 */

const N = RECORDS.length;

/** Signed shortest distance on the circular rail. */
export function wrapOffset(d: number, n = N) {
  return ((((d + n / 2) % n) + n) % n) - n / 2;
}

/** Selection is only possible at the rail itself, before entering. */
export function canNavigate() {
  const st = useExperience.getState();
  return st.phase === "ready" && runtime.entry < 0.06 && !st.searchOpen && !st.menuOpen;
}

let railTween: gsap.core.Tween | null = null;

/** Make record `index` the active memory; the rail moves there physically. */
export function selectIndex(index: number, opts: { immediate?: boolean; initial?: boolean } = {}) {
  const i = ((index % N) + N) % N;
  const record = RECORDS[i];
  const st = useExperience.getState();
  const changed = st.activeSlug !== record.slug;
  st.setActive(record.slug, i);

  // travel the short way round, from wherever the rail currently is
  const from = runtime.railPos + runtime.dragOffset;
  const target = from + wrapOffset(i - from);
  runtime.railPos = from;
  runtime.dragOffset = 0;
  railTween?.kill();
  if (opts.immediate || st.reducedMotion) {
    runtime.railPos = target;
  } else {
    const distance = Math.abs(target - from);
    railTween = gsap.to(runtime, {
      railPos: target,
      duration: Math.min(2.2, 0.85 + distance * 0.22),
      ease: "power3.inOut",
    });
  }

  if (changed && !opts.initial && typeof window !== "undefined") {
    const url = `/record/${record.slug}`;
    if (window.location.pathname !== url) {
      runtime.railUrl = url;
      window.history.replaceState(window.history.state, "", url);
    }
    document.title = `${record.song.title}, ${record.artist.name} | ${SITE.name}`;
    void audio.prepare(record);
  }
}

export function step(dir: -1 | 1) {
  if (!canNavigate()) return;
  audio.playFx("tick", 0.35);
  selectIndex(useExperience.getState().activeIndex + dir);
}

export function selectSlug(slug: string, opts: { immediate?: boolean; initial?: boolean } = {}) {
  selectIndex(indexOfSlug(slug), opts);
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
// starts and ends gently with no sudden middle, so an automatic entry never lurches
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

function scrollTo(y: number, duration: number, easing = easeOutCubic, onComplete?: () => void) {
  const reduced = useExperience.getState().reducedMotion;
  if (runtime.lenis && !reduced) runtime.lenis.scrollTo(y, { duration, easing, onComplete });
  else {
    window.scrollTo({ top: y, behavior: "auto" });
    onComplete?.();
  }
}

/**
 * SCROLL DOWN enters at the visitor's own pace. A click on the active record
 * (or a record chosen in KEEP DIGGING) plays the same entry on its own, slowly
 * enough to watch the sleeve open and the needle drop.
 */
export function enterActive() {
  scrollTo(chapterY("record", 0), 10, easeInOutSine);
}

let travelling = false;

/**
 * From KEEP DIGGING to another memory without a page load. Rewinding every
 * chapter on the way up would race past in a blur, so the room goes dark
 * instead, opens again at the rail, the rail turns to the new record, and
 * after a breath the visitor is taken into it.
 */
export function goToRecord(slug: string) {
  if (travelling) return;
  const st = useExperience.getState();
  const veil = typeof document !== "undefined" ? document.querySelector<HTMLElement>(".travel-veil") : null;
  const toTop = () => {
    if (runtime.lenis) runtime.lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, behavior: "auto" });
  };
  if (st.reducedMotion || !veil) {
    toTop();
    selectSlug(slug, { immediate: true });
    enterActive();
    return;
  }
  travelling = true;
  st.setHoveredRelated(null);
  st.setCursorLabel("");
  const distance = Math.abs(wrapOffset(indexOfSlug(slug) - runtime.railPos));
  const turn = Math.min(2.2, 0.85 + distance * 0.22);
  gsap
    .timeline({ onComplete: () => void (travelling = false) })
    .to(veil, { opacity: 1, duration: 1.1, ease: "power2.inOut" })
    .add(toTop)
    // let the scene settle at the rail while it is still dark
    .to(veil, { opacity: 0, duration: 1.5, ease: "power2.out" }, "+=0.45")
    .add(() => selectSlug(slug), "-=0.6")
    .add(() => enterActive(), `+=${turn + 0.5}`);
}
