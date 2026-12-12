
import { RECORDS, FORMAT_LABEL, displayYear } from "@/data";
import type { RecordEntry } from "@/data/types";
import { useExperience } from "@/store/experienceStore";
import { step } from "@/experience/selector";
import { ArrowIcon } from "@/components/ui/Icons";
import FallbackCover from "./FallbackCover";

const N = RECORDS.length;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The archive, as a rail of physical records.
 *   LEFT / RIGHT chooses a memory.   SCROLL DOWN enters it.
 * The records are in WebGL; this layer carries the words, the controls, the
 * accessible names, and everything a visitor without WebGL needs.
 */
export default function SelectorChapter({ record }: { record: RecordEntry }) {
  const index = useExperience((s) => s.activeIndex);
  const webgl = useExperience((s) => s.webgl);
  const prev = RECORDS[(index - 1 + N) % N];
  const next = RECORDS[(index + 1) % N];
  const [first, last] = record.artist.nameSplit;

  return (
    <section id="selector" data-chapter="selector" className="chapter selector" aria-labelledby="selector-title">
      {/* the back layer only holds the stage light; both names stand in front of the records */}
      <div className="sticky back" aria-hidden="true" />
      <div className="sticky">
        <p key={`${record.slug}-first`} className="sel-name first t-display swap-in" aria-hidden="true" lang="tr">
          {first}
        </p>
        {last ? (
          <p key={`${record.slug}-last`} className="sel-name last t-display swap-in" aria-hidden="true" lang="tr">
            {last}
          </p>
        ) : null}

        {webgl === "failed" && (
          <div className="fallback-art" style={{ paddingTop: "18vh" }}>
            <FallbackCover record={record} />
          </div>
        )}

        <div className="sel-controls">
          <button type="button" className="sel-arrow prev" onClick={() => step(-1)} aria-label={`Previous record: ${prev.artist.name}, ${prev.song.title}`} data-cursor="View">
            <ArrowIcon className="flip" />
            <span className="sel-peek" lang="tr">
              {prev.artist.name}
            </span>
          </button>
          <button type="button" className="sel-arrow next" onClick={() => step(1)} aria-label={`Next record: ${next.artist.name}, ${next.song.title}`} data-cursor="View">
            <span className="sel-peek" lang="tr">
              {next.artist.name}
            </span>
            <ArrowIcon />
          </button>
        </div>

        <p className="sel-count t-index" aria-hidden="true">
          {pad(index + 1)} / {pad(N)}
        </p>

        <div className="sel-meta" key={`${record.slug}-meta`}>
          <h1 id="selector-title" className="swap-in">
            <span className="sel-artist" lang="tr">
              {record.artist.name}
            </span>
            <span className="sel-title" data-long={record.song.title.length > 18 ? "true" : undefined}>
              {record.song.title}
            </span>
          </h1>
          <p className="sel-facts swap-in">
            {displayYear(record)} · {FORMAT_LABEL[record.media.format]} · {record.song.genre[0]}
          </p>
        </div>

        <p className="sel-enter" aria-hidden="true">
          Scroll to enter
          <ArrowIcon className="down" />
        </p>

        <p className="sr-only" aria-live="polite">
          Record {index + 1} of {N}: {record.artist.name}, {record.song.title}, {displayYear(record)}. Use the arrow keys to choose another record; scroll down to enter this one.
        </p>
      </div>
    </section>
  );
}
