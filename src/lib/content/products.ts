import data from "@/lib/content/products-data.json";
import type { Product } from "@/lib/content/types";

/**
 * Real Qtonz products. The list comes from "Product urls.txt", supplied by Qtonz, in
 * two sections: mobile applications and games. Name, one-line description and icon are
 * read from each product's public store listing by scripts/fetch-products.mjs.
 * Ratings, install counts and publisher account names are not shown.
 */
export const PRODUCT_SECTIONS = ["Mobile Applications", "Games"] as const;
export type ProductSection = (typeof PRODUCT_SECTIONS)[number];

const ACCENT: Record<ProductSection, string> = {
  "Mobile Applications": "var(--color-pulse)",
  Games: "var(--color-volt)",
};

export const PRODUCTS: Product[] = PRODUCT_SECTIONS.flatMap((section) =>
  data.products
    .filter((p) => p.section === section)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      tagline: p.summary,
      description: [],
      category: section,
      platforms: ["Android"],
      status: "LIVE" as const,
      accent: ACCENT[section],
      logo: { type: "image" as const, src: p.icon, width: 512, height: 512, alt: `${p.name} icon` },
      screenshots: [],
      features: [],
      officialUrl: p.url,
    })),
);
