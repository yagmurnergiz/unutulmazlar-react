
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";

/**
 * Performance probe, enabled with ?debug. Publishes frame rate and renderer
 * counters on window.__unutulmazlarStats once a second for audits.
 */
export function DebugStats() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  useFrame(() => {
    (window as unknown as { __unutulmazlarThree: object }).__unutulmazlarThree = { scene, camera };
    (window as unknown as { __unutulmazlarScene: () => object }).__unutulmazlarScene = () => {
      let meshes = 0;
      let visible = 0;
      const hidden: string[] = [];
      const list: string[] = [];
      scene.traverse((o) => {
        if ((o as { isMesh?: boolean }).isMesh) {
          meshes++;
          let v = true;
          for (let p: typeof o | null = o; p; p = p.parent) if (!p.visible) v = false;
          if (v) {
            visible++;
            const m = o as THREE.Mesh;
            if (list.length < 14) {
              const wp = m.getWorldPosition(new (m.position.constructor as typeof THREE.Vector3)());
              list.push(`${m.geometry?.type}@${wp.toArray().map((n) => n.toFixed(2)).join(",")} s${m.getWorldScale(new (m.position.constructor as typeof THREE.Vector3)()).x.toFixed(2)}`);
            }
          }
        }
        if (!o.visible && hidden.length < 12) hidden.push(`${o.type}:${o.name || o.uuid.slice(0, 4)}@${o.position.toArray().map((n) => n.toFixed(1)).join(",")}`);
      });
      const cam = camera as THREE.PerspectiveCamera;
      return { meshes, visible, list, hidden, children: scene.children.length, cam: cam.position.toArray(), fov: cam.fov, rail: (window as unknown as { __rt?: unknown }).__rt };
    };
  });
  const acc = useRef({ frames: 0, t: 0 });
  useFrame((_, dt) => {
    const a = acc.current;
    a.frames++;
    a.t += dt;
    if (a.t < 1) return;
    const info = gl.info;
    (window as unknown as { __unutulmazlarStats: object }).__unutulmazlarStats = {
      fps: Math.round(a.frames / a.t),
      calls: info.render.calls,
      triangles: info.render.triangles,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      programs: info.programs?.length ?? 0,
      dpr: gl.getPixelRatio(),
    };
    a.frames = 0;
    a.t = 0;
  });
  return null;
}
