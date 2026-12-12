
import { RoundedBox } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { EraObjectKind } from "@/data/types";

/**
 * Procedural stand-ins for era objects, built from primitives at a common
 * scale (1 unit ~ 20cm, resting on y = -0.35, the floor). Each kind is a
 * separate component so a GLB can replace any one of them independently:
 * add `models[kind]` and swap the component in `EraProp`.
 */

const FLOOR = -0.35;

function useMats() {
  return useMemo(
    () => ({
      bakelite: new THREE.MeshPhysicalMaterial({ color: "#3a2618", roughness: 0.35, clearcoat: 0.5 }),
      cream: new THREE.MeshStandardMaterial({ color: "#d9cfbd", roughness: 0.6 }),
      fabric: new THREE.MeshStandardMaterial({ color: "#6b5a44", roughness: 1 }),
      wood: new THREE.MeshPhysicalMaterial({ color: "#4a2e1c", roughness: 0.5, clearcoat: 0.3 }),
      dark: new THREE.MeshStandardMaterial({ color: "#1a1a1a", roughness: 0.55, metalness: 0.2 }),
      metal: new THREE.MeshStandardMaterial({ color: "#a9a59f", roughness: 0.3, metalness: 1 }),
      // a set left on: the tube glows faintly, the only light the room makes itself
      glass: new THREE.MeshPhysicalMaterial({ color: "#1d2322", roughness: 0.12, clearcoat: 1, emissive: new THREE.Color("#2a3a3c"), emissiveIntensity: 0.3 }),
      dial: new THREE.MeshStandardMaterial({ color: "#d9cfbd", roughness: 0.6, emissive: new THREE.Color("#c98a3c"), emissiveIntensity: 0.35 }),
      paper: new THREE.MeshStandardMaterial({ color: "#cfc6b4", roughness: 0.95 }),
      ink: new THREE.MeshStandardMaterial({ color: "#2b2926", roughness: 0.9 }),
      red: new THREE.MeshStandardMaterial({ color: "#7a1f1c", roughness: 0.5 }),
      // a lamp left on: the lens glows
      lamp: new THREE.MeshStandardMaterial({ color: "#f5e6c8", roughness: 0.3, emissive: new THREE.Color("#f2dcb0"), emissiveIntensity: 0.9 }),
      // painted film-poster field: dusk colours, deliberately not a real poster
      cinema: new THREE.MeshStandardMaterial({ color: "#3d2b3a", roughness: 0.8, emissive: new THREE.Color("#1a0f16"), emissiveIntensity: 0.3 }),
      green: new THREE.MeshStandardMaterial({ color: "#3b4a3a", roughness: 0.55 }),
    }),
    [],
  );
}

type Mats = ReturnType<typeof useMats>;

function Radio({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <RoundedBox args={[1.9, 1.15, 0.8]} radius={0.12} smoothness={3} position={[0, 0.58, 0]} material={m.bakelite} />
      <mesh position={[-0.35, 0.62, 0.41]} material={m.fabric}>
        <boxGeometry args={[0.95, 0.7, 0.02]} />
      </mesh>
      <mesh position={[0.52, 0.72, 0.41]} material={m.dial}>
        <boxGeometry args={[0.55, 0.3, 0.02]} />
      </mesh>
      {[0.36, 0.68].map((x) => (
        <mesh key={x} position={[x, 0.3, 0.43]} rotation={[Math.PI / 2, 0, 0]} material={m.cream}>
          <cylinderGeometry args={[0.08, 0.08, 0.06, 20]} />
        </mesh>
      ))}
    </group>
  );
}

function Crt({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      {/* legs and cabinet */}
      {[-0.75, 0.75].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]} material={m.metal}>
          <cylinderGeometry args={[0.025, 0.02, 0.6, 8]} />
        </mesh>
      ))}
      <RoundedBox args={[2.1, 1.7, 1.5]} radius={0.1} smoothness={3} position={[0, 1.45, -0.1]} material={m.wood} />
      <RoundedBox args={[1.45, 1.15, 0.12]} radius={0.16} smoothness={4} position={[-0.2, 1.5, 0.66]} material={m.glass} />
      <mesh position={[0.78, 1.7, 0.66]} rotation={[Math.PI / 2, 0, 0]} material={m.metal}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 20]} />
      </mesh>
      <mesh position={[0.78, 1.35, 0.66]} rotation={[Math.PI / 2, 0, 0]} material={m.metal}>
        <cylinderGeometry args={[0.06, 0.06, 0.06, 20]} />
      </mesh>
    </group>
  );
}

