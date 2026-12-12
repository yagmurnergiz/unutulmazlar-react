
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { RecordEntry } from "@/data/types";
import type { SceneParams } from "../director";
import { getPortrait } from "../textures";
import { runtime } from "../runtime";

const vert = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

/*
 * Vertical developing-print reveal: the image rises out of the dark from the
 * bottom edge with an uneven, paper-like front. No face distortion: the only
 * displacement is a tiny parallax offset of the sampling, capped at 0.4%.
 */
const frag = /* glsl */ `
uniform sampler2D uMap;
uniform float uReveal;
uniform float uLight;
uniform vec3 uAccent;
uniform vec2 uShift;
// where the image sits inside the frame, in frame UV: never cropped, never stretched
uniform vec2 uImgScale;
uniform vec2 uImgCenter;
uniform float uMatted;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float a = hash(i), b = hash(i + vec2(1, 0)), c = hash(i + vec2(0, 1)), d = hash(i + vec2(1, 1));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

void main() {
  float edge = uReveal * 1.25 - 0.12;
  float front = vUv.y + noise(vUv * vec2(9.0, 3.0)) * 0.12;
  float m = smoothstep(edge, edge - 0.14, front);
  vec2 p = (vUv - uImgCenter) / uImgScale + 0.5 + uShift * 0.003;
  float inside = step(0.0, p.x) * step(p.x, 1.0) * step(0.0, p.y) * step(p.y, 1.0);
  vec3 img = texture2D(uMap, clamp(p, 0.0, 1.0)).rgb;
  // a dark museum mat around the image, with a hairline where the print meets it
  vec2 d = abs(p - 0.5) - 0.5;
  float line = uMatted * (1.0 - smoothstep(0.0, 0.006, abs(max(d.x, d.y)))) * 0.35;
  vec3 mat = vec3(0.075, 0.07, 0.065) * (1.0 - 0.35 * length(vUv - 0.5));
  vec3 col = mix(mat, img, inside) + line;
  // light falls from above; a faint accent rim on one side
  float fall = mix(0.55, 1.0, smoothstep(0.0, 0.9, vUv.y));
  col *= fall * uLight;
  col += uAccent * smoothstep(0.75, 1.0, vUv.x) * 0.06 * uLight;
  gl_FragColor = vec4(col * m, m);
  #include <colorspace_fragment>
}`;

export function ArtistPortrait({ record, params, quality }: { record: RecordEntry; params: SceneParams; quality: string }) {
  const mesh = useRef<THREE.Mesh>(null);
  const placeholder = getPortrait(record, quality === "low" ? 512 : 1024);
  const loaded = useRef<THREE.Texture | null>(null);

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uMap: { value: placeholder },
          uReveal: { value: 0 },
          uLight: { value: 1 },
          uAccent: { value: new THREE.Color(record.world.accent) },
          uShift: { value: new THREE.Vector2() },
          uImgScale: { value: new THREE.Vector2(1, 1) },
          uImgCenter: { value: new THREE.Vector2(0.5, 0.5) },
          uMatted: { value: 0 },
        },
      }),
    [placeholder, record.world.accent],
  );

  // licensed photograph, when the record has one; the placeholder stays on failure
  useEffect(() => {
    if (!record.artist.image) return;
    let cancelled = false;
    new THREE.TextureLoader().load(
      record.artist.image,
      (t) => {
        if (cancelled) return t.dispose();
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        loaded.current = t;
        // contain the image in the 3:4 frame, leaving a mat; a little higher than centre,
        // as prints are hung, with room below for the wall label
        const img = t.image as { width: number; height: number };
        const ia = img.width / img.height;
        const aw = 3.0 * 0.86;
        const ah = 4.0 * 0.78;
        const [w, h] = ia > aw / ah ? [aw, aw / ia] : [ah * ia, ah];
        (mat.uniforms.uImgScale.value as THREE.Vector2).set(w / 3.0, h / 4.0);
        (mat.uniforms.uImgCenter.value as THREE.Vector2).set(0.5, 0.54);
        mat.uniforms.uMatted.value = 1;
        mat.uniforms.uMap.value = t;
      },
      undefined,
      () => console.warn("[portrait] image failed, keeping placeholder"),
    );
    return () => {
      cancelled = true;
      loaded.current?.dispose();
      loaded.current = null;
    };
  }, [record.artist.image, mat]);

  useEffect(() => () => mat.dispose(), [mat]);

  useFrame((_, dt) => {
    const u = mat.uniforms;
    u.uReveal.value += (params.portrait - u.uReveal.value) * Math.min(1, dt * 2.2);
    u.uLight.value = 0.75 + params.light * 0.25;
    (u.uShift.value as THREE.Vector2).set(runtime.pointer.x, runtime.pointer.y);
    if (mesh.current) mesh.current.visible = u.uReveal.value > 0.003;
  });

  return (
    <mesh ref={mesh} position={[0, 2.35, -3.4]} material={mat} renderOrder={-2}>
      <planeGeometry args={[3.0, 4.0]} />
    </mesh>
  );
}
