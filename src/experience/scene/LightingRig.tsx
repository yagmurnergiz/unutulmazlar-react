
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import type { World } from "@/data/types";
import type { SceneParams } from "../director";
import { runtime } from "../runtime";
import { FLOAT_POS } from "./Selector";
import { audio } from "@/audio/AudioEngine";

const beamVert = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const beamFrag = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
varying vec2 vUv;
void main() {
  // bright at the lamp, soft at the edges, dissolving towards the floor
  float edge = pow(sin(vUv.x * 3.14159), 2.0);
  float fall = smoothstep(0.0, 0.85, vUv.y);
  gl_FragColor = vec4(uColor, edge * fall * uOpacity);
}`;

/**
 * One design system, a different light for every world.
 *
 * Product-photography rig: a soft key (its colour temperature set by the
 * world), a narrow rim from behind in the world's rim colour, a wide top
 * light for the machine and era objects, and a dim fill. Haze is exponential
 * fog: a clear studio for Barış Manço, stage air for Müslüm Gürses. Stage
 * worlds add a visible beam from above. Everything eases between worlds as
 * the rail turns, so a change of record reads as a change of room.
 * Music nudges the rim and the beam only a little: felt, not seen.
 */
export function LightingRig({ params, world, quality }: { params: SceneParams; world: World; quality: string }) {
  const key = useRef<THREE.SpotLight>(null);
  const rim = useRef<THREE.SpotLight>(null);
  const top = useRef<THREE.SpotLight>(null);
  const shelf = useRef<THREE.SpotLight>(null);
  const stage = useRef<THREE.SpotLight>(null);
  const fill = useRef<THREE.HemisphereLight>(null);
  const scene = useThree((s) => s.scene);

  const target = useMemo(
    () => ({ key: new THREE.Color(world.key), rim: new THREE.Color(world.rim), haze: world.haze, beam: world.beam ? 1 : 0 }),
    [world],
  );
  const cur = useRef({
    key: new THREE.Color(world.key),
    rim: new THREE.Color(world.rim),
    haze: world.haze,
    beam: world.beam ? 1 : 0,
    light: 1,
    accentAmt: 0.3,
    era: 0,
    discovery: 0,
    level: 0,
  });
  const fog = useMemo(() => new THREE.FogExp2("#080808", 0.02), []);

  const beamMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: beamVert,
        fragmentShader: beamFrag,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: { uColor: { value: new THREE.Color("#f3e9da") }, uOpacity: { value: 0 } },
      }),
    [],
  );
  const beam = useRef<THREE.Mesh>(null);

  useEffect(() => {
    scene.fog = fog;
    [key, rim, top, shelf, stage].forEach((r) => r.current && scene.add(r.current.target));
    key.current?.target.position.set(0, 1.0, 0.3);
    rim.current?.target.position.set(0, 0.8, 0);
    top.current?.target.position.set(0, -0.35, 0.4);
    shelf.current?.target.position.set(0, 1.95, -0.4);
    stage.current?.target.position.copy(FLOAT_POS);
    return () => {
      scene.fog = null;
      [key, rim, top, shelf, stage].forEach((r) => r.current && scene.remove(r.current.target));
    };
  }, [scene, fog]);
  useEffect(() => () => beamMat.dispose(), [beamMat]);

  useFrame((_, dt) => {
    const c = cur.current;
    const k = Math.min(1, dt * 1.5);
    const kw = Math.min(1, dt * 1.1); // world changes ease a little slower: a room changing
    c.key.lerp(target.key, kw);
    c.rim.lerp(target.rim, kw);
    c.haze += (target.haze - c.haze) * kw;
    c.beam += (target.beam - c.beam) * kw;
    c.light += (params.light - c.light) * k;
    c.accentAmt += (params.accent - c.accentAmt) * k;
    c.era += (params.era - c.era) * k;
    c.discovery += (params.discovery - c.discovery) * k;
    const lvl = audio.level();
    c.level += (lvl - c.level) * Math.min(1, dt * 6);
    runtime.audioLevel = c.level;

    // a clean black: haze only hints at depth, it never greys the room
    fog.density = (quality === "low" ? 0.6 : 1) * c.haze * 0.3;

    // at the rail the chosen record stands in a follow spot; it goes out as the visitor enters
    const rail = THREE.MathUtils.clamp(1 - runtime.entry * 3, 0, 1) * (1 - c.discovery);

    if (key.current) {
      key.current.color.copy(c.key);
      // stage worlds are lit by the beam; the key drops back to let it read
      key.current.intensity = 150 * c.light * (1 - c.beam * 0.45) * (1 - rail * 0.55);
    }
    if (rim.current) {
      // museum light, not RGB: the world colour is mixed back towards white
      rim.current.color.copy(c.key).lerp(c.rim, 0.45 + c.accentAmt * 0.2);
      rim.current.intensity = (150 + c.level * 90) * c.light * (0.6 + c.accentAmt * 0.6);
    }
    if (top.current) {
      top.current.color.copy(c.key);
      top.current.intensity = (40 + c.era * 260) * c.light * Math.max(0.25, runtime.seq.device);
    }
    if (fill.current) fill.current.intensity = 0.14 * c.light;
    if (shelf.current) shelf.current.intensity = 170 * c.discovery;
    if (stage.current) stage.current.intensity = 150 * rail * c.light;
    scene.environmentIntensity = 0.55 * c.light;

    // the stage beam: present at the rail and while the record plays, gone at KEEP DIGGING
    const beamOn = c.beam * c.light * (1 - c.discovery) * (0.55 + c.level * 0.6);
    beamMat.uniforms.uOpacity.value = beamOn * 0.2;
    (beamMat.uniforms.uColor.value as THREE.Color).copy(c.key);
    if (beam.current) {
      beam.current.visible = beamOn > 0.01;
      const s = runtime.seq.seat;
      beam.current.position.set(0, THREE.MathUtils.lerp(6.4, 5.0, s), THREE.MathUtils.lerp(0.6, 0, s));
    }
  });

  return (
    <>
      <spotLight ref={key} position={[-5, 7.5, 6]} angle={0.42} penumbra={1} decay={2} distance={40} />
      <spotLight ref={rim} position={[3.8, 3.6, -6]} angle={0.5} penumbra={0.9} decay={2} distance={30} />
      <spotLight ref={top} position={[0.5, 11, 2.5]} angle={0.72} penumbra={1} decay={2} distance={40} />
      <spotLight ref={shelf} position={[0, 7, 7]} angle={0.5} penumbra={1} decay={2} distance={30} color="#f1e8dc" intensity={0} />
      {/* tungsten follow spot with a hard edge: old theatre light, cut clean */}
      <spotLight ref={stage} position={[0, 9.4, 1.6]} angle={0.25} penumbra={0.2} decay={2} distance={30} color="#ffdcae" intensity={0} />
      <hemisphereLight ref={fill} args={["#bfb6a8", "#080808", 0.14]} />
      <mesh ref={beam} material={beamMat} renderOrder={5} frustumCulled={false}>
        {/* open cone: narrow at the lamp, wide at the floor */}
        <cylinderGeometry args={[0.25, 2.6, 11, 48, 1, true]} />
      </mesh>
      <Environment resolution={quality === "low" ? 64 : 256} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[0, 6, 1]} rotation-x={Math.PI / 2} scale={[9, 1.4, 1]} color="#fffaf2" />
        <Lightformer form="rect" intensity={1.4} position={[-6, 2, 3]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} color="#f2ece2" />
        <Lightformer form="rect" intensity={0.9} position={[6, 2.5, -2]} rotation-y={-Math.PI / 2} scale={[1.2, 6, 1]} color="#e9e2d8" />
        <Lightformer form="ring" intensity={0.5} position={[0, 3, -7]} scale={3} color="#d8cfc2" />
      </Environment>
    </>
  );
}
