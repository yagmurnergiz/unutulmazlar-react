
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { SceneParams } from "../director";
import { runtime } from "../runtime";
import { FORMAT, PLATTER_TOP } from "../media";
import { LightReveal } from "./reveal";
import { createShadowTexture } from "../textures";
import { armAngleFor, useDevicePresence } from "./devicePresence";

const PIVOT = new THREE.Vector3(1.8, 0, -1.4);
const ARM_LEN = 2.05;

/**
 * A portable gramophone of the early 1930s: a leather-covered case with its
 * lid open, a felt platter, a nickel tonearm ending in a soundbox, and a
 * winding crank. Home listeners of the period mostly had machines like this
 * with the horn folded inside, not the open brass horn of earlier decades.
 * Same joints as the turntable (swing, lift), so the choreography is shared.
 */
export function Gramophone({ quality, params }: { quality: "high" | "medium" | "low"; params: SceneParams }) {
  const root = useRef<THREE.Group>(null);
  const platter = useRef<THREE.Group>(null);
  const armSwing = useRef<THREE.Group>(null);
  const armLift = useRef<THREE.Group>(null);
  const crank = useRef<THREE.Group>(null);
  const reveal = useMemo(() => new LightReveal(), []);
  const shadowTex = useMemo(() => createShadowTexture(), []);
  const presence = useDevicePresence("gramophone");
  const armPlay = useMemo(() => armAngleFor(PIVOT.x, PIVOT.z, ARM_LEN, FORMAT.shellac78.radius * 0.95), []);

  const mats = useMemo(
    () => ({
      case: new THREE.MeshStandardMaterial({ color: "#1f1813", roughness: 0.78 }),
      lining: new THREE.MeshStandardMaterial({ color: "#3b2a22", roughness: 1 }),
      felt: new THREE.MeshStandardMaterial({ color: "#26331f", roughness: 1 }),
      nickel: new THREE.MeshStandardMaterial({ color: "#cfcac0", metalness: 1, roughness: 0.22 }),
      brass: new THREE.MeshStandardMaterial({ color: "#b08d57", metalness: 1, roughness: 0.34 }),
      mica: new THREE.MeshPhysicalMaterial({ color: "#d8cfb8", roughness: 0.2, metalness: 0.2, clearcoat: 0.6 }),
      dark: new THREE.MeshStandardMaterial({ color: "#121212", roughness: 0.6 }),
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

  const seg = quality === "low" ? 40 : 80;

  useFrame((_, dt) => {
    const s = runtime.seq;
    const p = presence.update(dt);
    const lit = p * (1 - 0.8 * params.discovery);
    reveal.set(lit);
    mats.shadow.opacity = 0.9 * lit;
    if (root.current) root.current.position.y = -(1 - p) * 0.7;
    const arm = presence.mine ? s.arm : 0;
    const lift = presence.mine ? s.lift : 1;
    if (platter.current && presence.mine) platter.current.rotation.y -= runtime.spin * dt;
    // the crank turns a quarter while the arm swings over: the machine being wound
    if (crank.current) crank.current.rotation.x = -arm * Math.PI * 0.5;
    if (armSwing.current) armSwing.current.rotation.y = armPlay * arm;
    if (armLift.current) armLift.current.rotation.x = -0.12 * lift;
  });

  return (
    <group ref={root}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.3, -0.355, -0.1]} material={mats.shadow} renderOrder={-1}>
        <planeGeometry args={[6.6, 6.0]} />
      </mesh>
      {/* case */}
      <RoundedBox args={[4.3, 0.34, 3.9]} radius={0.06} smoothness={3} position={[0.3, -0.17, -0.1]} material={mats.case} />
      {/* open lid, hinged at the back edge, leaning back */}
      <group position={[0.3, 0, -2.05]} rotation={[-1.72, 0, 0]}>
        <RoundedBox args={[4.3, 3.8, 0.1]} radius={0.05} smoothness={2} position={[0, 1.9, -0.05]} material={mats.case} />
        <mesh position={[0, 1.9, 0.005]} material={mats.lining}>
          <planeGeometry args={[4.0, 3.5]} />
        </mesh>
        {/* record pocket in the lid */}
        <mesh position={[0, 2.1, 0.012]} material={mats.dark}>
          <planeGeometry args={[2.6, 1.6]} />
        </mesh>
      </group>
      {/* brass corner caps */}
      {[
        [-1.83, -1.98],
        [2.43, -1.98],
        [-1.83, 1.78],
        [2.43, 1.78],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, -0.17, z]} material={mats.brass}>
          <boxGeometry args={[0.16, 0.36, 0.16]} />
        </mesh>
      ))}

      <group ref={platter}>
        <mesh position={[0, 0.06, 0]} material={mats.dark}>
          <cylinderGeometry args={[1.38, 1.38, 0.1, seg]} />
        </mesh>
        <mesh position={[0, PLATTER_TOP - 0.005, 0]} material={mats.felt}>
          <cylinderGeometry args={[1.36, 1.36, 0.01, seg]} />
        </mesh>
        <mesh position={[0, 0.2, 0]} material={mats.nickel}>
          <cylinderGeometry args={[0.022, 0.022, 0.14, 12]} />
        </mesh>
      </group>

      {/* needle cup and speed plate */}
      <mesh position={[-1.55, 0.02, 1.35]} material={mats.nickel}>
        <cylinderGeometry args={[0.16, 0.16, 0.05, 24]} />
      </mesh>

      {/* winding crank on the right side */}
      <group ref={crank} position={[2.46, -0.17, 0.4]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={mats.nickel}>
          <cylinderGeometry args={[0.03, 0.03, 0.4, 10]} />
        </mesh>
        <mesh position={[0.2, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]} material={mats.nickel}>
          <cylinderGeometry args={[0.025, 0.025, 0.5, 10]} />
        </mesh>
        <mesh position={[0.2, 0, 0.5]} rotation={[0, 0, Math.PI / 2]} material={mats.dark}>
          <cylinderGeometry args={[0.05, 0.05, 0.18, 12]} />
        </mesh>
      </group>

      {/* tonearm */}
      <group position={[PIVOT.x, 0, PIVOT.z]}>
        <mesh position={[0, 0.05, 0]} material={mats.nickel}>
          <cylinderGeometry args={[0.2, 0.24, 0.1, 32]} />
        </mesh>
        <mesh position={[0, 0.18, 0]} material={mats.nickel}>
          <cylinderGeometry args={[0.09, 0.1, 0.18, 24]} />
        </mesh>
        <mesh position={[0.02, 0.1, ARM_LEN - 0.35]} material={mats.dark}>
          <cylinderGeometry args={[0.03, 0.03, 0.2, 10]} />
        </mesh>
        <group ref={armSwing} position={[0, 0.3, 0]}>
          <group ref={armLift}>
            {/* tapered tube */}
            <mesh position={[0, 0, ARM_LEN / 2 - 0.25]} rotation={[Math.PI / 2, 0, 0]} material={mats.nickel}>
              <cylinderGeometry args={[0.035, 0.06, ARM_LEN - 0.5, 16]} />
            </mesh>
            {/* gooseneck */}
            <mesh position={[0, 0.02, ARM_LEN - 0.3]} rotation={[0.9, 0, 0]} material={mats.nickel}>
              <cylinderGeometry args={[0.035, 0.035, 0.2, 12]} />
            </mesh>
            {/* soundbox, standing on edge, with its mica diaphragm */}
            <group position={[0, 0.04, ARM_LEN - 0.1]} rotation={[0, 0, Math.PI / 2]}>
              <mesh material={mats.nickel}>
                <cylinderGeometry args={[0.16, 0.16, 0.06, 28]} />
              </mesh>
              <mesh position={[0, 0.037, 0]} material={mats.mica}>
                <cylinderGeometry args={[0.115, 0.115, 0.004, 28]} />
              </mesh>
            </group>
            <mesh position={[0, -0.094, ARM_LEN - 0.02]} rotation={[Math.PI, 0, 0]} material={mats.nickel}>
              <coneGeometry args={[0.01, 0.08, 8]} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
