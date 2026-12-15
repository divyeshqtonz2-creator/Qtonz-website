import { BackToTop } from "@/components/layout/BackToTop";
import { Container } from "@/components/layout/Container";
import { Marquee } from "@/components/motion/Marquee";
import { RouteLink } from "@/components/navigation/RouteLink";
import { Logo } from "@/components/shared/Logo";
import { Badge } from "@/components/ui/Badge";
import { Diamond } from "@/components/ui/icons";
import { PRIMARY_NAV } from "@/config/navigation";
import { CONTACT } from "@/lib/content/company";
import { getHomeContent } from "@/lib/content/home";
import { BRAND } from "@/lib/seo/site";

const LEGAL = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms and Conditions", href: "/legal/terms" },
];
const linkClass = "text-fog transition-colors hover:text-volt";

/**
 * Site footer: kinetic tagline band, navigation, social links, legal links and verified
 * company information only. Destinations that are not built yet use the in-build
 * behaviour; social links render only when verified links exist (or as labelled
 * placeholders in preview).
 */
export async function SiteFooter() {
  const { socials, preview } = await getHomeContent();
  return (
    <footer className="theme-dark relative overflow-hidden border-t border-line bg-void">
      <Marquee duration={40} className="border-b border-line py-6">
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex items-center gap-10 pr-10">
            <span className="font-display-wide text-display-md font-semibold uppercase">{BRAND.tagline}</span>
            <Diamond className="size-6 text-volt" />
          </span>
        ))}
      </Marquee>

      <Container className="grid gap-14 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Logo variant="lockup" className="h-24 text-bone" label={BRAND.shortName} />
          <p className="mt-8 max-w-xs text-mist">
            Building products, creating possibilities and shaping digital experiences.
          </p>
          <address data-footer-contact className="mt-8 flex max-w-xs flex-col gap-3 text-sm text-mist not-italic">
            <span>
              {CONTACT.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
            <a href={`mailto:${CONTACT.email}`} className={linkClass}>
              {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className={linkClass}>
              {CONTACT.phone}
            </a>
          </address>
        </div>

        <nav aria-label="Footer" className="md:col-span-4">
          <p className="mb-5 text-label-mono text-[0.6rem] text-mist">Explore</p>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <RouteLink href={item.href} label={`The ${item.label} page`} className={linkClass}>
                  {item.label}
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="mb-5 text-label-mono text-[0.6rem] text-mist">Connect</p>
          {socials.length ? (
            <ul className="flex flex-col gap-3">
              {socials.map((s) => (
                <li key={s.label} className="flex items-center gap-3">
                  {s.href && !s.isPlaceholder ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <>
                      <span className="text-mist">{s.label}</span>
                      <Badge tone="placeholder">Pending</Badge>
                    </>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-mist">Official social channels will be listed here.</p>
          )}
          <div className="mt-8">
            <RouteLink href="/contact" label="The contact page" className={linkClass}>
              Contact Qtonz →
            </RouteLink>
          </div>
        </div>
      </Container>

      <Container className="flex flex-col gap-6 border-t border-line py-6 text-sm text-mist md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} {BRAND.legalName}
        </span>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {LEGAL.map((l) => (
            <li key={l.href}>
              <RouteLink href={l.href} label={l.label} className="transition-colors hover:text-volt">
                {l.label}
              </RouteLink>
            </li>
          ))}
          {preview ? (
            <li>
              <RouteLink href="/design-system" label="Design system" className="transition-colors hover:text-volt">
                Design system
              </RouteLink>
            </li>
          ) : null}
        </ul>
        <BackToTop />
      </Container>
    </footer>
  );
}
