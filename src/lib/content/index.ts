import type { MediaItem } from "@/components/media/types";
import { CONTACT_CHANNELS, FOCUS, LOCATIONS, MILESTONES, PARTNERS, SOCIAL_LINKS } from "@/lib/content/company";
import { CULTURE_PHOTOS } from "@/lib/content/culture";
import { LEADERS } from "@/lib/content/leaders";
import { OFFICE } from "@/lib/content/office";
import { PRODUCTS } from "@/lib/content/products";
import {
  BLOG_CATEGORIES,
  sampleAbout,
  sampleArticles,
  sampleContactChannels,
  sampleEvents,
  sampleLeaders,
  sampleLegal,
  sampleLocations,
  sampleMilestones,
  samplePartners,
  sampleProducts,
  sampleSocials,
} from "@/lib/content/placeholders";
import type {
  AboutContent,
  Article,
  CultureEvent,
  Fact,
  InfrastructureArea,
  Leader,
  LegalDocument,
  Milestone,
  OfficeLocation,
  Partner,
  Product,
  SocialLink,
} from "@/lib/content/types";
import { placeholderPreviewEnabled } from "@/lib/env";
import { BRAND } from "@/lib/seo/site";

/**
 * Public content repository. Every page reads through these functions.
 *
 * Today the real content is what Qtonz has supplied: brand constants, office
 * photographs, culture photographs, leadership names, titles and portraits, the product
 * list, the company timeline, the official partner and the two branches. Everything else is sample data that is returned ONLY when placeholder
 * preview is on (default: development on, production off). With preview off, lists are
 * empty and detail lookups return null (→ 404), so sample records cannot be published.
 *
 * The database integration stage replaces the bodies of these functions with
 * published-only queries; signatures and page components stay the same.
 */
export const previewEnabled = () => placeholderPreviewEnabled();
const sample = <T>(make: () => T[]): T[] => (previewEnabled() ? make() : []);
const bySlug = <T extends { slug: string }>(items: T[], slug: string) => items.find((x) => x.slug === slug) ?? null;

/** Real Qtonz products (mobile applications and games). */
export const getProducts = async (): Promise<Product[]> => (PRODUCTS.length ? PRODUCTS : sample(sampleProducts));
export const getProduct = async (slug: string) => bySlug(await getProducts(), slug);

/** Real official partners. */
export const getPartners = async (): Promise<Partner[]> => (PARTNERS.length ? PARTNERS : sample(samplePartners));

/** Real culture photographs, shown as one gallery with no event names or dates. */
export const getCulturePhotos = async (): Promise<MediaItem[]> => CULTURE_PHOTOS;

/** Dated events. None are published; sample events appear only when no real photographs exist. */
export const getCultureEvents = async (): Promise<CultureEvent[]> =>
  CULTURE_PHOTOS.length ? [] : sample(sampleEvents);
export const getCultureEvent = async (slug: string) => bySlug(await getCultureEvents(), slug);

/** Real leadership records (supplied names, titles and portraits). */
export const getLeaders = async (): Promise<Leader[]> => (LEADERS.length ? LEADERS : sample(sampleLeaders));
export const getLeader = async (slug: string) => bySlug(await getLeaders(), slug);

export const getArticles = async (): Promise<Article[]> => sample(sampleArticles);
export const getArticle = async (slug: string) => bySlug(await getArticles(), slug);

export const ARTICLES_PER_PAGE = 6;
export interface ArticleQuery {
  category?: string;
  q?: string;
  page?: number;
}
export interface ArticleResult {
  items: Article[];
  total: number;
  page: number;
  pages: number;
  categories: string[];
}
/** Category filter + text search + pagination for the insights listing. */
export async function queryArticles({ category, q, page = 1 }: ArticleQuery): Promise<ArticleResult> {
  const all = await getArticles();
  const categories = BLOG_CATEGORIES.filter((c) => all.some((a) => a.category === c));
  const needle = q?.trim().toLowerCase().slice(0, 80);
  const filtered = all.filter(
    (a) =>
      (!category || a.category === category) &&
      (!needle || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(needle)),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / ARTICLES_PER_PAGE));
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pages);
  return {
    items: filtered.slice((current - 1) * ARTICLES_PER_PAGE, current * ARTICLES_PER_PAGE),
    total: filtered.length,
    page: current,
    pages,
    categories: [...categories],
  };
}

