
import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { RecordEntry } from "@/data/types";
import { useExperience } from "@/store/experienceStore";
import { useReveal } from "@/hooks/useReveal";
import { Cite } from "./Cite";

const nf = new Intl.NumberFormat("tr-TR");

/**
 * 04 THE IMPACT. Only sourced figures. Numbers count up once, calmly, when
 * they enter; the layout closes up when a record has fewer of them.
 */
export default function ImpactChapter({ record }: { record: RecordEntry }) {
  const root = useRef<HTMLElement>(null);
  const reduced = useExperience((s) => s.reducedMotion);
  useReveal(root, [record.slug]);
  const stats = record.statistics ?? [];
  const awards = record.awards ?? [];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const nums = el.querySelectorAll<HTMLElement>("[data-count]");
    // server HTML carries the final values; start from zero only once JS runs
    if (!reduced) nums.forEach((n) => (n.textContent = "0" + (n.dataset.suffix ?? "")));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const node = e.target as HTMLElement;
          io.unobserve(node);
          const to = Number(node.dataset.count);
          const suffix = node.dataset.suffix ?? "";
          if (reduced) {
            node.textContent = nf.format(to) + suffix;
            continue;
          }
          const o = { v: 0 };
          gsap.to(o, {
            v: to,
            duration: 1.8,
            ease: "power3.out",
            onUpdate: () => (node.textContent = nf.format(Math.round(o.v)) + suffix),
          });
        }
      },
      { threshold: 0.6 },
    );
    nums.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [reduced, record.slug]);

  return (
    <section ref={root} id="impact" data-chapter="impact" className="chapter impact" aria-labelledby="impact-heading" tabIndex={-1}>
      <div className="layer-front">
        <h2 id="impact-heading" className="t-chapter" data-reveal>
          <span className="num">04</span>
          <span className="name">The impact</span>
        </h2>

        {stats.length > 0 ? (
          <div className="impact-grid">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="stat"
                data-reveal
                style={{ "--i": i, "--len": (nf.format(s.value) + (s.suffix ?? "")).length } as React.CSSProperties}
              >
                <span className="n" data-count={s.value} data-suffix={s.suffix ?? ""} aria-hidden="true">
                  {nf.format(s.value) + (s.suffix ?? "")}
                </span>
                <span className="sr-only">
                  {nf.format(s.value)}
                  {s.suffix}
                </span>
                <span className="l">{s.label}</span>
                {s.context && <span className="c">{s.context}</span>}
              </div>
            ))}
          </div>
        ) : (
          <p className="t-body impact-empty" data-reveal>
            No figures for this record have been verified yet, so none are shown.
          </p>
        )}

        {awards.length > 0 && (
          <div className="awards">
            <h3 data-reveal>Honours</h3>
            <ol>
              {awards.map((a, i) => (
                <li key={`${a.year}-${a.title}`} data-reveal style={{ "--i": i } as React.CSSProperties}>
                  <span className="y">{a.year}</span>
                  <span className="t">
                    {a.title}
                    <Cite ids={a.sourceIds} record={record} />
                  </span>
                  <span className="i">{a.institution}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
