import { Section } from "@/components/layout/Section";
import { PartnerConstellation } from "@/components/sections/home/Partners";
import { PartnerTribute } from "@/components/sections/home/PartnerTribute";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PartnerSlot } from "@/lib/content/home";

/** Section 4 — official partners (verified records only). */
export function PartnersSection({ partners }: { partners: PartnerSlot[] }) {
  // exactly one real partner: a thank-you, not a list
  const only = partners.length === 1 && !partners[0]!.isPlaceholder ? partners[0]! : null;
  if (only) return <PartnerTribute name={only.name} />;
  return (
    <Section id="partners" theme="light" aria-labelledby="partners-title">
      <div className="container-site">
        <SectionHeading
          index="03"
          eyebrow="Official partners"
          id="partners-title"
          title="Connected with purpose."
          size="lg"
        />
        <div className="mt-section-sm">
          {partners.length ? (
            <PartnerConstellation partners={partners} />
          ) : (
            <EmptyState title="Partner announcements are on the way.">
              Official partners are listed here once each relationship is verified.
            </EmptyState>
          )}
        </div>
      </div>
    </Section>
  );
}
