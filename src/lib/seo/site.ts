import { publicEnv } from "@/lib/env";

/** Verified, brief-supplied brand constants only. Everything else comes from the CMS. */
export const BRAND = {
  shortName: "Qtonz",
  legalName: "Qtonz Infosoft Pvt. Ltd.",
  tagline: "Trust is Everything.",
} as const;

export function absoluteUrl(path = "/"): string {
  // Keeps a sub-path in the site URL (GitHub Pages serves the site under /<repository>).
  const base = publicEnv.siteUrl.replace(/\/+$/, "");
  return path === "/" ? `${base}/` : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Consistent per-page metadata: title, description, canonical URL and Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Sample / placeholder records must never be indexed. */
  noindex?: boolean;
}) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${BRAND.shortName}`,
      description,
      url: path,
      siteName: BRAND.shortName,
      type: "website" as const,
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
