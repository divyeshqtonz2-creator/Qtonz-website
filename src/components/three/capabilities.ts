/**
 * Decide how much 3D a device should get.
 *  - "full": WebGL2 + capable device → interactive scene starts automatically.
 *  - "lite": phones/tablets, low memory, few cores or Save-Data → static poster with an
 *            opt-in button (reduced DPR when enabled).
 *  - "none": no WebGL or reduced motion → static poster only.
 */
export type RenderTier = "full" | "lite" | "none";

export function detectWebGL2(): boolean {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2");
    const ok = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return ok;
  } catch {
    return false;
  }
}

let cachedTier: RenderTier | undefined;

/** Cached: probing creates a WebGL context, so it runs once per page load. */
export function detectRenderTier(): RenderTier {
  if (typeof window === "undefined") return "none";
  cachedTier ??= computeTier();
  return cachedTier;
}

function computeTier(): RenderTier {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "none";
  if (!detectWebGL2()) return "none";
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const small = window.innerWidth < 768;
  const lowMemory = (nav.deviceMemory ?? 8) < 4;
  const fewCores = (nav.hardwareConcurrency ?? 8) < 4;
  if (nav.connection?.saveData || lowMemory || fewCores || (coarse && small)) return "lite";
  return "full";
}