/** Real milestones and branches, as supplied by Qtonz. */
export const getMilestones = async (): Promise<Milestone[]> =>
  MILESTONES.length ? MILESTONES : sample(sampleMilestones);
export const getLocations = async (): Promise<OfficeLocation[]> =>
  LOCATIONS.length ? LOCATIONS : sample(sampleLocations);
export const getSocialLinks = async (): Promise<SocialLink[]> =>
  SOCIAL_LINKS.length ? SOCIAL_LINKS : sample(sampleSocials);

/**
 * Infrastructure areas, built from the office photographs Qtonz supplied. Server and
 * network, development environment and technical operations were removed at Qtonz's
 * request (2026-12-12). No technical details are published.
 */
export async function getInfrastructure(): Promise<InfrastructureArea[]> {
  return [
    {
      slug: "workstations",
      name: "Workstations",
      summary: "Open work floors with daylight on every side.",
      media: [OFFICE.workAisle, OFFICE.workFloorPlanters, OFFICE.workRowWindows, OFFICE.workDesks, OFFICE.cabinDesks],
    },
    {
      slug: "office",
      name: "Office infrastructure",
      summary: "Reception, cafeteria, lounge, terrace, gym and recreation spaces.",
      media: [
        OFFICE.receptionSign,
        OFFICE.reception,
        OFFICE.cafeteria,
        OFFICE.cafeteriaCounter,
        OFFICE.terrace,
        OFFICE.loungeSwings,
        OFFICE.loungeBooth,
        OFFICE.gym,
        OFFICE.recreation,
        OFFICE.cabinLounge,
      ],
    },
    {
      slug: "collaboration",
      name: "Meeting and collaboration spaces",
      summary: "Meeting rooms, lounges and quiet corners.",
      media: [
        OFFICE.meetingTable,
        OFFICE.meetingLounge,
        OFFICE.meetingInformal,
        OFFICE.readingCorner,
        OFFICE.highSeating,
        OFFICE.windowTable,
      ],
    },
  ];
}

export async function getAbout(): Promise<AboutContent> {
  const preview = previewEnabled();
  const s = preview ? sampleAbout() : { story: [], achievements: [], facts: [] };
  return {
    story: [
      "Qtonz started in 2012, when Piyush Kasundra set it up as a one-person IT company.",
      FOCUS,
      "Our headquarters, Qtonz Infosoft Pvt. Ltd., is in Rajkot, India, and our second branch, Qtonz Technology Global, is in Hanoi, Vietnam.",
    ],
    storyIsPlaceholder: false,
    philosophy: [
      { title: BRAND.tagline, text: "The line we work by." },
      ...(preview
        ? [
            {
              title: "Vision",
              text: "Placeholder. The approved vision statement is supplied by Qtonz.",
              isPlaceholder: true,
            },
            {
              title: "Philosophy",
              text: "Placeholder. The approved philosophy text is supplied by Qtonz.",
              isPlaceholder: true,
            },
          ]
        : []),
    ],
    achievements: s.achievements,
    facts: [{ label: "Legal name", value: BRAND.legalName }, { label: "Tagline", value: BRAND.tagline }, ...s.facts],
  };
}

export const getContactChannels = async (): Promise<Fact[]> =>
  CONTACT_CHANNELS.length ? CONTACT_CHANNELS : sample(sampleContactChannels);

export async function getLegal(kind: "privacy" | "terms"): Promise<LegalDocument | null> {
  if (!previewEnabled()) return null;
  return sampleLegal(kind, kind === "privacy" ? "Privacy Policy" : "Terms and Conditions");
}
