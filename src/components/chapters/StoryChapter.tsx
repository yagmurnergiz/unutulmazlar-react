
import { useRef } from "react";
import type { RecordEntry } from "@/data/types";
import { useReveal } from "@/hooks/useReveal";
import { Cite, ClaimText } from "./Cite";

/**
 * 02 THE STORY. Editorial pacing: statement, short paragraph, a moment in
 * time, more text, and a quote only when one has been verified.
 */
export default function StoryChapter({ record }: { record: RecordEntry }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root, [record.slug]);
  const { story } = record;
  const [firstPara, ...rest] = story.paragraphs;

  return (
    <section ref={root} id="story" data-chapter="story" className="chapter story" aria-labelledby="story-heading" tabIndex={-1}>
      <div className="story-col layer-front">
        <div style={{ display: "grid", gap: "2.4rem" }}>
          <h2 id="story-heading" className="t-chapter" data-reveal>
            <span className="num">02</span>
            <span className="name">The story</span>
          </h2>
          <p className="t-statement" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            {story.statement}
          </p>
          <p className="t-body" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            <ClaimText claim={story.intro} record={record} />
          </p>
        </div>

        {story.moment && (
          <div className="story-moment" data-reveal>
            <span className="year">{story.moment.year}</span>
            <span className="what">{story.moment.title}</span>
            {story.moment.detail && (
              <span className="detail">
                {story.moment.detail}
                <Cite ids={story.moment.sourceIds} record={record} />
              </span>
            )}
          </div>
        )}

        {firstPara && (
          <p className="t-body" data-reveal>
            <ClaimText claim={firstPara} record={record} />
          </p>
        )}

        {story.quotes?.length ? (
          story.quotes.map((q) => (
            <blockquote key={q.text} data-reveal>
              <p>“{q.text}”</p>
              <footer>
                {q.source}
                <Cite ids={q.sourceIds} record={record} />
              </footer>
            </blockquote>
          ))
        ) : (
          <p className="story-empty-quote" data-reveal>
            No verified quotation from the artist about this song is in the archive yet. We will add one only with a primary source.
          </p>
        )}

        {rest.length > 0 && (
          <div style={{ display: "grid", gap: "1.6rem" }}>
            {rest.map((p, i) => (
              <p key={i} className="t-body" data-reveal style={{ "--i": i } as React.CSSProperties}>
                <ClaimText claim={p} record={record} />
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
