import type { ShotKey, Vec3 } from "./director";

/**
 * Camera states. Chapters compose their tracks from these so the camera
 * language stays consistent: eye-level for the rail, closing in to enter,
 * grazing for the story, frontal for the portrait, wide for the era.
 */
export const CAMERA = {
  INTRO: { camPos: [0, 2.0, 17] as Vec3, camTarget: [0, 1.85, 0.6] as Vec3, fov: 26 },
  SELECTOR: { camPos: [0, 2.2, 10.4] as Vec3, camTarget: [0, 1.85, 0.4] as Vec3, fov: 32 },
  APPROACH: { camPos: [0, 1.98, 6.0] as Vec3, camTarget: [0, 1.9, 0.6] as Vec3, fov: 32 },
  SLEEVE: { camPos: [-0.8, 2.15, 8.8] as Vec3, camTarget: [-0.6, 1.9, 0.4] as Vec3, fov: 32 },
  SETTLE: { camPos: [2.0, 3.9, 7.2] as Vec3, camTarget: [0.1, 0.45, 0] as Vec3, fov: 33 },
  RECORD: { camPos: [3.1, 3.3, 4.7] as Vec3, camTarget: [0.25, 0.1, 0.05] as Vec3, fov: 34 },
  RECORD_ORBIT: { camPos: [-2.4, 2.5, 4.5] as Vec3, camTarget: [0, 0.1, 0] as Vec3, fov: 34 },
  STORY: { camPos: [-4.4, 0.62, 2.7] as Vec3, camTarget: [0.4, 0.2, 0] as Vec3, fov: 30 },
  STORY_EDGE: { camPos: [-5.1, 0.4, -0.4] as Vec3, camTarget: [0.4, 0.2, 0] as Vec3, fov: 30 },
  ARTIST: { camPos: [0, 1.05, 7.0] as Vec3, camTarget: [0, 1.95, -1.2] as Vec3, fov: 36 },
  ARTIST_DRIFT: { camPos: [0.5, 1.25, 6.3] as Vec3, camTarget: [0, 2.0, -1.2] as Vec3, fov: 36 },
  IMPACT: { camPos: [-1.1, 2.5, 6.4] as Vec3, camTarget: [-2.1, 0.5, 0] as Vec3, fov: 34 },
  IMPACT_DRIFT: { camPos: [-0.4, 2.0, 5.7] as Vec3, camTarget: [-2.2, 0.35, 0] as Vec3, fov: 34 },
  ERA: { camPos: [0.6, 6.2, 13.6] as Vec3, camTarget: [0, 0.6, -0.6] as Vec3, fov: 36 },
  ERA_FULL: { camPos: [-1.2, 4.4, 12.4] as Vec3, camTarget: [0.2, 0.9, -0.8] as Vec3, fov: 38 },
  DISCOVERY: { camPos: [0, 2.3, 11.4] as Vec3, camTarget: [0, 1.95, -0.2] as Vec3, fov: 34 },
  DISCOVERY_CLOSE: { camPos: [0, 2.2, 10.6] as Vec3, camTarget: [0, 1.95, -0.2] as Vec3, fov: 34 },
};

/**
 * Entering a memory. The fractions match the physical choreography in
 * ./choreography: neighbours retreat, the record approaches, meets its sleeve,
 * turns flat and is set down, then the camera settles over the needle.
 */
export const selectorTrack: ShotKey[] = [
  { chapter: "selector", at: 0, params: { ...CAMERA.SELECTOR, heroTilt: 0.28, floor: 0, accent: 0.35, light: 1 } },
  { chapter: "selector", at: 0.3, params: { ...CAMERA.APPROACH, heroTilt: 0.06, accent: 0.5 } },
  { chapter: "selector", at: 0.47, params: { ...CAMERA.SLEEVE, floor: 0.2 } },
  { chapter: "selector", at: 0.68, params: { ...CAMERA.SETTLE, floor: 0.8 } },
  { chapter: "selector", at: 1, params: { ...CAMERA.RECORD, floor: 1, accent: 0.6 } },
];

export const recordTrack: ShotKey[] = [
  { chapter: "record", at: 0, params: { ...CAMERA.RECORD, floor: 1, accent: 0.6 } },
  { chapter: "record", at: 1, params: { ...CAMERA.RECORD_ORBIT } },
];

export const storyTrack: ShotKey[] = [
  { chapter: "story", at: 0.08, params: { ...CAMERA.STORY, accent: 0.55, light: 0.9 } },
  { chapter: "story", at: 1, params: { ...CAMERA.STORY_EDGE, light: 0.8 } },
];

export const artistTrack: ShotKey[] = [
  { chapter: "artist", at: 0.02, params: { ...CAMERA.STORY_EDGE, portrait: 0, light: 0.75 } },
  { chapter: "artist", at: 0.14, params: { ...CAMERA.ARTIST, portrait: 1, light: 0.9, accent: 0.7 } },
  { chapter: "artist", at: 0.93, params: { ...CAMERA.ARTIST_DRIFT, portrait: 1 } },
];

export const impactTrack: ShotKey[] = [
  { chapter: "impact", at: 0.04, params: { ...CAMERA.IMPACT, portrait: 0, light: 1, accent: 0.5 } },
  { chapter: "impact", at: 1, params: { ...CAMERA.IMPACT_DRIFT } },
];

export const eraTrack: ShotKey[] = [
  { chapter: "era", at: 0.02, params: { ...CAMERA.ERA, era: 0, light: 0.85 } },
  { chapter: "era", at: 0.85, params: { ...CAMERA.ERA_FULL, era: 1, light: 1, accent: 0.55 } },
];

export const discoveryTrack: ShotKey[] = [
  { chapter: "discovery", at: 0, params: { ...CAMERA.ERA_FULL, era: 1, discovery: 0, light: 0.9 } },
  { chapter: "discovery", at: 0.35, params: { ...CAMERA.DISCOVERY, era: 0, discovery: 1, light: 0.72, floor: 0.6, accent: 0.25 } },
  { chapter: "discovery", at: 1, params: { ...CAMERA.DISCOVERY_CLOSE, discovery: 1, light: 0.72 } },
];

export const FULL_TRACK: ShotKey[] = [
  ...selectorTrack,
  ...recordTrack,
  ...storyTrack,
  ...artistTrack,
  ...impactTrack,
  ...eraTrack,
  ...discoveryTrack,
];
