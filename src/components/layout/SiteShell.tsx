import { PreviewNotice } from "@/components/layout/PreviewNotice";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SkipLink } from "@/components/layout/SkipLink";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SiteHeader } from "@/components/navigation/SiteHeader";

/** Public site chrome: skip link, smooth scroll, fixed header + full-screen menu, footer. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <SmoothScroll />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
      <PreviewNotice />
    </>
  );
}
