
import { forwardRef, useEffect, useMemo } from "react";
import * as THREE from "three";

export const SLEEVE_W = 3.14;
export const SLEEVE_T = 0.034;

/**
 * A card sleeve: front and back panels, three paper edges, open on +x.
 * Built flat in its local XZ plane (normal +Y) so it shares the record's frame.
 * A GLB can replace this later; keep the same local frame and opening side.
 */
export const RecordSleeve = forwardRef<
  THREE.Group,
  { front: THREE.Texture; back: THREE.Texture; open?: boolean; brightness?: number; size?: number; thickness?: number } & React.ComponentProps<"group">
>(function RecordSleeve({ front, back, open = true, brightness = 1, size = SLEEVE_W, thickness = SLEEVE_T, ...props }, ref) {
  const mats = useMemo(() => {
    const paper = new THREE.MeshStandardMaterial({ color: "#1e1b18", roughness: 0.92 });
    const f = new THREE.MeshStandardMaterial({ map: front, roughness: 0.82, metalness: 0 });
    const b = new THREE.MeshStandardMaterial({ map: back, roughness: 0.88, metalness: 0 });
    const inside = new THREE.MeshStandardMaterial({ color: "#0c0b0a", roughness: 1, side: THREE.DoubleSide });
    return { paper, f, b, inside };
  }, [front, back]);

  useEffect(() => {
    const c = new THREE.Color(brightness, brightness, brightness);
    mats.f.color.copy(c);
    mats.b.color.copy(c);
    mats.paper.color.set("#1e1b18").multiplyScalar(brightness);
  }, [brightness, mats]);

  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);

  const geo = useMemo(() => {
    const panel = new THREE.PlaneGeometry(size, size);
    const edgeLong = new THREE.BoxGeometry(size, thickness, 0.006);
    const edgeSide = new THREE.BoxGeometry(0.006, thickness, size);
    return { panel, edgeLong, edgeSide };
  }, [size, thickness]);
  useEffect(() => () => Object.values(geo).forEach((g) => g.dispose()), [geo]);

  const h = size / 2;
  const y = thickness / 2;
  return (
    <group ref={ref} {...props}>
      {/* front faces +Y (towards the viewer when the frame is stood up) */}
      <mesh geometry={geo.panel} material={mats.f} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} />
      <mesh geometry={geo.panel} material={mats.b} rotation={[Math.PI / 2, 0, 0]} position={[0, -y, 0]} />
      <mesh geometry={geo.panel} material={mats.inside} rotation={[-Math.PI / 2, 0, 0]} position={[0, y - 0.002, 0]} />
      <mesh geometry={geo.edgeLong} material={mats.paper} position={[0, 0, -h]} />
      <mesh geometry={geo.edgeLong} material={mats.paper} position={[0, 0, h]} />
      <mesh geometry={geo.edgeSide} material={mats.paper} position={[-h, 0, 0]} />
      {!open && <mesh geometry={geo.edgeSide} material={mats.paper} position={[h, 0, 0]} />}
    </group>
  );
});
