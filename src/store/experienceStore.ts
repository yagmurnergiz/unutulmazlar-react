import { create } from "zustand";

/**
 * The whole experience reduces to two inputs:
 *   LEFT / RIGHT chooses a memory   → `activeSlug` (the record at the centre of the rail)
 *   SCROLL DOWN enters that memory  → `chapter`, and the continuous entry progress in runtime
 *
 * `phase` only covers the gate: loading → intro → entering → ready.
 * Everything physical (sleeve, needle, device) is derived from scroll and is
 * therefore reversible by construction.
 */
export type Phase = "loading" | "intro" | "entering" | "ready";

export type Chapter = "selector" | "record" | "story" | "artist" | "impact" | "era" | "discovery";

export const CHAPTERS: { id: Chapter; label: string; index: string }[] = [
  { id: "record", label: "The record", index: "01" },
  { id: "story", label: "The story", index: "02" },
  { id: "artist", label: "The artist", index: "03" },
  { id: "impact", label: "The impact", index: "04" },
  { id: "era", label: "The era", index: "05" },
];

export type Quality = "high" | "medium" | "low";
export type WebGLState = "unknown" | "ok" | "failed";
export type CursorLabel = "" | "View" | "Play" | "Discover" | "Drag" | "Pause" | "Enter";

interface ExperienceState {
  phase: Phase;
  chapter: Chapter;
  loadProgress: number;
  /** the record at the centre of the rail; it owns every chapter below */
  activeSlug: string | null;
  /** integer rail index of the active record */
  activeIndex: number;
  hasEntered: boolean;
  quality: Quality;
  reducedMotion: boolean;
  isTouch: boolean;
  webgl: WebGLState;
  stageActive: boolean;
  cursorLabel: CursorLabel;
  hoveredRelated: string | null;
  /** the record in front on the KEEP DIGGING shelf */
  digIndex: number;
  searchOpen: boolean;
  menuOpen: boolean;

  setPhase: (p: Phase) => void;
  setChapter: (c: Chapter) => void;
  setLoadProgress: (n: number) => void;
  setActive: (slug: string, index: number) => void;
  markEntered: () => void;
  setDevice: (d: { quality: Quality; reducedMotion: boolean; isTouch: boolean }) => void;
  setWebGL: (s: WebGLState) => void;
  setStageActive: (b: boolean) => void;
  setCursorLabel: (l: CursorLabel) => void;
  setHoveredRelated: (s: string | null) => void;
  setDigIndex: (i: number) => void;
  setSearchOpen: (b: boolean) => void;
  setMenuOpen: (b: boolean) => void;
}

const ORDER: Phase[] = ["loading", "intro", "entering", "ready"];

export const useExperience = create<ExperienceState>((set, get) => ({
  phase: "loading",
  chapter: "selector",
  loadProgress: 0,
  activeSlug: null,
  activeIndex: 0,
  hasEntered: false,
  quality: "high",
  reducedMotion: false,
  isTouch: false,
  webgl: "unknown",
  stageActive: false,
  cursorLabel: "",
  hoveredRelated: null,
  digIndex: 0,
  searchOpen: false,
  menuOpen: false,

  // the gate only moves forward
  setPhase: (p) => {
    if (ORDER.indexOf(p) > ORDER.indexOf(get().phase)) set({ phase: p });
  },
  setChapter: (chapter) => get().chapter !== chapter && set({ chapter }),
  setLoadProgress: (loadProgress) => set({ loadProgress }),
  setActive: (activeSlug, activeIndex) => {
    if (get().activeSlug !== activeSlug) set({ activeSlug, activeIndex, hoveredRelated: null });
  },
  markEntered: () => set({ hasEntered: true }),
  setDevice: (d) => set(d),
  setWebGL: (webgl) => set({ webgl }),
  setStageActive: (stageActive) => set({ stageActive }),
  setCursorLabel: (cursorLabel) => get().cursorLabel !== cursorLabel && set({ cursorLabel }),
  setHoveredRelated: (hoveredRelated) => set({ hoveredRelated }),
  setDigIndex: (digIndex) => get().digIndex !== digIndex && set({ digIndex }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
}));
