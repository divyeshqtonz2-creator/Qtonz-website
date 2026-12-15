import manifest from "@/lib/content/photo-manifest.json";
import type { Leader } from "@/lib/content/types";

/**
 * Real leadership records. Names, titles and portraits are exactly as supplied by
 * Qtonz (the portrait file names carry the name and title). Nothing else is known
 * yet, so biographies and focus areas are left empty rather than invented; the
 * profile page shows a "being prepared" note until approved text exists.
 */
const SOURCES: Array<{ slug: keyof typeof manifest.leadership; name: string; role: string }> = [
  { slug: "piyush-kasundra", name: "Piyush Kasundra", role: "Founder & CEO" },
  { slug: "jignesh-boricha", name: "Jignesh Boricha", role: "COO" },
  { slug: "rajesh-sanandiya", name: "Rajesh Sanandiya", role: "CTO" },
  { slug: "chirag-akabari", name: "Chirag Akabari", role: "Chief Product Officer" },
];

export const LEADERS: Leader[] = SOURCES.map((s) => ({
  slug: s.slug,
  name: s.name,
  role: s.role,
  group: "senior",
  portrait: { type: "image", ...manifest.leadership[s.slug], alt: `Portrait of ${s.name}, ${s.role}` },
  headshot: {
    type: "image",
    src: `/images/leadership/${s.slug}-round.jpg`,
    width: 640,
    height: 640,
    alt: `Portrait of ${s.name}, ${s.role}`,
  },
  bio: [],
  focus: [],
}));
