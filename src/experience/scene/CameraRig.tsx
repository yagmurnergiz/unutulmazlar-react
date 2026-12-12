
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import { sample, type SceneParams } from "../director";
import { CAMERA } from "../shots";
import { runtime } from "../runtime";
import { useExperience } from "@/store/experienceStore";

/**
 * Cinematic camera. Samples the director for the scroll position, layers the
 * intro dolly on top, then damps towards it. The rail moving sideways gives
 * the camera a small lateral lean in the direction of travel, so switching
 * records feels like the room turning, not a slide changing.
 */
export function CameraRig({ params }: { params: SceneParams }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const reduced = useExperience((s) => s.reducedMotion);
  const touch = useExperience((s) => s.isTouch);

  const v = useMemo(
    () => ({
      pos: new THREE.Vector3(...CAMERA.INTRO.camPos),
      target: new THREE.Vector3(...CAMERA.INTRO.camTarget),
      wantPos: new THREE.Vector3(),
      wantTarget: new THREE.Vector3(),
      tmp: new THREE.Vector3(),
      fov: CAMERA.INTRO.fov,
      lastRail: 0,
      lean: 0,
    }),
    [],
  );

  useFrame((_, dt) => {
    sample(runtime.scrollY, params);
    v.wantPos.set(...params.camPos);
    v.wantTarget.set(...params.camTarget);
    let fov = params.fov;

    if (runtime.intro < 1) {
      const k = 1 - runtime.intro;
      v.wantPos.lerp(v.tmp.set(...CAMERA.INTRO.camPos), k);
      fov = THREE.MathUtils.lerp(fov, CAMERA.INTRO.fov, k);
    }

    // lean with the rail's velocity, only at the selector
    const rail = runtime.railPos + runtime.dragOffset;
    const vel = dt > 0 ? (rail - v.lastRail) / dt : 0;
    v.lastRail = rail;
    const leanTarget = reduced ? 0 : THREE.MathUtils.clamp(vel * 0.12, -0.35, 0.35) * (1 - runtime.seq.retreat);
    v.lean += (leanTarget - v.lean) * Math.min(1, dt * 3);
    v.wantPos.x += v.lean;
    v.wantTarget.x += v.lean * 0.5;

    if (!reduced && !touch) {
      v.wantPos.x += runtime.pointer.x * 0.18;
      v.wantPos.y += runtime.pointer.y * 0.1;
    }
    // portrait screens: pull back so the object and the text both fit
    const aspect = size.width / Math.max(1, size.height);
    if (aspect < 1) {
      v.tmp.copy(v.wantPos).sub(v.wantTarget);
      v.wantPos.copy(v.wantTarget).addScaledVector(v.tmp, 1 + (1 - aspect) * 0.9);
      fov += (1 - aspect) * 8;
    }

    const k = 1 - Math.exp(-dt * (reduced ? 6 : 2.4));
    v.pos.lerp(v.wantPos, k);
    v.target.lerp(v.wantTarget, k);
    v.fov += (fov - v.fov) * k;
    camera.position.copy(v.pos);
    camera.lookAt(v.target);
    if (Math.abs(camera.fov - v.fov) > 0.001) {
      camera.fov = v.fov;
      camera.updateProjectionMatrix();
    }
  }, -1);

  return null;
}
