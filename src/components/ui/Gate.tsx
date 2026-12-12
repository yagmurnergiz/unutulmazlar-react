
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useExperience } from "@/store/experienceStore";
import { audio } from "@/audio/AudioEngine";
import { runtime } from "@/experience/runtime";
import { completeAllTasks, completeTask } from "@/experience/loading";
import { supportsWebGL } from "@/experience/Stage";
import { getRecord } from "@/data";

/**
 * Black-first entry. Shows real loading progress, then a single decision:
 * ENTER ARCHIVE. That click is the gesture that creates the audio context.
 * Nothing plays before it.
 */
export default function Gate() {
  const stageActive = useExperience((s) => s.stageActive);
  const hasEntered = useExperience((s) => s.hasEntered);
  const progress = useExperience((s) => s.loadProgress);
  const phase = useExperience((s) => s.phase);
  const webgl = useExperience((s) => s.webgl);
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const enterRef = useRef<HTMLButtonElement>(null);
  const shownAt = useRef(0);

  const visible = stageActive && !hasEntered;

  useEffect(() => {
    if (!visible) return;
    shownAt.current = performance.now();
    runtime.lenis?.stop();
    document.fonts?.ready.then(() => completeTask("fonts")).catch(() => completeTask("fonts"));
    if (!supportsWebGL()) {
      useExperience.getState().setWebGL("failed");
    }
  }, [visible]);

  useEffect(() => {
    if (webgl === "failed") completeAllTasks();
  }, [webgl]);

  // hold the loader long enough to be read, never longer than the work
  useEffect(() => {
    if (!visible || progress < 1 || ready) return;
    const wait = Math.max(0, 1100 - (performance.now() - shownAt.current));
    const id = window.setTimeout(() => {
      setReady(true);
      if (useExperience.getState().phase === "loading") useExperience.getState().setPhase("intro");
    }, wait);
    return () => window.clearTimeout(id);
  }, [visible, progress, ready]);

  useEffect(() => {
    if (ready) enterRef.current?.focus({ preventScroll: true });
  }, [ready]);

  const enter = async () => {
    if (leaving) return;
    setLeaving(true);
    const st = useExperience.getState();
    await audio.unlock();
    audio.startRoomTone();
    // the first moment an AudioContext exists: open the centred record now, so its song
    // is ready long before the visitor scrolls down to the needle
    const active = st.activeSlug ? getRecord(st.activeSlug) : undefined;
    if (active) void audio.prepare(active);
    st.markEntered();
    st.setPhase("entering");
    runtime.lenis?.start();
    gsap.to(runtime, {
      intro: 1,
      duration: st.reducedMotion ? 0.6 : 3.6,
      ease: "power2.inOut",
      onComplete: () => useExperience.getState().setPhase("ready"),
    });
  };

  if (!visible && !leaving) return null;
  const pct = Math.round(progress * 100);

  return (
    <div
      className="gate"
      data-state={hasEntered ? "gone" : "shown"}
      role="dialog"
      aria-modal="true"
      aria-label="UNUTULMAZLAR"
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && hasEntered) setLeaving(false);
      }}
    >
      <div className="gate-inner">
        <p className="gate-word">UNUTULMAZLAR</p>
        {!ready ? (
          <div className="gate-progress fade-swap" aria-live="polite">
            <span>Loading archive</span>
            <output aria-label="Loaded">{pct}%</output>
          </div>
        ) : (
          <p className="gate-sub fade-swap">
            <span className="gate-tr" lang="tr">Türkiye&apos;nin ses hafızası.</span> Stories pressed into time.
          </p>
        )}
        {!ready ? (
          <div className="gate-line" aria-hidden="true">
            <i style={{ transform: `scaleX(${progress})` }} />
          </div>
        ) : (
          <>
            <button ref={enterRef} type="button" className="gate-enter" onClick={enter} disabled={phase === "entering"}>
              ENTER ARCHIVE
            </button>
            <p className="gate-note">Sound starts when you enter. You can mute it at any time.</p>
          </>
        )}
      </div>
    </div>
  );
}
