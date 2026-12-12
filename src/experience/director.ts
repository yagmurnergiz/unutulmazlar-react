import { runtime } from "./runtime";

/**
 * Scene director.
 *
 * Every chapter owns a small keyframe track (see ./shots). Keys are pinned to
 * a fraction of their chapter's section, so the choreography follows the DOM
 * layout whatever the viewport height. Sampling is pure: the same scroll
 * position always yields the same scene, so reverse scrolling, resize and
 * record changes never drift. The render loop damps towards the sample.
 */

export type Vec3 = [number, number, number];

export interface SceneParams {
  camPos: Vec3;
  camTarget: Vec3;
  fov: number;
  /** presentation tilt of the floating record (radians from frontal) */
  heroTilt: number;
  portrait: number;
  era: number;
  discovery: number;
  floor: number;
  light: number;
  accent: number;
}

export interface ShotKey {
  chapter: string;
  /** 0..1 position within the chapter section */
  at: number;
  params: Partial<SceneParams>;
}

export const DEFAULT_PARAMS: SceneParams = {
  camPos: [0, 2.1, 10],
  camTarget: [0, 1.9, 0.6],
  fov: 32,
  heroTilt: 0.3,
  portrait: 0,
  era: 0,
  discovery: 0,
  floor: 0,
  light: 1,
  accent: 0.35,
};

interface ResolvedKey {
  y: number;
  params: SceneParams;
}

let resolved: ResolvedKey[] = [];
let keysRef: ShotKey[] = [];

/** Absolute scroll position of a fraction of a chapter section. */
export function chapterY(chapter: string, at: number) {
  const s = runtime.sections[chapter];
  if (!s) return 0;
  return s.top + at * Math.max(1, s.height - runtime.viewportH);
}

/** Recompute absolute scroll positions. Call after measureSections(). */
export function resolveTrack(keys: ShotKey[]) {
  keysRef = keys;
  let carry = DEFAULT_PARAMS;
  const out: ResolvedKey[] = [];
  for (const k of keys) {
    if (!runtime.sections[k.chapter]) continue;
    const params = { ...carry, ...k.params };
    carry = params;
    out.push({ y: chapterY(k.chapter, k.at), params });
  }
  out.sort((a, b) => a.y - b.y);
  resolved = out;
}

export function reresolve() {
  resolveTrack(keysRef);
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function createParams(): SceneParams {
  return { ...DEFAULT_PARAMS, camPos: [...DEFAULT_PARAMS.camPos], camTarget: [...DEFAULT_PARAMS.camTarget] };
}

export function sample(scrollY: number, out: SceneParams): SceneParams {
  if (resolved.length === 0) return out;
  let i = 0;
  while (i < resolved.length - 1 && resolved[i + 1].y <= scrollY) i++;
  const a = resolved[i].params;
  const b = resolved[Math.min(i + 1, resolved.length - 1)].params;
  const span = resolved[Math.min(i + 1, resolved.length - 1)].y - resolved[i].y;
  const t = scrollY <= resolved[i].y ? 0 : span <= 0 ? 1 : easeInOut(Math.min(1, (scrollY - resolved[i].y) / span));
  for (let k = 0; k < 3; k++) {
    out.camPos[k] = lerp(a.camPos[k], b.camPos[k], t);
    out.camTarget[k] = lerp(a.camTarget[k], b.camTarget[k], t);
  }
  out.fov = lerp(a.fov, b.fov, t);
  out.heroTilt = lerp(a.heroTilt, b.heroTilt, t);
  out.portrait = lerp(a.portrait, b.portrait, t);
  out.era = lerp(a.era, b.era, t);
  out.discovery = lerp(a.discovery, b.discovery, t);
  out.floor = lerp(a.floor, b.floor, t);
  out.light = lerp(a.light, b.light, t);
  out.accent = lerp(a.accent, b.accent, t);
  return out;
}
