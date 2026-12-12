import type { MediaItem } from "@/components/media/types";
import type { ProductPreviewData } from "@/components/products/ProductPreview";
import {
  getArticles,
  getCultureEvents,
  getLeaders,
  getLocations,
  getMilestones,
  getPartners,
  getProducts,
  getSocialLinks,
  previewEnabled,
} from "@/lib/content";
import { OFFICE } from "@/lib/content/office";
import { CULTURE_CATEGORIES } from "@/lib/content/placeholders";
import type { Milestone, OfficeLocation, Product, SocialLink } from "@/lib/content/types";

/**
 * Homepage content: compact previews derived from the shared content repository
 * (lib/content), so homepage teasers always link to records that exist on the inner
 * pages. Sample records appear only in placeholder preview (see lib/content).
 */
export { CULTURE_CATEGORIES };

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
export type MilestonePreview = Milestone;
export type LocationPreview = OfficeLocation;
export type SocialLinkPreview = SocialLink;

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

export const toProductPreview = (p: Product): ProductPreviewData => ({
  name: p.name,
  tagline: p.tagline,
  category: p.category,
  platforms: p.platforms,
  status: p.status,
  accent: p.accent,
  media: p.cover,
  href: `/products/${p.slug}`,
  isPlaceholder: p.isPlaceholder,
});

export async function getHomeContent(): Promise<HomeContent> {
  const [products, partners, events, leaders, articles, milestones, locations, socials] = await Promise.all([
    getProducts(),
    getPartners(),
    getCultureEvents(),
    getLeaders(),
    getArticles(),
    getMilestones(),
    getLocations(),
    getSocialLinks(),
  ]);
  const homeEvents = events.slice(0, 9);
  return {
    preview: previewEnabled(),
    products: products.slice(0, 4).map(toProductPreview),
    partners: partners.map((p) => ({ name: p.name, logo: p.logo, isPlaceholder: p.isPlaceholder })),
    // real office photographs supplied by Qtonz
    infrastructure: [OFFICE.workAisle, OFFICE.loungeBooth, OFFICE.cafeteriaCounter],
    culture: {
      categories: [...CULTURE_CATEGORIES],
      years: [...new Set(homeEvents.map((e) => e.year))],
      events: homeEvents.map((e) => ({ title: e.title, category: e.category, year: e.year, media: e.cover })),
    },
    leaders: leaders
      .filter((l, i) => i < 2 || (l.group === "senior" && i < 5))
      .slice(0, 4)
      .map((l) => ({
        name: l.name,
        role: l.role,
        href: `/leadership/${l.slug}`,
        portrait: l.portrait,
        isPlaceholder: l.isPlaceholder,
      })),
    articles: articles.slice(0, 4).map((a) => ({
      title: a.title,
      category: a.category,
      dateLabel: a.dateLabel,
      href: `/insights/${a.slug}`,
      media: a.cover,
      isPlaceholder: a.isPlaceholder,
    })),
    milestones,
    locations,
    socials,
  };
}
