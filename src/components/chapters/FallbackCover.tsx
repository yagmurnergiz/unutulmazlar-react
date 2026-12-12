
import { useEffect, useRef } from "react";
import type { RecordEntry } from "@/data/types";
import { drawSleeveFor } from "@/experience/art";

/** The same archive sleeve the WebGL scene uses, drawn in 2D. */
export default function FallbackCover({ record, size = 640 }: { record: RecordEntry; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d", { willReadFrequently: true });
    if (!c || !ctx) return;
    let cancelled = false;
    const draw = () => !cancelled && drawSleeveFor(ctx, record, size);
    if (document.fonts?.ready) document.fonts.ready.then(draw).catch(draw);
    else draw();
    return () => {
      cancelled = true;
    };
  }, [record, size]);
  return (
    <figure className="fallback-cover">
      <canvas ref={ref} width={size} height={size} role="img" aria-label={`Archive sleeve for ${record.song.title} by ${record.artist.name}`} />
    </figure>
  );
}
