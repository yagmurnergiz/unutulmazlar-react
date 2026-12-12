
import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { RecordEntry } from "@/data/types";
import { useExperience } from "@/store/experienceStore";
import { useAudio } from "@/store/audioStore";
import { audio } from "@/audio/AudioEngine";
import { ClaimText } from "./Cite";
import { displayYear } from "@/data";

/**
 * 01 THE RECORD. A museum object label, read line by line while the camera
 * circles the deck. Missing fields are simply absent.
 */
export default function RecordChapter({ record }: { record: RecordEntry }) {
  const section = useRef<HTMLElement>(null);
  const reduced = useExperience((s) => s.reducedMotion);
  const status = useAudio((s) => s.status);
  const s = record.song;

  const candidates: ([string, string] | null)[] = [
    ["Artist", record.artist.name],
    ["Year", displayYear(record)],
    ["Medium", record.media.description],
    ["Genre", s.genre.join(", ")],
    s.album ? ["Album", s.album] : null,
    // the release detail only when it adds something to the medium (a track number, a catalogue number)
    s.format && s.format !== record.media.description ? ["Release", s.format] : null,
    s.duration ? ["Duration", s.duration] : null,
    s.composers?.length ? ["Music", s.composers.join(", ")] : null,
    s.lyricists?.length ? ["Words", s.lyricists.join(", ")] : null,
    s.label ? ["Original label", s.label] : null,
  ];
  const rows = candidates.filter((r): r is [string, string] => r !== null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".rv", el);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top 60%", end: "70% bottom", scrub: reduced ? true : 0.6 },
      });
      items.forEach((item, i) => {
        tl.fromTo(item, { opacity: 0.06, y: reduced ? 0 : 10 }, { opacity: 1, y: 0, duration: 1 }, i * 0.55);
      });
    }, el);
    return () => ctx.revert();
  }, [reduced, record.slug]);

  const playing = status === "playing";

  return (
    <section ref={section} id="record" data-chapter="record" className="chapter record-ch" aria-labelledby="record-heading" tabIndex={-1}>
      <div className="sticky">
        <div className="record-panel">
          <h2 id="record-heading" className="t-chapter rv">
            <span className="num">01</span>
            <span className="name">The record</span>
          </h2>
          <p className="record-title rv">{s.title}</p>
          <dl className="museum-label">
            {rows.map(([k, v]) => (
              <div key={k} className="rv">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {s.release && (
            <p className="record-note rv">
              <ClaimText claim={s.release} record={record} />
            </p>
          )}
          {s.lyricsNote && <p className="record-note rv">{s.lyricsNote}</p>}
          {record.media.note && (
            <p className="record-note rv">
              <ClaimText claim={record.media.note} record={record} />
            </p>
          )}
          <div className="record-actions rv">
            <button type="button" className="btn-needle" onClick={() => audio.toggle(record)} data-cursor={playing ? "Pause" : "Play"}>
              {playing ? "Pause the record" : "Play the record"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