function Cassette({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <RoundedBox args={[2.2, 0.55, 1.4]} radius={0.04} smoothness={2} position={[0, 0.28, 0]} material={m.dark} />
      <mesh position={[-0.35, 0.33, 0.71]} material={m.glass}>
        <boxGeometry args={[0.9, 0.34, 0.02]} />
      </mesh>
      {[-0.55, -0.15].map((x) => (
        <mesh key={x} position={[x, 0.33, 0.72]} rotation={[Math.PI / 2, 0, 0]} material={m.cream}>
          <cylinderGeometry args={[0.07, 0.07, 0.01, 16]} />
        </mesh>
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={i} position={[0.35 + i * 0.13, 0.12, 0.72]} material={m.metal}>
          <boxGeometry args={[0.1, 0.07, 0.03]} />
        </mesh>
      ))}
      <mesh position={[0.72, 0.4, 0.71]} material={m.red}>
        <boxGeometry args={[0.36, 0.08, 0.02]} />
      </mesh>
    </group>
  );
}

function Telephone({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <RoundedBox args={[0.95, 0.42, 0.95]} radius={0.12} smoothness={3} position={[0, 0.21, 0]} material={m.green} />
      <mesh position={[0, 0.44, 0.12]} rotation={[-0.5, 0, 0]} material={m.cream}>
        <cylinderGeometry args={[0.3, 0.3, 0.03, 32]} />
      </mesh>
      <group position={[0, 0.56, -0.12]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={m.green}>
          <capsuleGeometry args={[0.07, 0.75, 4, 12]} />
        </mesh>
        {[-0.44, 0.44].map((x) => (
          <mesh key={x} position={[x, -0.05, 0]} material={m.green}>
            <sphereGeometry args={[0.13, 16, 10]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** A generic printed page: masthead rule, columns of type, one photo block. No real title. */
let pageTexture: THREE.CanvasTexture | null = null;
function getPageTexture() {
  if (pageTexture) return pageTexture;
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 352;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#d4cbb8";
  ctx.fillRect(0, 0, 512, 352);
  ctx.fillStyle = "#2a2724";
  ctx.fillRect(24, 18, 464, 30);
  ctx.fillRect(24, 56, 464, 2);
  ctx.fillRect(24, 70, 300, 14);
  ctx.globalAlpha = 0.85;
  ctx.fillRect(344, 70, 144, 108);
  const cols = [24, 124, 224];
  for (const x of cols) {
    for (let y = 96; y < 334; y += 7) {
      if (x === 224 && y < 186) continue;
      ctx.globalAlpha = 0.35 + Math.random() * 0.2;
      ctx.fillRect(x, y, 86 - Math.random() * 12, 2.4);
    }
  }
  for (let y = 190; y < 334; y += 7) {
    ctx.globalAlpha = 0.4;
    ctx.fillRect(344, y, 140 - Math.random() * 14, 2.4);
  }
  pageTexture = new THREE.CanvasTexture(c);
  pageTexture.colorSpace = THREE.SRGBColorSpace;
  pageTexture.anisotropy = 8;
  return pageTexture;
}

function Newspaper({ m }: { m: Mats }) {
  const printed = useMemo(() => new THREE.MeshStandardMaterial({ map: getPageTexture(), roughness: 0.95 }), []);
  useEffect(() => () => printed.dispose(), [printed]);
  return (
    <group position={[0, FLOOR + 0.01, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0.1]} material={m.paper}>
        <boxGeometry args={[1.6, 1.1, 0.012]} />
      </mesh>
      <mesh position={[0.05, 0.013, 0.08]} rotation={[-Math.PI / 2, 0, -0.05]} material={printed}>
        <planeGeometry args={[1.55, 1.07]} />
      </mesh>
    </group>
  );
}

function Reel({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <RoundedBox args={[1.9, 2.1, 0.7]} radius={0.06} smoothness={2} position={[0, 1.05, 0]} material={m.dark} />
      {[0.5, -0.2].map((y, i) => (
        <group key={i} position={[i === 0 ? -0.45 : 0.45, 1.45, 0.4]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} material={m.metal}>
            <cylinderGeometry args={[0.48, 0.48, 0.04, 40]} />
          </mesh>
          <mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]} material={m.bakelite}>
            <cylinderGeometry args={[0.3 + y * 0.1, 0.3 + y * 0.1, 0.03, 32]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.55, 0.36]} material={m.metal}>
        <boxGeometry args={[1.5, 0.4, 0.02]} />
      </mesh>
    </group>
  );
}

function Microphone({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <mesh position={[0, 0.02, 0]} material={m.dark}>
        <cylinderGeometry args={[0.4, 0.45, 0.04, 32]} />
      </mesh>
      <mesh position={[0, 1.4, 0]} material={m.metal}>
        <cylinderGeometry args={[0.025, 0.025, 2.8, 10]} />
      </mesh>
      <group position={[0, 2.9, 0]} rotation={[0.25, 0, 0]}>
        <mesh material={m.metal}>
          <capsuleGeometry args={[0.13, 0.28, 6, 20]} />
        </mesh>
        <mesh position={[0, 0.1, 0]} material={m.dark}>
          <cylinderGeometry args={[0.135, 0.135, 0.1, 20]} />
        </mesh>
      </group>
    </group>
  );
}

function Singles({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} position={[Math.sin(i * 1.7) * 0.05, 0.02 + i * 0.03, Math.cos(i * 2.3) * 0.05]} rotation={[0, i * 0.4, 0]} material={i % 3 === 0 ? m.cream : m.paper}>
          <boxGeometry args={[0.72, 0.022, 0.72]} />
        </mesh>
      ))}
      <mesh position={[0.1, 0.24, 0]} material={m.dark}>
        <cylinderGeometry args={[0.35, 0.35, 0.01, 40]} />
      </mesh>
    </group>
  );
}

function Poster({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <mesh position={[0, 1.75, 0]} material={m.paper}>
        <boxGeometry args={[1.5, 2.2, 0.01]} />
      </mesh>
      <mesh position={[0, 2.3, 0.01]} material={m.red}>
        <planeGeometry args={[1.25, 0.6]} />
      </mesh>
      {Array.from({ length: 4 }, (_, i) => (
        <mesh key={i} position={[0, 1.7 - i * 0.2, 0.01]} material={m.ink}>
          <planeGeometry args={[1.1 - i * 0.18, 0.08]} />
        </mesh>
      ))}
      {/* easel */}
      <mesh position={[0, 0.95, -0.25]} rotation={[0.2, 0, 0]} material={m.wood}>
        <boxGeometry args={[0.05, 1.9, 0.05]} />
      </mesh>
    </group>
  );
}

function Headphones({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]} rotation={[0, 0, 0]}>
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x, 0.14, 0]} rotation={[0, 0, Math.PI / 2]} material={m.dark}>
          <cylinderGeometry args={[0.22, 0.22, 0.12, 24]} />
        </mesh>
      ))}
      <mesh position={[0, 0.14, 0]} rotation={[0, 0, 0]} material={m.metal}>
        <torusGeometry args={[0.32, 0.025, 8, 32, Math.PI]} />
      </mesh>
    </group>
  );
}

