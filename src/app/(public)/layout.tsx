import { SiteShell } from "@/components/layout/SiteShell";

// Public pages render per request (D-006): published content and the placeholder-preview
// flag are read at request time, never baked into the build.
export const dynamic = "force-dynamic";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
