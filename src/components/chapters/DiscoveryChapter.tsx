
import Link from "@/lib/Link";
import { useEffect, useMemo, useRef } from "react";
import type { RecordEntry } from "@/data/types";
import { useExperience } from "@/store/experienceStore";
import { useReveal } from "@/hooks/useReveal";
import { goToRecord } from "@/experience/selector";
import { digTo, resetDig } from "@/experience/dig";
import { decadeOf, digStartIndex, displayYear, getDigList, sortYear } from "@/data";
import { ArrowIcon } from "@/components/ui/Icons";
import FallbackCover from "./FallbackCover";

/** A year when the sources give one; otherwise only the decade, never a guessed year. */
const shortYear = (r: RecordEntry) => (r.song.year ? String(r.song.year) : decadeOf(sortYear(r)));

/**
 * KEEP DIGGING. The side ends, the room goes dark, and the rest of the
 * archive stands in a row, oldest on the left. LEFT / RIGHT walks through
 * the years; the record in front can be entered. The sleeves are in WebGL;
 * this layer carries the words, the controls and the no-WebGL cover.
 */
export default function DiscoveryChapter({ record }: { record: RecordEntry }) {
  const root = useRef<HTMLElement>(null);
  const list = useMemo(() => getDigList(record), [record]);
  const digIndex = useExperience((s) => s.digIndex);
  const webgl = useExperience((s) => s.webgl);
  const setHovered = useExperience((s) => s.setHoveredRelated);
  useReveal(root, [record.slug]);

  useEffect(() => {
    resetDig(list.length, digStartIndex(record, list));
  }, [record, list]);

  const i = Math.min(digIndex, list.length - 1);
  const current = list[i];
  const prev = list[i - 1];
  const next = list[i + 1];
  if (!current) return null;

  return (
    <section ref={root} id="discovery" data-chapter="discovery" className="chapter discovery" aria-labelledby="discovery-heading" tabIndex={-1}>
      <div className="sticky">
        <div className="discovery-head">
          <h2 id="discovery-heading" className="kd t-display" data-reveal>
            KEEP DIGGING.
          </h2>
          <p data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            Walk on through the years.
          </p>
        </div>

        {webgl === "failed" && (
          <span className="fallback-art dig-cover">
            <FallbackCover record={current} size={360} />
          </span>
        )}

        <button
          type="button"
          className="sel-arrow dig-arrow prev"
          onClick={() => digTo(i - 1)}
          disabled={!prev}
          aria-label={prev ? `Earlier: ${prev.artist.name}, ${prev.song.title}, ${displayYear(prev)}` : "This is the earliest record"}
          data-cursor="View"
        >
          <ArrowIcon className="flip" />
          {prev && (
            <span className="sel-peek" lang="tr">
              {prev.artist.name}
              <span className="dig-peek-year">{shortYear(prev)}</span>
            </span>
          )}
        </button>
        <button
          type="button"
          className="sel-arrow dig-arrow next"
          onClick={() => digTo(i + 1)}
          disabled={!next}
          aria-label={next ? `Later: ${next.artist.name}, ${next.song.title}, ${displayYear(next)}` : "This is the latest record"}
          data-cursor="View"
        >
          {next && (
            <span className="sel-peek" lang="tr">
              {next.artist.name}
              <span className="dig-peek-year">{shortYear(next)}</span>
            </span>
          )}
          <ArrowIcon />
        </button>

        <div className="dig-foot" data-reveal style={{ "--i": 3 } as React.CSSProperties}>
          <Link
            key={current.slug}
            href={`/record/${current.slug}`}
            className="dig-now swap-in"
            data-cursor="Enter"
            onMouseEnter={() => setHovered(current.slug)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(current.slug)}
            onBlur={() => setHovered(null)}
            onClick={(e) => {
              if (webgl !== "ok" || e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              goToRecord(current.slug);
            }}
          >
            <span className="artist" lang="tr">
              {current.artist.name}
            </span>
            <span className="title">{current.song.title}</span>
            <span className="year">
              {displayYear(current)}. Enter this memory
            </span>
          </Link>
          <ol className="dig-years" aria-label="The archive by year">
            {list.map((r, n) => (
              <li key={r.slug}>
                <button
                  type="button"
                  onClick={() => digTo(n)}
                  aria-current={n === i ? "true" : undefined}
                  aria-label={`${r.artist.name}, ${r.song.title}, ${displayYear(r)}`}
                >
                  <span className="tick" aria-hidden="true" />
                  <span className="y" aria-hidden="true">
                    {shortYear(r)}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <p className="sr-only" aria-live="polite">
          {`${current.artist.name}, ${current.song.title}, ${displayYear(current)}. ${i + 1} of ${list.length}.`}
        </p>
      </div>
    </section>
  );
}
