import type { MetadataRoute } from "next";
import { getArticles, getCultureEvents, getLeaders, getProducts } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo/site";

// Built with the site (content is file-based until the database integration stage).
export const dynamic = "force-static";

const STATIC_ROUTES: Array<{ path: string; priority: number }> = [
  { path: "/", priority: 1 },
  { path: "/products", priority: 0.9 },
  { path: "/partners", priority: 0.7 },
  { path: "/infrastructure", priority: 0.7 },
  { path: "/culture", priority: 0.7 },
  { path: "/leadership", priority: 0.7 },
  { path: "/insights", priority: 0.8 },
  { path: "/about", priority: 0.8 },
  { path: "/contact", priority: 0.8 },
];

/**
 * Sitemap: the public pages plus every PUBLISHED record. Sample / placeholder records
 * are excluded (they are also `noindex`), as are the legal pages until approved text
 * exists and the internal design-system page.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, events, leaders, articles] = await Promise.all([
    getProducts(),
    getCultureEvents(),
    getLeaders(),
    getArticles(),
  ]);
  const real = <T extends { slug: string; isPlaceholder?: boolean }>(items: T[], base: string) =>
    items.filter((x) => !x.isPlaceholder).map((x) => ({ url: absoluteUrl(`${base}/${x.slug}`), priority: 0.6 }));

  return [
    ...STATIC_ROUTES.map((r) => ({ url: absoluteUrl(r.path), priority: r.priority })),
    ...real(products, "/products"),
    ...real(events, "/culture"),
    ...real(leaders, "/leadership"),
    ...real(articles, "/insights"),
  ];
}
