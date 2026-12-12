
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useExperience } from "@/store/experienceStore";

/** The context word that travels beside the note-shaped pointer. Desktop pointers only. */
export default function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const sceneLabel = useExperience((s) => s.cursorLabel);
  const isTouch = useExperience((s) => s.isTouch);
  const [domLabel, setDomLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouch || !el.current) return;
    const xTo = gsap.quickTo(el.current, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(el.current, "y", { duration: 0.28, ease: "power3.out" });
    let px = -1;
    let py = -1;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      py = e.clientY;
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest?.("[data-cursor]") as HTMLElement | null;
      setDomLabel(t?.dataset.cursor ?? "");
    };
    // the page can move under a still pointer (automatic scrolls): read what is under it now
    const onScroll = () => {
      if (px < 0) return;
      const t = document.elementFromPoint(px, py)?.closest("[data-cursor]") as HTMLElement | null;
      setDomLabel(t?.dataset.cursor ?? "");
    };
    const onLeave = () => setVisible(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [isTouch]);

  if (isTouch) return null;
  const label = domLabel || sceneLabel;
  return (
    <div ref={el} className="cursor" aria-hidden="true" data-label={label || undefined} style={{ opacity: visible ? 1 : 0 }}>
      <span className="cursor-label">{label}</span>
    </div>
  );
}
