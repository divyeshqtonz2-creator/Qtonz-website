import { SiteShell } from "@/components/layout/SiteShell";

// Public pages are rendered at build time: their content comes from typed files in
// src/lib/content, and the placeholder-preview flag is read when the site is built.
// (D-053 — replaces per-request rendering until the database integration stage.)
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
