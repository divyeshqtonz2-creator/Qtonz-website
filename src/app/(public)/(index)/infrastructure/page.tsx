import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PageTransition } from "@/components/motion/PageTransition";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/page/PageHero";
import { InfrastructureExplorer } from "@/components/sections/infrastructure/InfrastructureExplorer";
import { getInfrastructure } from "@/lib/content";
import { OFFICE } from "@/lib/content/office";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  title: "Infrastructure",
  description: "The technology environment and workspaces behind Qtonz products and people.",
  path: "/infrastructure",
});

export default async function InfrastructurePage() {
  const areas = await getInfrastructure();
  return (
    <PageTransition>
      <PageHero
        index="03"
        eyebrow="Infrastructure"
        title="The systems behind the work."
        size="lg"
        intro="The technology environment and workspaces behind our products and our people."
        className="bg-void"
        aside={
          <p className="flex items-center gap-3 text-label-mono text-[0.62rem] text-muted">
            <span aria-hidden className="size-1.5 rotate-45 bg-pulse" />
            Approved, public-safe information only
          </p>
        }
      >
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-grid-lines [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-40"
        />
        <div className="container-site mt-section-sm grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <div className="rounded-xl p-2 surface-metal">
              <MediaFrame
                media={OFFICE.exteriorCampus}
                ratio="16 / 9"
                reveal="left"
                rounded="rounded-lg"
                priority
                sizes="(min-width: 768px) 66vw, 100vw"
              />
            </div>
          </div>
          <Parallax speed={-0.2} className="md:col-span-4">
            <MediaFrame
              media={OFFICE.receptionSign}
              ratio="4 / 5"
              reveal="up"
              rounded="rounded-lg"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          </Parallax>
        </div>
      </PageHero>

      <Section theme="dark" id="explorer" aria-labelledby="explorer-title" className="bg-ink">
        <div className="container-site">
          <h2 id="explorer-title" className="mb-12 flex items-center gap-3 text-label-mono text-muted">
            <span aria-hidden className="size-1.5 rotate-45 bg-volt" />
            Explore the six areas
          </h2>
          <InfrastructureExplorer areas={areas} />
        </div>
      </Section>

      <Section theme="light" spacing="sm" aria-labelledby="safety-title">
        <div className="container-site grid gap-10 lg:grid-cols-12">
          <h2 id="safety-title" className="font-display-wide text-display-md font-semibold uppercase lg:col-span-6">
            What we show, and what we don’t.
          </h2>
          <Reveal as="ul" stagger className="lg:col-span-5 lg:col-start-8">
            {[
              "Photographs appear only after they are approved for public use.",
              "Internal addresses, network layouts and security details are never published.",
              "Areas without approved material stay marked as pending.",
            ].map((t) => (
              <li key={t} data-reveal-item className="flex gap-4 border-t border-line py-5 last:border-b">
                <span aria-hidden className="mt-2 size-2 shrink-0 rotate-45 bg-fg" />
                <span className="text-muted">{t}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </Section>
    </PageTransition>
  );
}
