import type { MediaItem } from "@/components/media/types";
import manifest from "@/lib/content/photo-manifest.json";

/**
 * Culture photographs supplied by Qtonz (web-sized copies in public/images/culture,
 * see scripts/optimize-photos.mjs).
 *
 * At Qtonz's request (2026-12-12) the photographs are shown as one gallery with no
 * event names and no dates. Nobody is named and no captions are written. The groups
 * in the manifest only keep photographs of the same occasion next to each other.
 */
const files = Object.values(manifest.culture).flat();

export const CULTURE_PHOTOS: MediaItem[] = files.map((p, i) => ({
  type: "image",
  src: p.src,
  width: p.width,
  height: p.height,
  alt: `Life at Qtonz, photograph ${i + 1} of ${files.length}`,
}));
