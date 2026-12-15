import { Section } from "@/components/layout/Section";
import { RouteButton } from "@/components/navigation/RouteLink";
import { Gallery } from "@/components/media/Gallery";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { HomeContent } from "@/lib/content/home";

/** Section 6 — Life at Qtonz. */
export function CultureSection({ culture }: { culture: HomeContent["culture"] }) {
  return (
    <Section id="culture" theme="light" aria-labelledby="culture-title">
      <div className="container-site">
        <SectionHeading
          index="05"
          eyebrow="Life at Qtonz"
          id="culture-title"
          title="Life at Qtonz."
          size="xl"
          layout="split"
          intro="Festivals, sports, events and everyday life."
        />
        <div className="mt-section-sm">
          {culture.photos.length ? (
            <Gallery items={culture.photos} layout="mosaic" label="Life at Qtonz" className="md:pb-12" />
          ) : (
            <EmptyState title="The first moments are being collected.">
              Real event photographs appear here once they are published.
            </EmptyState>
          )}
        </div>
        <div className="mt-12 flex justify-end">
          <RouteButton href="/culture" label="The culture page" variant="inverse" arrow magnetic size="lg">
            See all photographs
          </RouteButton>
        </div>
      </div>
    </Section>
  );
}
