
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import * as THREE from "three";
import type { RecordEntry } from "@/data/types";
import { FORMAT, type FormatSpec } from "../media";
import { getGrooveMaps, getLabels } from "../textures";

/**
 * Fine grooves, added analytically in the fragment shader. They are far below
 * texel size, so their amplitude fades with screen-space derivatives before
 * they can alias into moiré.
 */
function patchGrooves(material: THREE.MeshPhysicalMaterial, spec: FormatSpec) {
  const freq = spec.material === "shellac" ? 700 : 1400;
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vDiscPos;\nvarying vec3 vRadialView;")
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vDiscPos = position;
        vRadialView = (modelViewMatrix * vec4(normalize(vec3(position.x, 0.0, position.z) + 1e-5), 0.0)).xyz;`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vDiscPos;\nvarying vec3 vRadialView;")
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        {
          float rr = length(vDiscPos.xz) / ${spec.radius.toFixed(3)};
          float f = rr * ${freq.toFixed(1)};
          float w = fwidth(f);
          float amp = clamp(1.0 - w * 0.9, 0.0, 1.0) * step(${(spec.labelRatio + 0.035).toFixed(3)}, rr) * step(rr, 0.965);
          normal = normalize(normal + normalize(vRadialView) * sin(f) * 0.06 * amp);
        }`,
      );
  };
  material.customProgramCacheKey = () => `disc-grooves-${spec.material}-${spec.radius}`;
}

export interface DiscHandle {
  group: THREE.Group;
  spinner: THREE.Group;
  /** 0 = in darkness, 1 = fully lit */
  setBrightness: (b: number) => void;
}

interface Props {
  record: RecordEntry;
  quality: "high" | "medium" | "low";
  /** only the active record gets the analytic fine grooves */
  fine?: boolean;
}

/**
 * One physical disc: LP, 45 or 78, built flat in its local XZ plane (normal
 * +Y). Pose and spin are driven from outside, every frame, through the handle,
 * so moving records along the rail never re-renders React.
 */
export const Disc = forwardRef<DiscHandle, Props>(function Disc({ record, quality, fine = false }, ref) {
  const spec = FORMAT[record.media.format];
  const group = useRef<THREE.Group>(null);
  const spinner = useRef<THREE.Group>(null);
  const shellac = spec.material === "shellac";
  // one map size per tier: switching the active record never regenerates maps mid-animation
  const mapSize = quality === "low" ? 512 : 1024;
  const maps = getGrooveMaps(mapSize, spec.labelRatio, record.media.format === "lp" ? 6 : 1, shellac);
  const labels = getLabels(record, quality === "low" ? 512 : 1024);

  const mats = useMemo(() => {
    const disc = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(shellac ? "#16110d" : "#0a0a0b"),
      roughness: shellac ? 1.25 : 1,
      metalness: 0,
      roughnessMap: maps.roughness,
      normalMap: maps.normal,
      normalScale: new THREE.Vector2(shellac ? 1.5 : 1, shellac ? 1.5 : 1),
      clearcoat: quality === "low" ? 0 : shellac ? 0.12 : 0.35,
      clearcoatRoughness: shellac ? 0.5 : 0.28,
      specularIntensity: shellac ? 0.65 : 0.9,
      ior: 1.5,
    });
    if (quality !== "low") {
      disc.anisotropy = shellac ? 0.45 : 0.85;
      disc.anisotropyMap = maps.anisotropy;
    }
    if (fine && quality === "high") patchGrooves(disc, spec);
    const edge = new THREE.MeshPhysicalMaterial({
      color: shellac ? "#120e0b" : "#070707",
      roughness: shellac ? 0.55 : 0.32,
      clearcoat: shellac ? 0.1 : 0.4,
      clearcoatRoughness: 0.2,
    });
    const labelA = new THREE.MeshStandardMaterial({ map: labels.A, roughness: shellac ? 0.55 : 0.72, metalness: 0 });
    const labelB = new THREE.MeshStandardMaterial({ map: labels.B, roughness: 0.72, metalness: 0 });
    return { disc, edge, labelA, labelB, base: { disc: disc.color.clone(), edge: edge.color.clone() } };
  }, [maps, labels, quality, shellac, fine, spec]);

  useEffect(() => () => Object.values(mats).forEach((m) => (m as THREE.Material).dispose?.()), [mats]);

  const geo = useMemo(() => {
    const seg = quality === "low" ? 96 : 192;
    const R = spec.radius;
    const T = spec.thickness;
    const L = R * spec.labelRatio;
    const top = new THREE.RingGeometry(L, R, seg, 1);
    top.rotateX(-Math.PI / 2);
    top.translate(0, T / 2, 0);
    const bottom = new THREE.RingGeometry(L, R, seg, 1);
    bottom.rotateX(Math.PI / 2);
    bottom.translate(0, -T / 2, 0);
    // rolled edge profile
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 6; i++) {
      const a = (i / 6) * Math.PI - Math.PI / 2;
      pts.push(new THREE.Vector2(R - 0.004 + Math.cos(a) * 0.004, Math.sin(a) * (T / 2)));
    }
    const edge = new THREE.LatheGeometry(pts, seg);
    const labelTop = new THREE.CircleGeometry(L, 96);
    labelTop.rotateX(-Math.PI / 2);
    labelTop.translate(0, T / 2 - 0.0004, 0);
    const labelBottom = new THREE.CircleGeometry(L, 64);
    labelBottom.rotateX(Math.PI / 2);
    labelBottom.translate(0, -T / 2 + 0.0004, 0);
    const step = new THREE.CylinderGeometry(L, L, T - 0.001, 96, 1, true);
    return { top, bottom, edge, labelTop, labelBottom, step };
  }, [quality, spec]);
  useEffect(() => () => Object.values(geo).forEach((g) => g.dispose()), [geo]);

  const lastB = useRef(-1);
  useImperativeHandle(
    ref,
    () => ({
      get group() {
        return group.current as THREE.Group;
      },
      get spinner() {
        return spinner.current as THREE.Group;
      },
      setBrightness: (b: number) => {
        const q = Math.round(Math.max(0, Math.min(1, b)) * 100) / 100;
        if (q === lastB.current) return;
        lastB.current = q;
        const k = q * q;
        mats.disc.color.copy(mats.base.disc).multiplyScalar(Math.max(k, 0.0001));
        mats.disc.envMapIntensity = k;
        // never exactly 0 while clearcoat is on: crossing zero recompiles the shader
        if (quality !== "low") mats.disc.clearcoat = Math.max(1e-4, (shellac ? 0.12 : 0.35) * k);
        mats.disc.specularIntensity = (shellac ? 0.65 : 0.9) * k;
        mats.edge.color.copy(mats.base.edge).multiplyScalar(Math.max(k, 0.0001));
        mats.edge.envMapIntensity = k;
        mats.labelA.color.setScalar(k);
        mats.labelB.color.setScalar(k);
        if (group.current) group.current.visible = q > 0.01;
      },
    }),
    [mats, quality, shellac],
  );

  return (
    <group ref={group}>
      <group ref={spinner}>
        <mesh geometry={geo.top} material={mats.disc} />
        <mesh geometry={geo.bottom} material={mats.disc} />
        <mesh geometry={geo.edge} material={mats.edge} />
        <mesh geometry={geo.step} material={mats.edge} />
        <mesh geometry={geo.labelTop} material={mats.labelA} />
        <mesh geometry={geo.labelBottom} material={mats.labelB} />
      </group>
    </group>
  );
});
