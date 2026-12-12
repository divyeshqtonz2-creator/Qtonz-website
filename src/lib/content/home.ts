import type { MediaItem } from "@/components/media/types";
import type { ProductPreviewData } from "@/components/products/ProductPreview";
import { placeholderPreviewEnabled } from "@/lib/env";

/**
 * Homepage content source.
 *
 * Until the Control Center is wired (content stage), no verified Qtonz records exist, so:
 *  - preview ON  → clearly labelled placeholder records (flagged `isPlaceholder`),
 *                  used only to review the design. On by default in development.
 *  - preview OFF → every list is empty and each section shows its empty state.
 *                  This is the production default: placeholders are never published.
 *
 * In the content stage each list below is replaced by a published-only database query;
 * the section components do not change.
 */
export interface PartnerSlot {
  name: string;
  logo?: MediaItem;
  href?: string;
  isPlaceholder?: boolean;
}
export interface CultureEventPreview {
  title: string;
  category: string;
  year: string;
  media: MediaItem;
}
export interface LeaderPreview {
  name: string;
  role: string;
  href: string;
  portrait: MediaItem;
  isPlaceholder?: boolean;
}
export interface ArticlePreview {
  title: string;
  category: string;
  dateLabel: string;
  href: string;
  media: MediaItem;
  isPlaceholder?: boolean;
}
export interface MilestonePreview {
  period: string;
  title: string;
  text: string;
  isPlaceholder?: boolean;
}
export interface LocationPreview {
  name: string;
  detail: string;
  isPlaceholder?: boolean;
}
export interface SocialLinkPreview {
  label: string;
  href?: string;
  isPlaceholder?: boolean;
}

export interface HomeContent {
  preview: boolean;
  products: ProductPreviewData[];
  partners: PartnerSlot[];
  infrastructure: MediaItem[];
  culture: { categories: string[]; years: string[]; events: CultureEventPreview[] };
  leaders: LeaderPreview[];
  articles: ArticlePreview[];
  milestones: MilestonePreview[];
  locations: LocationPreview[];
  socials: SocialLinkPreview[];
}

/** Display names for the CultureCategory enum (taxonomy from the brief, not content). */
export const CULTURE_CATEGORIES = [
  "Festivals & Celebrations",
  "Sports & Competitions",
  "Company Events",
  "Team Activities",
  "Office Life",
  "Birthdays & Anniversaries",
  "Product Lab & Learning",
  "Special Experiences",
] as const;

const ph = (seed: number, alt: string, caption?: string): MediaItem => ({ type: "placeholder", seed, alt, caption });
const pad = (n: number) => String(n).padStart(2, "0");
const letters = ["A", "B", "C", "D"] as const;

const EMPTY: Omit<HomeContent, "preview"> = {
  products: [],
  partners: [],
  infrastructure: [],
  culture: { categories: [...CULTURE_CATEGORIES], years: [], events: [] },
  leaders: [],
  articles: [],
  milestones: [],
  locations: [],
  socials: [],
};

function placeholders(): Omit<HomeContent, "preview"> {
  const statuses = ["LIVE", "BETA", "IN_DEVELOPMENT", "LIVE"] as const;
  const accents = ["#c8f43a", "#2f6bff", "#ffb547", "#8fb0ff"];
  const years = ["Year 01", "Year 02", "Year 03"];
  const cats = CULTURE_CATEGORIES;
  return {
    products: letters.map((l, i) => ({
      name: `Sample Product ${l}`,
      tagline: "Placeholder record. The real product name and description come from the Control Center.",
      category: "Category",
      platforms: ["Platform"],
      status: statuses[i]!,
      accent: accents[i],
      media: ph(11 + i, `Sample Product ${l} preview`),
      href: `/products/sample-product-${l.toLowerCase()}`,
      isPlaceholder: true,
    })),
    partners: Array.from({ length: 8 }, (_, i) => ({ name: `Partner slot ${pad(i + 1)}`, isPlaceholder: true })),
    infrastructure: [1, 2, 3].map((n) => ph(30 + n, `Infrastructure preview ${pad(n)}`)),
    culture: {
      categories: [...cats],
      years,
      events: Array.from({ length: 9 }, (_, i) => {
        const category = cats[i % 5]!;
        const year = years[i % years.length]!;
        const title = `Sample moment ${pad(i + 1)}`;
        return { title, category, year, media: ph(50 + i, title, `${title} · ${category} · ${year}`) };
      }),
    },
    leaders: Array.from({ length: 4 }, (_, i) => ({
      name: "Name pending",
      role: i < 2 ? "Board member · pending approval" : "Senior leadership · pending approval",
      href: "/leadership",
      portrait: ph(70 + i, `Portrait placeholder ${pad(i + 1)}`),
      isPlaceholder: true,
    })),
    articles: ["Technology", "Product Innovation", "Engineering", "Company News"].map((category, i) => ({
      title: `Sample article title ${pad(i + 1)}`,
      category,
      dateLabel: "Date pending",
      href: `/insights/sample-article-${pad(i + 1)}`,
      media: ph(80 + i, `Sample article ${pad(i + 1)} cover`),
      isPlaceholder: true,
    })),
    milestones: Array.from({ length: 5 }, (_, i) => ({
      period: "Year pending",
      title: `Milestone ${pad(i + 1)}`,
      text: "Placeholder. Verified milestones are added by Qtonz before publishing.",
      isPlaceholder: true,
    })),
    locations: [1, 2].map((n) => ({
      name: `Location ${pad(n)}`,
      detail: "Pending verification",
      isPlaceholder: true,
    })),
    socials: [1, 2, 3].map((n) => ({ label: `Social link ${pad(n)}`, isPlaceholder: true })),
  };
}

export async function getHomeContent(preview: boolean = placeholderPreviewEnabled()): Promise<HomeContent> {
  return { preview, ...(preview ? placeholders() : EMPTY) };
}
