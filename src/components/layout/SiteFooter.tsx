import { BackToTop } from "@/components/layout/BackToTop";
import { Container } from "@/components/layout/Container";
import { FooterConnect } from "@/components/layout/FooterConnect";
import { Marquee } from "@/components/motion/Marquee";
import { RouteLink } from "@/components/navigation/RouteLink";
import { Logo } from "@/components/shared/Logo";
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
const headingClass = "mb-6 text-label-mono text-[0.6rem] text-mist";

/**
 * Site footer: kinetic tagline band, then four even columns (brand, pages, contact,
 * follow us) and a bottom row with the copyright, legal links and back to top.
 * Verified company information only.
 */
export async function SiteFooter() {
  const { socials } = await getHomeContent();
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

      <Container className="grid gap-x-10 gap-y-14 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-3">
          <Logo variant="lockup" className="h-20 text-bone" label={BRAND.shortName} />
          <p className="mt-7 max-w-[17rem] text-mist">
            Building products, creating possibilities and shaping digital experiences.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <p className={headingClass}>Explore</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <RouteLink href={item.href} label={`The ${item.label} page`} className={linkClass}>
                  {item.label}
                </RouteLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className={headingClass}>Contact</p>
          <address data-footer-contact className="flex flex-col gap-4 text-sm text-mist not-italic">
            <span className="leading-relaxed">
              {CONTACT.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
            <span className="flex flex-col gap-2">
              <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                {CONTACT.email}
              </a>
              <a href={CONTACT.phoneHref} className={linkClass}>
                {CONTACT.phone}
              </a>
            </span>
          </address>
        </div>

        <div className="lg:col-span-3">
          <p className={headingClass}>Follow us</p>
          <FooterConnect socials={socials} />
        </div>
      </Container>

      <Container className="grid gap-6 border-t border-line py-7 text-sm text-mist md:grid-cols-3 md:items-center">
        <span>
          © {new Date().getFullYear()} {BRAND.legalName}
        </span>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
          {LEGAL.map((l) => (
            <li key={l.href}>
              <RouteLink href={l.href} label={l.label} className="transition-colors hover:text-volt">
                {l.label}
              </RouteLink>
            </li>
          ))}
        </ul>
        <div className="md:justify-self-end">
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
