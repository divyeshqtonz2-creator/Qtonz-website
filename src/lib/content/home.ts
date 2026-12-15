import type { MediaItem } from "@/components/media/types";
import type { ProductPreviewData } from "@/components/products/ProductPreview";
import { FOCUS } from "@/lib/content/company";
import { PRODUCT_SECTIONS } from "@/lib/content/products";
import {
  getArticles,
  getCultureEvents,
  getCulturePhotos,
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
/** One of the areas Qtonz works in, with a selection of its products. */
export interface ProductSectionPreview {
  name: string;
  count: number;
  items: Array<{ name: string; href: string; icon?: string }>;
}
export interface LeaderPreview {
  name: string;
  role: string;
  href: string;
  portrait: MediaItem;
  /** Full-length portrait, for large presentations. */
  photo: MediaItem;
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
  /** Products grouped by area (mobile applications, games). */
  productSections: ProductSectionPreview[];
  productsIntro: string;
  /** Every product icon, for the scrolling icon rows. */
  productIcons: Array<{ name: string; icon: string }>;
  introStatement: string;
  partners: PartnerSlot[];
  infrastructure: MediaItem[];
  /** A selection of culture photographs; `total` is how many the culture page shows. */
  culture: { photos: MediaItem[]; total: number };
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
  media: p.cover ?? p.logo ?? { type: "placeholder", seed: 1, alt: `${p.name} visual` },
  href: `/products/${p.slug}`,
  isPlaceholder: p.isPlaceholder,
});

/** `count` items spread evenly across the list, so the selection shows variety. */
function pickSpread<T>(list: T[], count: number): T[] {
  if (list.length <= count) return list;
  return Array.from({ length: count }, (_, i) => list[Math.floor((i * list.length) / count)]!);
}

export async function getHomeContent(): Promise<HomeContent> {
  const [products, partners, events, photos, leaders, articles, milestones, locations, socials] = await Promise.all([
    getProducts(),
    getPartners(),
    getCultureEvents(),
    getCulturePhotos(),
    getLeaders(),
    getArticles(),
    getMilestones(),
    getLocations(),
    getSocialLinks(),
  ]);
  // real photographs when supplied, otherwise sample event covers (preview only)
  const culturePhotos = photos.length ? photos : events.map((e) => e.cover);
  return {
    preview: previewEnabled(),
    productSections: [...new Set([...PRODUCT_SECTIONS, ...products.map((p) => p.category)])]
      .map((name) => {
        const items = products.filter((p) => p.category === name);
        return {
          name,
          count: items.length,
          items: items.slice(0, 24).map((p) => ({
            name: p.name,
            href: `/products/${p.slug}`,
            icon: p.logo?.type === "image" ? p.logo.src : undefined,
          })),
        };
      })
      .filter((s) => s.count > 0),
    productsIntro: `Designed, built and owned by Qtonz. ${FOCUS}`,
    productIcons: products.flatMap((p) => (p.logo?.type === "image" ? [{ name: p.name, icon: p.logo.src }] : [])),
    introStatement: `Qtonz is a product-led technology company. ${FOCUS}`,
    partners: partners.map((p) => ({ name: p.name, logo: p.logo, isPlaceholder: p.isPlaceholder })),
    // real office photographs supplied by Qtonz
    infrastructure: [OFFICE.workAisle, OFFICE.loungeBooth, OFFICE.cafeteriaCounter],
    culture: { photos: pickSpread(culturePhotos, 6), total: culturePhotos.length },
    leaders: leaders
      .filter((l, i) => i < 2 || (l.group === "senior" && i < 5))
      .slice(0, 4)
      .map((l) => ({
        name: l.name,
        role: l.role,
        href: `/leadership/${l.slug}`,
        portrait: l.headshot ?? l.portrait,
        photo: l.portrait,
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