/** Long-necked saz: pear-shaped body, fretted neck, pegbox. */
function Baglama({ m }: { m: Mats }) {
  const body = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      pts.push(new THREE.Vector2(Math.sin(Math.PI * Math.pow(t, 0.8)) * 0.42 + 0.02, t * 1.1));
    }
    const g = new THREE.LatheGeometry(pts, 28);
    g.scale(1, 1, 0.55);
    return g;
  }, []);
  useEffect(() => () => body.dispose(), [body]);
  return (
    // resting upright against an unseen wall, tilted back
    <group position={[0, FLOOR, 0]} rotation={[-0.18, 0, 0.08]}>
      <mesh geometry={body} material={m.wood} position={[0, 0.02, 0]} />
      <mesh position={[0, 1.12, 0.12]} material={m.cream}>
        <boxGeometry args={[0.5, 0.02, 0.02]} />
      </mesh>
      <mesh position={[0, 2.05, 0]} material={m.bakelite}>
        <boxGeometry args={[0.13, 1.9, 0.08]} />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={i} position={[0, 1.2 + i * 0.17, 0.045]} material={m.metal}>
          <boxGeometry args={[0.14, 0.006, 0.01]} />
        </mesh>
      ))}
      <mesh position={[0, 3.15, -0.04]} rotation={[0.3, 0, 0]} material={m.wood}>
        <boxGeometry args={[0.14, 0.4, 0.1]} />
      </mesh>
    </group>
  );
}

