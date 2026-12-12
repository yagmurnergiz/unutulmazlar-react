import { useRef } from "react";
import { getRecord } from "@/data";
import { useExperience } from "@/store/experienceStore";
import { FORMAT, type DeviceKind } from "../media";
import { runtime } from "../runtime";

/**
 * The playback machine is part of the time machine. Only the machine that
 * plays the active record's format is present; when the rail crosses from
 * LPs to a 78 the turntable sinks into the dark and the gramophone rises.
 * Returns a per-frame updater giving presence 0..1 for this machine.
 */
export function useDevicePresence(kind: DeviceKind) {
  const presence = useRef(0);
  const activeSlug = useExperience((s) => s.activeSlug);
  const record = activeSlug ? getRecord(activeSlug) : undefined;
  const mine = record ? FORMAT[record.media.format].device === kind : kind === "turntable";
  return {
    mine,
    update(dt: number) {
      const target = mine ? runtime.seq.device : 0;
      // rising is slow and deliberate, sinking a little quicker
      const rate = target > presence.current ? 1.1 : 1.6;
      presence.current += (target - presence.current) * Math.min(1, dt * rate);
      return presence.current;
    },
  };
}

/** Swing angle (about Y) that puts a stylus over radius `r` of the platter. */
export function armAngleFor(pivotX: number, pivotZ: number, length: number, r: number) {
  let lo = -1.2;
  let hi = 0;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    const x = pivotX + length * Math.sin(mid);
    const z = pivotZ + length * Math.cos(mid);
    if (Math.hypot(x, z) > r) hi = mid;
    else lo = mid;
  }
  return (lo + hi) / 2;
}
