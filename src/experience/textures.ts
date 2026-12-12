import * as THREE from "three";
import type { RecordEntry } from "@/data/types";
import { drawLabel, drawPortraitPlaceholder, drawSleeveBack, drawSleeveFor } from "./art";

/**
 * Procedural surface maps for the disc. Generated once per session and shared
 * by every record (only the label differs between records).
 *
 * The disc uses planar UVs, so in tangent space the groove direction at a
 * texel is simply perpendicular to its radius. That lets us encode:
 *  - a normal map with groove bands, track gaps, lead-in and lead-out
 *  - a roughness map (grooved areas scatter more than the smooth gaps)
 *  - an anisotropy map whose direction follows the grooves, which is what
 *    produces the radial highlight streak real records have.
 * Fine groove detail below texel size is added analytically in the shader.
 */

export const LABEL_RATIO = 0.345; // LP: label radius / disc radius (4" label on 12")

export interface GrooveMaps {
  normal: THREE.DataTexture;
  roughness: THREE.DataTexture;
  anisotropy: THREE.DataTexture;
}

function hash1(n: number) {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

export function createGrooveMaps(size: number, labelRatio = LABEL_RATIO, opts: { tracks?: number; coarse?: boolean } = {}, seed = 7): GrooveMaps {
  const n = new Uint8Array(size * size * 4);
  const r = new Uint8Array(size * size * 4);
  const a = new Uint8Array(size * size * 4);

  // track gaps (fraction of radius) - five tracks per side
  const tracks = opts.tracks ?? 6;
  const span = 0.965 - (labelRatio + 0.035);
  const gaps = Array.from({ length: Math.max(0, tracks - 1) }, (_, i) => labelRatio + 0.035 + (span * (i + 1)) / tracks + (hash1(seed + i) - 0.5) * 0.03);
  const inner = labelRatio + 0.035; // end of lead-out
  // keep at least ~6 texels per groove band so small maps never alias into moire
  // shellac grooves are cut wider: fewer, deeper bands
  const bandFreq = Math.min(opts.coarse ? 55 : 95, size / 2 / 6);
  const depth = opts.coarse ? 0.34 : 0.22;
  const outer = 0.965; // start of lead-in

  const height = (rad: number) => {
    if (rad < labelRatio || rad > 1) return 0;
    if (rad > outer) return ((rad - outer) / (1 - outer)) * 0.6; // raised rim
    if (rad < inner) return Math.sin(rad * 900) * 0.05; // lead-out: a few wide grooves
    for (const g of gaps) {
      const d = Math.abs(rad - g);
      if (d < 0.0045) return -0.15 + d * 10; // smooth, slightly sunken gap
    }
    const band = Math.floor(rad * 420);
    const wobble = hash1(band + seed) * 0.5 + 0.5;
    return Math.sin(rad * Math.PI * 2 * bandFreq) * depth * wobble + (hash1(band * 3.1) - 0.5) * 0.18;
  };
  const isGap = (rad: number) => gaps.some((g) => Math.abs(rad - g) < 0.0045);

  const e = 1 / size;
  for (let j = 0; j < size; j++) {
    const y = ((j + 0.5) / size) * 2 - 1;
    for (let i = 0; i < size; i++) {
      const x = ((i + 0.5) / size) * 2 - 1;
      const rad = Math.sqrt(x * x + y * y);
      const idx = (j * size + i) * 4;
      const ux = rad > 0 ? x / rad : 1;
      const uy = rad > 0 ? y / rad : 0;

      const dh = (height(rad + e) - height(rad - e)) / (2 * e);
      const strength = 0.0025;
      let nx = -dh * ux * strength;
      let ny = -dh * uy * strength;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len;
      ny /= len;
      nz /= len;
      n[idx] = (nx * 0.5 + 0.5) * 255;
      n[idx + 1] = (ny * 0.5 + 0.5) * 255;
      n[idx + 2] = (nz * 0.5 + 0.5) * 255;
      n[idx + 3] = 255;

      let rough = 0.38;
      let anis = 1;
      if (rad > outer) {
        rough = 0.24;
        anis = 0.25;
      } else if (rad < inner) {
        rough = 0.3;
        anis = 0.6;
      } else if (isGap(rad)) {
        rough = 0.2;
        anis = 0.3;
      } else {
        rough += (hash1(Math.floor(rad * 300) + 11) - 0.5) * 0.08;
      }
      const rv = Math.max(0, Math.min(1, rough)) * 255;
      r[idx] = rv;
      r[idx + 1] = rv;
      r[idx + 2] = rv;
      r[idx + 3] = 255;

      // tangent (groove) direction, perpendicular to the radius
      a[idx] = (-uy * 0.5 + 0.5) * 255;
      a[idx + 1] = (ux * 0.5 + 0.5) * 255;
      a[idx + 2] = anis * 255;
      a[idx + 3] = 255;
    }
  }

  // imperfections: dust specks and a few hairline scratches
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let k = 0; k < size * 0.8; k++) {
    const ang = rand() * Math.PI * 2;
    const rad = labelRatio + 0.04 + rand() * 0.58;
    const px = Math.floor(((Math.cos(ang) * rad + 1) / 2) * size);
    const py = Math.floor(((Math.sin(ang) * rad + 1) / 2) * size);
    const idx = (py * size + px) * 4;
    if (idx >= 0 && idx < r.length) {
      r[idx] = r[idx + 1] = r[idx + 2] = 235;
    }
  }
  for (let k = 0; k < 9; k++) {
    let ang = rand() * Math.PI * 2;
    const rad0 = labelRatio + 0.08 + rand() * 0.5;
    const len = 0.05 + rand() * 0.25;
    const drift = (rand() - 0.5) * 0.4;
    const steps = Math.floor(len * size);
    for (let t = 0; t < steps; t++) {
      const f = t / steps;
      ang += 1 / size / rad0;
      const rad = rad0 + drift * f * 0.1;
      const px = Math.floor(((Math.cos(ang + f * drift) * rad + 1) / 2) * size);
      const py = Math.floor(((Math.sin(ang + f * drift) * rad + 1) / 2) * size);
      const idx = (py * size + px) * 4;
      if (idx >= 0 && idx < r.length) {
        r[idx] = r[idx + 1] = r[idx + 2] = 150;
        a[idx + 2] = 40;
      }
    }
  }

  const make = (data: Uint8Array, srgb = false) => {
    const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  };
  return { normal: make(n), roughness: make(r), anisotropy: make(a) };
}

