import type { MediaItem } from "@/components/media/types";

/**
 * Typed content models for the public site. They mirror the Prisma models closely so
 * the database integration stage can swap the placeholder source for real queries
 * without touching page components. `isPlaceholder` marks sample records that exist
 * only for design review and are never shown when placeholder preview is off.
 */
export type ProductStatus = "LIVE" | "BETA" | "IN_DEVELOPMENT" | "SUNSET";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string[];
  category: string;
  platforms: string[];
  status: ProductStatus;
  accent: string;
  logo?: MediaItem;
  /** Wide cover visual. Real products currently have an icon only. */
  cover?: MediaItem;
  screenshots: MediaItem[];
  features: Array<{ title: string; text: string }>;
  /** Product demonstration video (or its poster while pending). */
  demo?: MediaItem;
  officialUrl?: string;
  isPlaceholder?: boolean;
}

export interface Partner {
  slug: string;
  name: string;
  category: string;
  description: string;
  logo?: MediaItem;
  url?: string;
  isPlaceholder?: boolean;
}

export interface InfrastructureArea {
  slug: string;
  name: string;
  summary: string;
  media: MediaItem[];
  /** True while approved details/photos for the area have not been supplied. */
  pending?: boolean;
}

export interface CultureEvent {
  slug: string;
  title: string;
  category: string;
  year: string;
  dateLabel: string;
  dateISO?: string;
  summary: string;
  cover: MediaItem;
  gallery: MediaItem[];
  videos: MediaItem[];
  isPlaceholder?: boolean;
}

export interface Leader {
  slug: string;
  name: string;
  role: string;
  group: "board" | "senior";
  portrait: MediaItem;
  /** Square head-and-shoulders crop for the round portrait cards. */
  headshot?: MediaItem;
  bio: string[];
  focus: string[];
  /** Optional approved video introduction. */
  video?: MediaItem;
  /** Optional approved 3D portrait asset (glTF/GLB path) — rendered when supplied. */
  model3d?: string;
  isPlaceholder?: boolean;
}

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "media"; media: MediaItem };

export interface Article {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  dateLabel: string;
  dateISO?: string;
  author?: string;
  readingMinutes?: number;
  cover: MediaItem;
  body: ArticleBlock[];
  isPlaceholder?: boolean;
}

export interface Milestone {
  period: string;
  title: string;
  text: string;
  isPlaceholder?: boolean;
}
export interface OfficeLocation {
  name: string;
  detail: string;
  /** Registered name of the office, shown beside its pin on the globe. */
  company?: string;
  /** Where the pin drops on the globe (degrees). Country-level when the city is not confirmed. */
  coordinates?: { lat: number; lon: number };
  isPlaceholder?: boolean;
}
export interface SocialLink {
  label: string;
  href?: string;
  isPlaceholder?: boolean;
}
export interface Fact {
  label: string;
  value: string;
  /** Makes the value a link (mailto:, tel:, or a web address). */
  href?: string;
  isPlaceholder?: boolean;
}

export interface AboutContent {
  story: string[];
  storyIsPlaceholder: boolean;
  philosophy: Array<{ title: string; text: string; isPlaceholder?: boolean }>;
  achievements: Array<{ title: string; detail: string; isPlaceholder?: boolean }>;
  facts: Fact[];
}

export interface LegalDocument {
  title: string;
  updatedLabel: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  isPlaceholder?: boolean;
}
