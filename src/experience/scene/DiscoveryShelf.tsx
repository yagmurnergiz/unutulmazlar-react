
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { RecordEntry } from "@/data/types";
import type { SceneParams } from "../director";
import { getSleeves } from "../textures";
import { FORMAT } from "../media";
import { RecordSleeve } from "./RecordSleeve";
import { LightReveal } from "./reveal";
import { useExperience } from "@/store/experienceStore";
import { goToRecord } from "../selector";
import { runtime } from "../runtime";
import { digTo } from "../dig";

/**
 * KEEP DIGGING: every other record standing in a row, oldest on the left.
 * The one in front is lit and turned to the visitor; the others lean away
 * into the dark. Click the one in front to enter it, any other to bring it
 * forward.
 */

interface Layout {
  /** distance between neighbours at the front of the shelf */
  gap: number;
  /** extra spacing lost per step further out */
  falloff: number;
  y: number;
  scale: number;
}

function ShelfSleeve({ record, index, params, layout }: { record: RecordEntry; index: number; params: SceneParams; layout: Layout }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const reveal = useMemo(() => new LightReveal(), []);
  const hovered = useRef(0);
  const shown = useRef(0);
  const { front, back } = getSleeves(record, 512);
  // true size relative to an LP jacket: a 45 sleeve is visibly smaller on the shelf
  const size = FORMAT[record.media.format].sleeve;
  const hoveredSlug = useExperience((s) => s.hoveredRelated);
  const reduced = useExperience((s) => s.reducedMotion);

  useEffect(() => {
    if (inner.current) reveal.attach(inner.current);
    return () => reveal.dispose();
  }, [reveal]);

  useFrame((state, dt) => {
    const g = outer.current;
    if (!g) return;
    const o = index - (runtime.digPos + runtime.digDrag);
    const d = Math.abs(o);
    g.visible = d < 3.6;
    if (!g.visible) return;
    // records come out of the dark from the front of the shelf outwards
    const target = THREE.MathUtils.clamp((params.discovery - d * 0.08) / 0.7, 0, 1);
    shown.current += (target - shown.current) * Math.min(1, dt * 1.8);
    const isHover = hoveredSlug === record.slug ? 1 : 0;
    hovered.current += (isHover - hovered.current) * Math.min(1, dt * 5);
    const r = shown.current;
    const front01 = Math.max(0, 1 - d); // 1 exactly in front
    const dim = THREE.MathUtils.clamp(1 - d * 0.28, 0.12, 1);
    // the record in front stands in full light; its neighbours fall away into the dark
    reveal.set(r * Math.min(1, dim * (0.88 + 0.12 * hovered.current) + front01 * 0.12));

    const away = 1 - r;
    const side = Math.sign(o) * Math.min(d, 1) * layout.gap + Math.sign(o) * Math.max(0, d - 1) * layout.gap * layout.falloff;
    const idle = reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.4 + index * 1.3) * 0.02;
    const s = layout.scale * (0.62 + 0.38 * front01);
    g.scale.setScalar(s);
    g.position.set(side, layout.y - away * 0.7 + idle + front01 * 0.12, -0.6 - Math.min(d, 2.5) * 0.7 - away * 1.4 + hovered.current * 0.35);
    // the one in front leans back a touch to catch the light from above
    g.rotation.set(Math.PI / 2 - 0.05 - front01 * 0.2 - hovered.current * 0.04, -THREE.MathUtils.clamp(o, -1.2, 1.2) * 0.5 + away * 0.2, 0);
  });

  const inFront = () => Math.abs(index - runtime.digPos) < 0.5;
  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (params.discovery < 0.6) return;
    useExperience.getState().setHoveredRelated(record.slug);
    useExperience.getState().setCursorLabel(inFront() ? "Enter" : "View");
  };
  const onOut = () => {
    if (useExperience.getState().hoveredRelated === record.slug) useExperience.getState().setHoveredRelated(null);
    useExperience.getState().setCursorLabel("");
  };
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (params.discovery < 0.6 || performance.now() < runtime.dragGuardUntil) return;
    const target = e.nativeEvent.target as HTMLElement | null;
    if (target?.closest("a,button,input,[data-no-3d]")) return;
    if (!inFront()) {
      digTo(index);
      return;
    }
    useExperience.getState().setCursorLabel("");
    goToRecord(record.slug);
  };

  return (
    <group ref={outer} onPointerOver={onOver} onPointerOut={onOut} onClick={onClick}>
      <group ref={inner}>
        <RecordSleeve front={front} back={back} open={false} size={size} />
      </group>
    </group>
  );
}

export function DiscoveryShelf({ records, params }: { records: RecordEntry[]; params: SceneParams }) {
  const group = useRef<THREE.Group>(null);
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  const layout = useMemo<Layout>(
    () =>
      aspect < 0.9
        ? { gap: 1.7, falloff: 0.5, y: 2.2, scale: 0.8 } // portrait: tighter, the neighbours peek in
        : { gap: 2.3, falloff: 0.62, y: 1.85, scale: 0.6 },
    [aspect],
  );

  useFrame(() => {
    if (group.current) group.current.visible = params.discovery > 0.001;
  });

  return (
    <group ref={group}>
      {records.map((r, i) => (
        <ShelfSleeve key={r.slug} record={r} index={i} params={params} layout={layout} />
      ))}
    </group>
  );
}