/** Theatre follow-spot on a stand, aimed at the stage. */
function Spotlight({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      {[0, 2.1, 4.2].map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.3, 0.55, Math.sin(a) * 0.3]} rotation={[Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35]} material={m.dark}>
          <cylinderGeometry args={[0.02, 0.02, 1.15, 8]} />
        </mesh>
      ))}
      <mesh position={[0, 1.4, 0]} material={m.dark}>
        <cylinderGeometry args={[0.03, 0.03, 0.9, 8]} />
      </mesh>
      <group position={[0, 1.95, 0]} rotation={[0.5, 0, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={m.dark}>
          <cylinderGeometry args={[0.28, 0.34, 0.9, 24]} />
        </mesh>
        <mesh position={[0, 0, 0.46]} rotation={[Math.PI / 2, 0, 0]} material={m.lamp}>
          <cylinderGeometry args={[0.26, 0.26, 0.02, 24]} />
        </mesh>
      </group>
    </group>
  );
}

/** Film poster on an easel: an illustrated field and a title band, no real artwork. */
function FilmPoster({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <mesh position={[0, 1.9, 0]} material={m.paper}>
        <boxGeometry args={[1.5, 2.3, 0.01]} />
      </mesh>
      <mesh position={[0, 2.15, 0.008]} material={m.cinema}>
        <planeGeometry args={[1.34, 1.5]} />
      </mesh>
      <mesh position={[0, 1.18, 0.008]} material={m.red}>
        <planeGeometry args={[1.34, 0.32]} />
      </mesh>
      {Array.from({ length: 3 }, (_, i) => (
        <mesh key={i} position={[0, 0.94 - i * 0.1, 0.008]} material={m.ink}>
          <planeGeometry args={[1.1 - i * 0.2, 0.05]} />
        </mesh>
      ))}
      <mesh position={[0, 1.0, -0.25]} rotation={[0.2, 0, 0]} material={m.wood}>
        <boxGeometry args={[0.05, 2.0, 0.05]} />
      </mesh>
    </group>
  );
}