function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void, anisotropy = 8) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas unavailable");
  draw(ctx);
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = anisotropy;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.needsUpdate = true;
  return t;
}

/** A small least-recently-used cache that disposes what it evicts. */
function lru<T>(max: number, dispose: (v: T) => void) {
  const m = new Map<string, T>();
  return (key: string, make: () => T): T => {
    const hit = m.get(key);
    if (hit) {
      m.delete(key);
      m.set(key, hit);
      return hit;
    }
    const v = make();
    m.set(key, v);
    while (m.size > max) {
      const oldest = m.keys().next().value as string;
      dispose(m.get(oldest) as T);
      m.delete(oldest);
    }
    return v;
  };
}

/**
 * Textures are created lazily and only for records near the centre of the
 * rail; the caches are bounded so browsing the whole archive never grows
 * GPU memory without limit.
 */
const labelCache = lru<{ A: THREE.Texture; B: THREE.Texture }>(10, (v) => {
  v.A.dispose();
  v.B.dispose();
});
export function getLabels(record: RecordEntry, size = 1024) {
  return labelCache(`${record.slug}@${size}`, () => ({
    A: canvasTexture(size, size, (c) => drawLabel(c, record, "A", size)),
    B: canvasTexture(size / 2, size / 2, (c) => drawLabel(c, record, "B", size / 2)),
  }));
}

const sleeveCache = lru<{ front: THREE.Texture; back: THREE.Texture }>(8, (v) => {
  v.front.dispose();
  v.back.dispose();
});
export function getSleeves(record: RecordEntry, size = 1024) {
  return sleeveCache(`${record.slug}@${size}`, () => {
    const front = canvasTexture(size, size, (c) => {
      drawSleeveFor(c, record, size);
      // a licensed cover replaces the archive sleeve once it arrives; on failure the sleeve stays
      if (record.visuals.cover) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          c.drawImage(img, 0, 0, size, size);
          front.needsUpdate = true;
        };
        img.src = record.visuals.cover;
      }
    });
    const back = canvasTexture(size / 2, size / 2, (c) => drawSleeveBack(c, record, size / 2));
    return { front, back };
  });
}

/** Shelf sleeves at KEEP DIGGING use a smaller copy of the same artwork. */
export function getSleeveTexture(record: RecordEntry, size = 512): THREE.Texture {
  return getSleeves(record, size).front;
}

const portraitCache = lru<THREE.Texture>(3, (t) => t.dispose());
export function getPortrait(record: RecordEntry, size = 1024) {
  return portraitCache(`${record.slug}@${size}`, () =>
    canvasTexture(size * 0.75, size, (c) => drawPortraitPlaceholder(c, record, size * 0.75, size)),
  );
}

const grooveCache = lru<GrooveMaps>(6, (g) => {
  g.normal.dispose();
  g.roughness.dispose();
  g.anisotropy.dispose();
});
/** Groove maps depend only on the format, so all records of a format share them. */
export function getGrooveMaps(size: number, labelRatio: number, tracks: number, coarse: boolean) {
  return grooveCache(`${size}-${labelRatio}-${tracks}-${coarse}`, () => createGrooveMaps(size, labelRatio, { tracks, coarse }));
}
/** Soft baked contact shadow, cheaper than real-time shadows and softer. */
export function createShadowTexture(size = 256) {
  return canvasTexture(size, size, (ctx) => {
    const g = ctx.createRadialGradient(size / 2, size / 2, size * 0.05, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(0,0,0,0.85)");
    g.addColorStop(0.55, "rgba(0,0,0,0.45)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }, 1);
}

/** Floor falloff so the ground dissolves into darkness instead of ending. */
export function createFloorAlpha(size = 256) {
  const t = canvasTexture(size, size, (ctx) => {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "#fff");
    g.addColorStop(0.35, "#bbb");
    g.addColorStop(1, "#000");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }, 1);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}
