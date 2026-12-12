
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { RecordEntry } from "@/data/types";
import { getSleeves } from "../textures";
import { runtime } from "../runtime";
import { FORMAT } from "../media";
import { RecordSleeve } from "./RecordSleeve";
import { activeFrame } from "./Selector";
import { LightReveal } from "./reveal";

/**
 * The active record's own sleeve: a jacket for an LP, a paper company sleeve
 * for a 45 or a 78. It rides in the floating record's frame so the disc slides
 * squarely into its mouth and back out.
 */
export function ActiveSleeve({ record, quality }: { record: RecordEntry; quality: string }) {
  const frame = useRef<THREE.Group>(null);
  const sleeve = useRef<THREE.Group>(null);
  const reveal = useMemo(() => new LightReveal(), []);
  const tex = getSleeves(record, quality === "low" ? 512 : 1024);
  const spec = FORMAT[record.media.format];
  // the sleeve scales with the disc's display size on the rail, so a 45 meets a 45 sleeve
  const size = spec.sleeve;

  useEffect(() => {
    if (sleeve.current) reveal.attach(sleeve.current);
    return () => reveal.dispose();
  }, [reveal, tex]);

  useFrame(() => {
    const s = runtime.seq;
    reveal.set(s.sleeve);
    if (!frame.current || !sleeve.current) return;
    frame.current.position.copy(activeFrame.position);
    frame.current.quaternion.copy(activeFrame.quaternion);
    frame.current.scale.setScalar(activeFrame.scale);
    // offset scaled to the format so a 45 slides the same visual distance as an LP
    sleeve.current.position.set(s.sleeveX * (size / 3.14), 0, 0);
    // default priority: a positive one would take over rendering in R3F.
    // Mounted after the rail, so it still reads this frame's activeFrame.
  });

  return (
    <group ref={frame}>
      <group ref={sleeve}>
        {/* the cavity always clears the disc, so a thick 78 slides inside rather than through */}
        <RecordSleeve front={tex.front} back={tex.back} open size={size} thickness={Math.max(0.034, spec.thickness + 0.018)} />
      </group>
    </group>
  );
}
