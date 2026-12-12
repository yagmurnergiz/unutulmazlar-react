
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Era, EraObject } from "@/data/types";
import type { SceneParams } from "../director";
import { EraProp } from "./eraProps";
import { LightReveal } from "./reveal";

/**
 * Data positions are authored close to the deck. Map them to room scale:
 * widen sideways, and push anything behind the deck further back so the
 * room reads as an arc around the record rather than a ring at the lens.
 */
function roomPosition(p: [number, number, number]): [number, number, number] {
  const [x, y, z] = p;
  return [x * 1.25, y, z > 0 ? z * 0.9 : z * 1.2 - 0.6];
}

function EraObjectNode({ obj, params, reducedMotion }: { obj: EraObject; params: SceneParams; reducedMotion: boolean }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const reveal = useMemo(() => new LightReveal(), []);
  const smoothed = useRef(0);

  useEffect(() => {
    if (inner.current) reveal.attach(inner.current);
    return () => reveal.dispose();
  }, [reveal]);

  const base = useMemo(
    () => new THREE.Vector3(...roomPosition(obj.position)),
    [obj.position],
  );
  const dir = useMemo(() => base.clone().setY(0).normalize(), [base]);

  useFrame((_, dt) => {
    // each object has its own moment in the chapter; it is lit over a 0.22 window
    const target = THREE.MathUtils.clamp((params.era - (obj.revealAt - 0.22)) / 0.22, 0, 1);
    smoothed.current += (target - smoothed.current) * Math.min(1, dt * 1.6);
    const r = smoothed.current;
    reveal.set(r);
    const g = outer.current;
    if (!g) return;
    const away = 1 - r;
    // emerges from further back in the dark, turning slightly towards the deck
    const depth = reducedMotion ? 0 : away * 1.8;
    g.position.set(base.x + dir.x * depth, base.y, base.z + dir.z * depth);
    g.rotation.y = (obj.rotationY ?? 0) + (reducedMotion ? 0 : away * 0.35);
  });

  return (
    <group ref={outer} position={base.toArray()} rotation={[0, obj.rotationY ?? 0, 0]}>
      <group ref={inner} scale={obj.scale ?? 1}>
        <EraProp kind={obj.kind} />
      </group>
    </group>
  );
}

export function EraEnvironment({
  era,
  params,
  quality,
  reducedMotion,
}: {
  era: Era;
  params: SceneParams;
  quality: "high" | "medium" | "low";
  reducedMotion: boolean;
}) {
  const objects = quality === "low" ? era.objects.filter((o) => o.essential) : era.objects;
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (group.current) group.current.visible = params.era > 0.001;
  });
  return (
    <group ref={group}>
      {objects.map((o) => (
        <EraObjectNode key={`${o.kind}-${o.position.join(",")}`} obj={o} params={params} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}
