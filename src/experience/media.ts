import type { MediaFormat } from "@/data/types";
import { RPM } from "./runtime";

export type DeviceKind = "turntable" | "gramophone";
export type DiscMaterial = "vinyl" | "shellac";

/**
 * Physical specification of each format, in scene units (1 unit ~ 10 cm).
 * Every disc is drawn at the size of a 12" LP, on the rail and on the machine,
 * so the archive reads as one set of equal objects. Material, speed, label
 * and the machine that plays it still follow the format.
 */
export interface FormatSpec {
  radius: number;
  thickness: number;
  labelRatio: number;
  material: DiscMaterial;
  display: number;
  rpm: number;
  sleeve: number;
  sleeveKind: "jacket" | "paper";
  device: DeviceKind;
}

const LP: FormatSpec = {
  radius: 1.5,
  thickness: 0.022,
  labelRatio: 0.345,
  material: "vinyl",
  display: 1,
  rpm: RPM.r33,
  sleeve: 3.14,
  sleeveKind: "jacket",
  device: "turntable",
};

export const FORMAT: Record<MediaFormat, FormatSpec> = {
  lp: LP,
  // 45 single: paper sleeve, 45 rpm, drawn at LP size
  single45: { ...LP, thickness: 0.016, rpm: RPM.r45, sleeveKind: "paper" },
  // 78: heavier, thicker shellac, played on a gramophone, drawn at LP size
  shellac78: { ...LP, thickness: 0.034, labelRatio: 0.37, material: "shellac", rpm: RPM.r78, sleeveKind: "paper", device: "gramophone" },
  // formats without their own model yet fall back to the LP object and are labelled in the DOM
  cassette: LP,
  cd: LP,
};

/** Top of the platter on both machines; the disc rests half its thickness above. */
export const PLATTER_TOP = 0.132;