/** Tango sheet music on a music stand. */
function SheetMusic({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <mesh position={[0, 0.02, 0]} material={m.metal}>
        <cylinderGeometry args={[0.28, 0.3, 0.03, 20]} />
      </mesh>
      <mesh position={[0, 0.9, 0]} material={m.metal}>
        <cylinderGeometry args={[0.02, 0.02, 1.8, 8]} />
      </mesh>
      <group position={[0, 1.95, 0.05]} rotation={[-0.35, 0, 0]}>
        <mesh material={m.dark}>
          <boxGeometry args={[1.2, 0.8, 0.02]} />
        </mesh>
        <mesh position={[0, 0.05, 0.02]} material={m.paper}>
          <planeGeometry args={[1.0, 0.8]} />
        </mesh>
        {Array.from({ length: 5 }, (_, i) => (
          <mesh key={i} position={[0, 0.34 - i * 0.14, 0.022]} material={m.ink}>
            <planeGeometry args={[0.9, 0.012]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Early-1930s cabinet radio: arched top, cloth grille, round dial. */
function Radio1930({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <RoundedBox args={[1.5, 1.35, 0.85]} radius={0.06} smoothness={2} position={[0, 0.68, 0]} material={m.wood} />
      <mesh position={[0, 1.35, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.9]} material={m.wood}>
        <cylinderGeometry args={[0.75, 0.75, 0.85, 32, 1, false, 0, Math.PI]} />
      </mesh>
      <mesh position={[0, 1.05, 0.43]} material={m.fabric}>
        <planeGeometry args={[1.0, 0.8]} />
      </mesh>
      <mesh position={[0, 0.38, 0.44]} rotation={[Math.PI / 2, 0, 0]} material={m.dial}>
        <cylinderGeometry args={[0.13, 0.13, 0.02, 24]} />
      </mesh>
      {[-0.42, 0.42].map((x) => (
        <mesh key={x} position={[x, 0.3, 0.45]} rotation={[Math.PI / 2, 0, 0]} material={m.bakelite}>
          <cylinderGeometry args={[0.07, 0.07, 0.06, 16]} />
        </mesh>
      ))}
    </group>
  );
}

/** Candlestick telephone: base, upright, mouthpiece, earpiece on its hook. */
function Telephone1930({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <mesh position={[0, 0.05, 0]} material={m.dark}>
        <cylinderGeometry args={[0.28, 0.32, 0.1, 24]} />
      </mesh>
      <mesh position={[0, 0.65, 0]} material={m.dark}>
        <cylinderGeometry args={[0.05, 0.06, 1.1, 12]} />
      </mesh>
      <mesh position={[0, 1.22, 0.1]} rotation={[0.9, 0, 0]} material={m.dark}>
        <cylinderGeometry args={[0.11, 0.07, 0.16, 16]} />
      </mesh>
      <mesh position={[0.18, 0.95, 0]} rotation={[0, 0, 0.2]} material={m.dark}>
        <cylinderGeometry args={[0.06, 0.08, 0.38, 12]} />
      </mesh>
      <mesh position={[0.1, 1.05, 0]} rotation={[0, 0, Math.PI / 2]} material={m.metal}>
        <cylinderGeometry args={[0.012, 0.012, 0.16, 6]} />
      </mesh>
    </group>
  );
}

/** A 1930s recording microphone: a round head in a sprung ring on a floor stand. */
function Microphone1930({ m }: { m: Mats }) {
  return (
    <group position={[0, FLOOR, 0]}>
      <mesh position={[0, 0.02, 0]} material={m.metal}>
        <cylinderGeometry args={[0.35, 0.4, 0.04, 24]} />
      </mesh>
      <mesh position={[0, 1.3, 0]} material={m.metal}>
        <cylinderGeometry args={[0.022, 0.022, 2.6, 10]} />
      </mesh>
      <group position={[0, 2.75, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={m.metal}>
          <torusGeometry args={[0.3, 0.015, 8, 40]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={m.metal}>
          <cylinderGeometry args={[0.17, 0.17, 0.1, 28]} />
        </mesh>
        <mesh position={[0, 0, 0.055]} rotation={[Math.PI / 2, 0, 0]} material={m.fabric}>
          <cylinderGeometry args={[0.14, 0.14, 0.01, 28]} />
        </mesh>
        {[0, 1.57, 3.14, 4.71].map((a) => (
          <mesh key={a} position={[Math.cos(a) * 0.235, Math.sin(a) * 0.235, 0]} rotation={[0, 0, a]} material={m.metal}>
            <boxGeometry args={[0.13, 0.01, 0.01]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const PROPS: Record<EraObjectKind, (p: { m: Mats }) => React.JSX.Element> = {
  baglama: Baglama,
  spotlight: Spotlight,
  filmposter: FilmPoster,
  sheetmusic: SheetMusic,
  radio1930: Radio1930,
  telephone1930: Telephone1930,
  microphone1930: Microphone1930,
  radio: Radio,
  crt: Crt,
  cassette: Cassette,
  telephone: Telephone,
  newspaper: Newspaper,
  reel: Reel,
  microphone: Microphone,
  singles: Singles,
  poster: Poster,
  headphones: Headphones,
};

/** Real-world scale of each stand-in relative to the turntable (1 unit ~ 10cm). */
export const PROP_SCALE: Record<EraObjectKind, number> = {
  radio: 1.8,
  crt: 2.5,
  cassette: 2.0,
  telephone: 2.2,
  newspaper: 2.3,
  reel: 2.0,
  microphone: 1.6,
  singles: 2.4,
  poster: 2.4,
  headphones: 1.5,
  baglama: 1.25,
  spotlight: 1.9,
  filmposter: 2.4,
  sheetmusic: 1.5,
  radio1930: 1.45,
  telephone1930: 1.5,
  microphone1930: 1.25,
};

export function EraProp({ kind }: { kind: EraObjectKind }) {
  const m = useMats();
  useEffect(() => () => Object.values(m).forEach((x) => x.dispose()), [m]);
  const C = PROPS[kind];
  // props are modelled standing on y = FLOOR; scale about the floor contact
  const s = PROP_SCALE[kind];
  return (
    <group position={[0, FLOOR * (1 - s), 0]} scale={s}>
      <C m={m} />
    </group>
  );
}
