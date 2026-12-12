
import { useEffect } from "react";
import gsap from "gsap";
import { useExperience } from "@/store/experienceStore";
import { runtime } from "@/experience/runtime";
import { canNavigate, selectIndex, step } from "@/experience/selector";
import { canDig, digStep, settleDigDrag } from "@/experience/dig";

/**
 * LEFT / RIGHT = choose a memory. Keyboard arrows, horizontal trackpad
 * swipes, mouse drag and touch swipe all move the same physical rail. A drag
 * moves the records under the pointer and settles on the nearest one.
 * Vertical gestures are never intercepted: they belong to SCROLL = enter.
 * The same gestures walk the KEEP DIGGING shelf when it is on screen.
 */
export function useSelectorInput() {
  useEffect(() => {
    const typing = (el: EventTarget | null) => (el as HTMLElement | null)?.closest?.("input, textarea, select, [contenteditable]");

    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || typing(e.target)) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const dir = e.key === "ArrowLeft" ? -1 : 1;
      if (canNavigate()) step(dir);
      else if (canDig()) digStep(dir);
      else return;
      e.preventDefault();
    };

    // horizontal trackpad gesture: one record per deliberate swipe
    let acc = 0;
    let cooldown = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.2) return;
      const rail = canNavigate();
      if (!rail && !canDig()) return;
      e.preventDefault();
      acc += e.deltaX;
      const now = performance.now();
      if (Math.abs(acc) > 55 && now > cooldown) {
        if (rail) step(acc > 0 ? 1 : -1);
        else digStep(acc > 0 ? 1 : -1);
        acc = 0;
        cooldown = now + 520;
      }
    };

    // drag / swipe
    let id: number | null = null;
    let x0 = 0;
    let y0 = 0;
    let t0 = 0;
    let mode: "idle" | "pending" | "drag" = "idle";
    let target: "rail" | "dig" = "rail";
    // pixels of drag per record: a thumb swipe across half a phone moves one record
    const width = () => (window.innerWidth < 768 ? Math.max(180, window.innerWidth * 0.55) : window.innerWidth * 0.3);

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (canNavigate()) target = "rail";
      else if (canDig()) target = "dig";
      else return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("a, button, input, [data-no-drag]")) return;
      id = e.pointerId;
      x0 = e.clientX;
      y0 = e.clientY;
      t0 = performance.now();
      mode = "pending";
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== id || mode === "idle") return;
      const dx = e.clientX - x0;
      const dy = e.clientY - y0;
      if (mode === "pending") {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          mode = "idle"; // a vertical gesture: leave it to the scroll
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          mode = "drag";
          useExperience.getState().setCursorLabel("Drag");
        }
      }
      if (mode === "drag") {
        if (target === "rail") runtime.dragOffset = -dx / width();
        else runtime.digDrag = -dx / width();
        e.preventDefault();
      }
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      const wasDrag = mode === "drag";
      mode = "idle";
      id = null;
      if (!wasDrag) return;
      useExperience.getState().setCursorLabel("");
      runtime.dragGuardUntil = performance.now() + 250;
      const dx = e.clientX - x0;
      const fast = Math.abs(dx) / Math.max(1, performance.now() - t0) > 0.5;
      const flick = Math.abs(dx) > 60 || fast ? (dx < 0 ? 1 : -1) : 0;
      if (target === "dig") {
        settleDigDrag(flick);
        return;
      }
      let steps = Math.round(runtime.dragOffset);
      if (steps === 0) steps = flick;
      if (steps !== 0) {
        selectIndex(useExperience.getState().activeIndex + steps);
      } else {
        gsap.to(runtime, { dragOffset: 0, duration: 0.5, ease: "power3.out" });
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);
}
