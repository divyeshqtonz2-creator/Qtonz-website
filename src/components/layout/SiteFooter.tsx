import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Marquee } from "@/components/motion/Marquee";
import { Logo } from "@/components/shared/Logo";
import { Diamond } from "@/components/ui/icons";
import { PRIMARY_NAV } from "@/config/navigation";
import { BRAND } from "@/lib/seo/site";

/**
 * Foundation footer: kinetic tagline band + navigation (only routes that exist are
 * links). Verified contact details, social links and legal pages join in later stages.
 */
export function SiteFooter() {
  return (
    <footer className="theme-dark relative overflow-hidden border-t border-line">
      <Marquee duration={40} className="border-b border-line py-6">
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex items-center gap-10 pr-10">
            <span className="font-display-wide text-display-md font-semibold uppercase">{BRAND.tagline}</span>
            <Diamond className="size-6 text-volt" />
          </span>
        ))}
      </Marquee>
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo variant="lockup" className="h-24 text-bone" label={BRAND.shortName} />
        </div>
        <nav aria-label="Footer" className="md:col-span-7">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                {item.available ? (
                  <Link href={item.href} className="text-fog transition-colors hover:text-volt">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-mist/60">
                    {item.label} <span className="sr-only">(in build)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 text-sm text-mist md:flex-row md:justify-between">
        <span>
          © {new Date().getFullYear()} {BRAND.legalName}
        </span>
        <span className="text-label-mono">{BRAND.tagline}</span>
      </Container>
    </footer>
  );
}
