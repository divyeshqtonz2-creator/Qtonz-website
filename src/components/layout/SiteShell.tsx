import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SkipLink } from "@/components/layout/SkipLink";
import { Logo } from "@/components/shared/Logo";
import { BRAND } from "@/lib/seo/site";

/**
 * Basic responsive public shell. The full-screen navigation, footer navigation and
 * motion layer replace these minimal pieces in the design-foundation stage.
 */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <Container as="header" className="flex h-20 items-center justify-between md:h-24">
        <Link href="/" aria-label={`${BRAND.shortName} home`} className="text-bone">
          <Logo variant="wordmark" className="h-6 md:h-7" label="" />
        </Link>
        <span className="font-mono text-[10px] tracking-[0.3em] text-mist uppercase">{BRAND.tagline}</span>
      </Container>
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Container
        as="footer"
        className="flex flex-col gap-2 border-t border-graphite py-8 text-sm text-mist md:flex-row md:justify-between"
      >
        <span>
          © {new Date().getFullYear()} {BRAND.legalName}
        </span>
        <span className="font-mono text-xs tracking-[0.25em] uppercase">{BRAND.tagline}</span>
      </Container>
    </>
  );
}
