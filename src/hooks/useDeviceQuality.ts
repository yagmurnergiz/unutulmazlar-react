
import { useEffect } from "react";
import { useExperience, type Quality } from "@/store/experienceStore";

/**
 * Picks a quality tier from what the device can tell us: viewport, pixel
 * ratio, cores, memory, pointer type, GPU renderer string and motion
 * preference. Conservative on phones, generous on desktops.
 */
function detectGpu(): string {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") ?? c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return "";
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const s = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return s;
  } catch {
    return "";
  }
}

export function computeQuality(): { quality: Quality; reducedMotion: boolean; isTouch: boolean } {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const w = Math.min(window.innerWidth, window.screen?.width ?? window.innerWidth);
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const gpu = detectGpu().toLowerCase();
  const weakGpu = /mali|adreno \(tm\) [3-5]|powervr|swiftshader|llvmpipe|software/.test(gpu);
  const midGpu = /intel|adreno|apple gpu/.test(gpu);

  let quality: Quality = "high";
  if (weakGpu || cores <= 4 || mem <= 3 || (isTouch && w < 768)) quality = "low";
  else if (midGpu || isTouch || w < 1100 || window.devicePixelRatio > 2.5) quality = "medium";

  const override = new URLSearchParams(window.location.search).get("quality");
  if (override === "high" || override === "medium" || override === "low") quality = override;
  return { quality, reducedMotion, isTouch };
}

export function useDeviceQuality() {
  useEffect(() => {
    const apply = () => useExperience.getState().setDevice(computeQuality());
    apply();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
}
