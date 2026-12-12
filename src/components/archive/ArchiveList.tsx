
import Link from "@/lib/Link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { RecordEntry } from "@/data/types";
import { FORMAT_LABEL, displayYear } from "@/data";
import { drawSleeveFor } from "@/experience/art";
import { ArrowIcon } from "@/components/ui/Icons";
import FavoriteButton from "@/components/ui/FavoriteButton";

/**
 * Editorial archive list. On hover a small archive sleeve follows the
 * pointer, drawn in 2D so the list stays light and works without WebGL.
 */
export default function ArchiveList({ records }: { records: RecordEntry[] }) {
  const peek = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [hover, setHover] = useState<RecordEntry | null>(null);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!fine || !peek.current) return;
    const xTo = gsap.quickTo(peek.current, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(peek.current, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX + 28);
      yTo(e.clientY - 110);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [fine]);

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d", { willReadFrequently: true });
    if (!hover || !ctx) return;
    drawSleeveFor(ctx, hover, 440);
  }, [hover]);

  return (
    <>
      <ol className="archive-list">
        {records.map((r) => (
          <li key={r.slug} className="archive-item">
            <Link
              href={`/record/${r.slug}`}
              className="archive-row"
              data-cursor="View"
              onMouseEnter={() => setHover(r)}
              onMouseLeave={() => setHover(null)}
            >
              <span className="no">{r.catalogue}</span>
              <span className="artist" lang="tr">{r.artist.name}</span>
              <span className="title">{r.song.title}</span>
              <span className="year">{displayYear(r)}</span>
              <span className="genre">
                {r.song.genre[0]}
                <span className="medium">{FORMAT_LABEL[r.media.format]}</span>
              </span>
              <ArrowIcon className="arrow" />
            </Link>
            <FavoriteButton slug={r.slug} title={r.song.title} />
          </li>
        ))}
      </ol>
      {fine && (
        <div ref={peek} className="archive-peek" data-visible={hover ? "true" : "false"} aria-hidden="true">
          <canvas ref={canvas} width={440} height={440} />
        </div>
      )}
    </>
  );
}
