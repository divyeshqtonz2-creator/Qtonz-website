import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Marquee } from "@/components/motion/Marquee";
import { PageTransition } from "@/components/motion/PageTransition";
import { ClosingCTA } from "@/components/page/ClosingCTA";
import { DriftRows } from "@/components/page/DriftRow";
import { PageHero } from "@/components/page/PageHero";
import { CultureArchive } from "@/components/sections/culture/CultureArchive";
import { EmptyState } from "@/components/ui/EmptyState";
import { Diamond } from "@/components/ui/icons";
import { Gallery } from "@/components/media/Gallery";
import { getCultureEvents, getCulturePhotos } from "@/lib/content";
import { CULTURE_CATEGORIES } from "@/lib/content/placeholders";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  title: "Culture",
  description: "Life at Qtonz: festivals, sports, company events, team activities and everyday office life.",
  path: "/culture",
});

export default async function CulturePage() {
  const [photos, events] = await Promise.all([getCulturePhotos(), getCultureEvents()]);
  return (
    <PageTransition>
      <PageHero
        index="04"
        eyebrow="Culture"
        title="Life at Qtonz."
        theme="light"
        intro="Festivals, sports, company events, team activities and everyday office life."
      >
        <Marquee duration={48} className="mt-section-sm border-y border-line py-5">
          {CULTURE_CATEGORIES.slice(0, 7).map((c) => (
            <span
              key={c}
              className="flex items-center gap-8 pr-8 font-display-wide text-heading font-semibold uppercase"
            >
              {c} <Diamond className="size-4" />
            </span>
          ))}
        </Marquee>
        <DriftRows
          shape="photo"
          className="mt-10"
          images={photos.flatMap((m) => (m.type === "image" ? [m.src] : [])).slice(0, 14)}
        />
      </PageHero>
      <Section theme="light" spacing="none" className="pb-section" aria-labelledby="page-title">
        <div className="container-site">
          {photos.length ? (
            <>
              <p className="mb-8 border-t border-line pt-6 text-label-mono text-muted" data-testid="photo-count">
                {photos.length} photographs
              </p>
              <Gallery items={photos} layout="masonry" natural label="Life at Qtonz" />
            </>
          ) : events.length ? (
            <CultureArchive events={events} categories={[...CULTURE_CATEGORIES]} />
          ) : (
            <EmptyState title="The first moments are being collected.">
              Real event photographs appear here once they are published.
            </EmptyState>
          )}
        </div>
      </Section>
      <ClosingCTA eyebrow="Life at Qtonz" title="Come build with us." action="Contact Qtonz" band="Life at Qtonz" />
    </PageTransition>
  );
}
