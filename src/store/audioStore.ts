import { create } from "zustand";

export type AudioStatus = "idle" | "loading" | "ready" | "playing" | "paused" | "error";

interface AudioState {
  status: AudioStatus;
  muted: boolean;
  volume: number;
  duration: number;
  /** seconds, updated at a low rate for the UI */
  position: number;
  title: string;
  artist: string;
  isPlaceholder: boolean;
  unlocked: boolean;
  set: (p: Partial<Omit<AudioState, "set">>) => void;
}

export function readPref<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : (JSON.parse(v) as T);
  } catch {
    return fallback;
  }
}

export function writePref(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: preference simply isn't remembered */
  }
}

export const useAudio = create<AudioState>((set) => ({
  status: "idle",
  // preferences are hydrated after mount (see AppShell) to keep SSR markup stable
  muted: false,
  volume: 0.8,
  duration: 0,
  position: 0,
  title: "",
  artist: "",
  isPlaceholder: true,
  unlocked: false,
  set: (p) => set(p),
}));
