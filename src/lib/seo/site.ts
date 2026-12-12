import { publicEnv } from "@/lib/env";

/** Verified, brief-supplied brand constants only. Everything else comes from the CMS. */
export const BRAND = {
  shortName: "Qtonz",
  legalName: "Qtonz Infosoft Pvt. Ltd.",
  tagline: "Trust is Everything.",
} as const;

export function absoluteUrl(path = "/"): string {
  return new URL(path, publicEnv.siteUrl).toString();
}
