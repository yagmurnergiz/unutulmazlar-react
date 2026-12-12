
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SceneParams } from "../director";
import { createFloorAlpha } from "../textures";

/** A dark ground that catches light pools and dissolves into the black. */
export function Floor({ params }: { params: SceneParams }) {
  const mesh = useRef<THREE.Mesh>(null);
  const alpha = useMemo(() => createFloorAlpha(), []);
  const mat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#141312",
        roughness: 0.82,
        metalness: 0,
        alphaMap: alpha,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
    [alpha],
  );
  useEffect(() => () => {
    mat.dispose();
    alpha.dispose();
  }, [mat, alpha]);
  const cur = useRef(0);
  useFrame((_, dt) => {
    cur.current += (params.floor - cur.current) * Math.min(1, dt * 1.5);
    mat.opacity = cur.current;
    if (mesh.current) mesh.current.visible = cur.current > 0.003;
  });
  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.352, 0]} material={mat} renderOrder={-3}>
      <planeGeometry args={[34, 34]} />
    </mesh>
  );
}
