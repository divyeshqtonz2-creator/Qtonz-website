import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { ClosingCTA } from "@/components/page/ClosingCTA";
import { PageHero } from "@/components/page/PageHero";
import { PartnerTribute } from "@/components/sections/home/PartnerTribute";
import { PartnerConstellation } from "@/components/sections/home/Partners";
import { PartnerDirectory } from "@/components/sections/partners/PartnerDirectory";
import { EmptyState } from "@/components/ui/EmptyState";
import { getPartners } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  title: "Partners",
  description: "The official partner of Qtonz.",
  path: "/partners",
});

const PRINCIPLES = [
  { title: "Verified", text: "A partner is listed only after the relationship is verified." },
  { title: "Approved", text: "Logos appear only with the partner’s approval." },
  { title: "Official", text: "Tools and platforms we simply use are not partners and are not listed." },
];

export default async function PartnersPage() {
  const partners = await getPartners();
  const official = partners.filter((p) => !p.isPlaceholder);
  return (
    <PageTransition>
      <PageHero
        index="02"
        eyebrow="Official partners"
        title="Connected with purpose."
        theme="light"
        intro="Our official partner."
      />
      {official.length === 1 && official[0] ? (
        // one official partner: a thank-you, as on the homepage, not a list
        <PartnerTribute name={official[0].name} eyebrow="Official partner" showLink={false} />
      ) : (
        <Section theme="light" spacing="none" className="pb-section" aria-labelledby="page-title">
          <div className="container-site">
            {partners.length ? (
              <>
                <PartnerDirectory partners={partners} />
                <div className="mt-section-sm">
                  <h2 className="mb-12 text-label-mono text-muted">The network</h2>
                  <PartnerConstellation
                    partners={partners.map((p) => ({ name: p.name, logo: p.logo, isPlaceholder: p.isPlaceholder }))}
                    showLink={false}
                  />
                </div>
              </>
            ) : (
              <EmptyState title="Partner announcements are on the way.">
                Official partners are listed here once each relationship is verified.
              </EmptyState>
            )}
          </div>
        </Section>
      )}
      <Section theme="dark" spacing="sm" aria-labelledby="listing-title">
        <h2 id="listing-title" className="sr-only">
          How partners are listed
        </h2>
        <Reveal as="ul" stagger className="container-site grid gap-10 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title} data-reveal-item className="border-t border-line pt-6">
              <span className="text-label-mono text-volt">0{i + 1}</span>
              <h3 className="mt-4 font-display-wide text-[clamp(1.75rem,2.8vw,3rem)] leading-none font-semibold uppercase">
                {p.title}
              </h3>
              <p className="mt-4 max-w-xs text-muted">{p.text}</p>
            </li>
          ))}
        </Reveal>
      </Section>
      <ClosingCTA
        eyebrow="Work with us"
        title="Let’s build together."
        action="Contact Qtonz"
        band="Connected with purpose"
      />
    </PageTransition>
  );
}
