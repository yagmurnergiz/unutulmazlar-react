
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { runtime } from "../runtime";
import { LightReveal } from "./reveal";
import { createShadowTexture } from "../textures";
import type { SceneParams } from "../director";
import { useExperience } from "@/store/experienceStore";
import { getRecord } from "@/data";
import { FORMAT } from "../media";
import { armAngleFor, useDevicePresence } from "./devicePresence";

export const PLATTER_R = 1.62;
export const PIVOT = new THREE.Vector3(2.05, 0, -1.25);
export const ARM_LEN = 2.33;

/** Sixty strobe marks on the platter rim, one draw call. */
function StrobeDots({ material }: { material: THREE.Material }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const o = new THREE.Object3D();
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      o.position.set(Math.cos(a) * (PLATTER_R + 0.001), 0.05, Math.sin(a) * (PLATTER_R + 0.001));
      o.rotation.set(0, -a, 0);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[undefined, material, 60]}>
      <boxGeometry args={[0.004, 0.022, 0.05]} />
    </instancedMesh>
  );
}

/**
 * Procedural turntable: plinth, platter with mat, spindle and a straight
 * tonearm with headshell, cartridge and counterweight. Kept in one group so
 * a GLB can replace it; the tonearm exposes the same two joints (swing, lift).
 */
