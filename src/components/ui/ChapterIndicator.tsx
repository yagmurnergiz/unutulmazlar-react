
import { CHAPTERS, useExperience } from "@/store/experienceStore";
import { runtime } from "@/experience/runtime";

/** The five chapters are a real sequence, so they are numbered. */
export default function ChapterIndicator() {
  const chapter = useExperience((s) => s.chapter);
  const stageActive = useExperience((s) => s.stageActive);
  const phase = useExperience((s) => s.phase);
  const visible = stageActive && chapter !== "selector" && chapter !== "discovery" && phase === "ready";

  return (
    <nav className="chapters" aria-label="Chapters" data-visible={visible ? "true" : "false"} inert={!visible}>
      {CHAPTERS.map((c) => (
        <a
          key={c.id}
          href={`#${c.id}`}
          aria-current={chapter === c.id ? "step" : undefined}
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById(c.id);
            if (!el) return;
            const top = el.getBoundingClientRect().top + window.scrollY;
            if (useExperience.getState().reducedMotion) window.scrollTo({ top, behavior: "auto" });
            else if (runtime.lenis) runtime.lenis.scrollTo(top, { duration: 2.2 });
            else window.scrollTo({ top, behavior: "smooth" });
            el.focus({ preventScroll: true });
          }}
        >
          <span className="lbl">{c.label}</span>
          <span>{c.index}</span>
        </a>
      ))}
    </nav>
  );
}
