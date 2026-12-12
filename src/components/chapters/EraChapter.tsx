
import { useRef } from "react";
import type { EraFacet, RecordEntry } from "@/data/types";
import { useReveal } from "@/hooks/useReveal";
import { ClaimText } from "./Cite";

const FACETS: { id: EraFacet; label: string }[] = [
  { id: "music", label: "MUSIC" },
  { id: "culture", label: "CULTURE" },
  { id: "technology", label: "TECHNOLOGY" },
  { id: "design", label: "DESIGN" },
  { id: "recording", label: "RECORDING" },
  { id: "radio", label: "RADIO" },
  { id: "cinema", label: "CINEMA" },
  { id: "listening", label: "LISTENING" },
  { id: "world", label: "WORLD" },
];

/**
 * 05 THE ERA. The song becomes a door into its year. Each facet arrives as
 * another object of the period is lit in the room around the record.
 * Facets without a verified text are left out rather than padded.
 */
export default function EraChapter({ record }: { record: RecordEntry }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root, [record.slug]);
  const { era } = record;
  const facets = FACETS.filter((f) => era.facets[f.id]);

  return (
    <section ref={root} id="era" data-chapter="era" className="chapter era" aria-labelledby="era-heading" tabIndex={-1}>
      <div className="layer-front">
        <h2 id="era-heading" className="t-chapter" data-reveal>
          <span className="num">05</span>
          <span className="name">The era</span>
        </h2>
        <div className="era-head">
          <p className="era-place t-display" lang="tr" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            {era.city && <span>{era.city}</span>}
            <span className="year">{era.yearLabel ?? era.year}</span>
          </p>
          <p className="era-headline" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            {era.headline}
          </p>
        </div>

        <div className="era-facets">
          {facets.map((f) => {
            const claim = era.facets[f.id]!;
            return (
              <article key={f.id} className="facet" data-reveal>
                <h3>{f.label}</h3>
                <p className="t-body">
                  <ClaimText claim={claim} record={record} />
                </p>
              </article>
            );
          })}
        </div>

        {era.objects.length > 0 && (
          <div className="era-objects" data-reveal>
            <h3>In the room with the record</h3>
            <ol>
              {era.objects.map((o) => (
                <li key={o.label}>{o.label}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