export function Turntable({ quality, params }: { quality: "high" | "medium" | "low"; params: SceneParams }) {
  const root = useRef<THREE.Group>(null);
  const platter = useRef<THREE.Group>(null);
  const armSwing = useRef<THREE.Group>(null);
  const armLift = useRef<THREE.Group>(null);
  const reveal = useMemo(() => new LightReveal(), []);
  const shadowTex = useMemo(() => createShadowTexture(), []);
  const creep = useRef(0);
  const presence = useDevicePresence("turntable");
  const activeSlug = useExperience((s) => s.activeSlug);
  const active = activeSlug ? getRecord(activeSlug) : undefined;
  // the lead-in groove sits just inside the rim of whatever is on the platter
  const leadIn = active && FORMAT[active.media.format].device === "turntable" ? FORMAT[active.media.format].radius * 0.95 : 1.45;
  const armPlay = useMemo(() => armAngleFor(PIVOT.x, PIVOT.z, ARM_LEN, leadIn), [leadIn]);

  const mats = useMemo(
    () => ({
      plinth: new THREE.MeshPhysicalMaterial({ color: "#2a1d15", roughness: 0.55, clearcoat: 0.35, clearcoatRoughness: 0.45 }),
      plinthTrim: new THREE.MeshStandardMaterial({ color: "#8a8680", metalness: 1, roughness: 0.32 }),
      platter: new THREE.MeshStandardMaterial({ color: "#9a9894", metalness: 1, roughness: 0.28 }),
      mat: new THREE.MeshStandardMaterial({ color: "#121212", roughness: 0.95 }),
      chrome: new THREE.MeshStandardMaterial({ color: "#d8d6d2", metalness: 1, roughness: 0.14 }),
      black: new THREE.MeshStandardMaterial({ color: "#151515", metalness: 0.2, roughness: 0.5 }),
      cart: new THREE.MeshStandardMaterial({ color: "#1c1c1c", metalness: 0.1, roughness: 0.4, emissive: new THREE.Color("#000") }),
      shadow: new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.9 }),
    }),
    [shadowTex],
  );

  useEffect(() => {
    if (root.current) reveal.attach(root.current);
    return () => {
      reveal.dispose();
      Object.values(mats).forEach((m) => m.dispose());
      shadowTex.dispose();
    };
  }, [mats, reveal, shadowTex]);

  const seg = quality === "low" ? 48 : 96;

  useFrame((_, dt) => {
    const s = runtime.seq;
    const p = presence.update(dt);
    // at KEEP DIGGING the deck recedes so the waiting records carry the light
    const lit = p * (1 - 0.8 * params.discovery);
    reveal.set(lit);
    mats.shadow.opacity = 0.9 * lit;
    if (root.current) root.current.position.y = -(1 - p) * 0.7;
    const arm = presence.mine ? s.arm : 0;
    const lift = presence.mine ? s.lift : 1;
    // the platter turns with the record
    if (platter.current && presence.mine) platter.current.rotation.y -= runtime.spin * dt;
    // the arm drifts inward very slowly while playing, as it tracks the spiral
    if (lift < 0.05 && runtime.spin > 1) creep.current = Math.min(0.12, creep.current + dt * 0.0022);
    if (arm < 0.5) creep.current = 0;
    if (armSwing.current) armSwing.current.rotation.y = armPlay * arm - creep.current * arm;
    if (armLift.current) armLift.current.rotation.x = -0.11 * lift;
  });

  return (
    <group ref={root}>
      {/* soft contact shadow under the plinth */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.45, -0.355, -0.05]} material={mats.shadow} renderOrder={-1}>
        <planeGeometry args={[7.2, 5.8]} />
      </mesh>
      <RoundedBox args={[4.7, 0.34, 3.7]} radius={0.05} smoothness={3} position={[0.45, -0.17, -0.05]} material={mats.plinth} />
      <mesh position={[0.45, -0.345, -0.05]} material={mats.plinthTrim}>
        <boxGeometry args={[4.66, 0.012, 3.66]} />
      </mesh>

      <group ref={platter}>
        <mesh position={[0, 0.07, 0]} material={mats.platter}>
          <cylinderGeometry args={[PLATTER_R, PLATTER_R, 0.1, seg]} />
        </mesh>
        {/* strobe dots on the platter rim */}
        {quality !== "low" && <StrobeDots material={mats.black} />}
        <mesh position={[0, 0.126, 0]} material={mats.mat}>
          <cylinderGeometry args={[PLATTER_R - 0.04, PLATTER_R - 0.04, 0.012, seg]} />
        </mesh>
        <mesh position={[0, 0.2, 0]} material={mats.chrome}>
          <cylinderGeometry args={[0.022, 0.022, 0.14, 16]} />
        </mesh>
      </group>

      {/* tonearm base */}
      <group position={[PIVOT.x, 0, PIVOT.z]}>
        <mesh position={[0, 0.03, 0]} material={mats.plinthTrim}>
          <cylinderGeometry args={[0.24, 0.26, 0.06, 40]} />
        </mesh>
        <mesh position={[0, 0.16, 0]} material={mats.chrome}>
          <cylinderGeometry args={[0.06, 0.07, 0.24, 24]} />
        </mesh>
        {/* arm rest */}
        <mesh position={[0.02, 0.12, ARM_LEN - 0.3]} material={mats.black}>
          <cylinderGeometry args={[0.028, 0.03, 0.26, 12]} />
        </mesh>
        {/* cue lever */}
        <mesh position={[0.34, 0.08, 0.3]} material={mats.chrome}>
          <boxGeometry args={[0.05, 0.05, 0.3]} />
        </mesh>

        <group ref={armSwing} position={[0, 0.3, 0]}>
          <group ref={armLift}>
            <mesh material={mats.chrome}>
              <sphereGeometry args={[0.07, 20, 12]} />
            </mesh>
            <mesh position={[0, 0, ARM_LEN / 2 - 0.12]} rotation={[Math.PI / 2, 0, 0]} material={mats.chrome}>
              <cylinderGeometry args={[0.019, 0.019, ARM_LEN - 0.24, 16]} />
            </mesh>
            {/* headshell and cartridge */}
            <mesh position={[0, -0.012, ARM_LEN - 0.08]} rotation={[0, 0.3, 0]} material={mats.black}>
              <boxGeometry args={[0.13, 0.018, 0.3]} />
            </mesh>
            <mesh position={[0, -0.075, ARM_LEN - 0.04]} rotation={[0, 0.3, 0]} material={mats.cart}>
              <boxGeometry args={[0.085, 0.1, 0.13]} />
            </mesh>
            <mesh position={[0, -0.138, ARM_LEN]} rotation={[Math.PI, 0, 0]} material={mats.chrome}>
              <coneGeometry args={[0.006, 0.022, 8]} />
            </mesh>
            {/* counterweight */}
            <mesh position={[0, 0, -0.42]} rotation={[Math.PI / 2, 0, 0]} material={mats.black}>
              <cylinderGeometry args={[0.1, 0.1, 0.2, 32]} />
            </mesh>
            <mesh position={[0, 0, -0.26]} rotation={[Math.PI / 2, 0, 0]} material={mats.chrome}>
              <cylinderGeometry args={[0.028, 0.028, 0.2, 12]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
