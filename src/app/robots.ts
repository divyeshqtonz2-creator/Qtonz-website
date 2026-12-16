import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/site";

export const dynamic = "force-static";

/** Keeps crawlers out of the Control Center, the API and the internal design-system page. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/design-system"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
