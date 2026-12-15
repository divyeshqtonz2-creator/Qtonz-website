import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PageTransition } from "@/components/motion/PageTransition";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { ScrubText } from "@/components/motion/ScrubText";
import { ClosingCTA } from "@/components/page/ClosingCTA";
import { PageHero } from "@/components/page/PageHero";
import { GlobalPresence } from "@/components/sections/home/GlobalPresence";
import { JourneyTimeline } from "@/components/sections/home/Journey";
import { Logo } from "@/components/shared/Logo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getAbout, getLocations, getMilestones } from "@/lib/content";
import { OFFICE } from "@/lib/content/office";
import { BRAND, pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  title: "About Qtonz",
  description: "The story, philosophy, journey and global presence of Qtonz.",
  path: "/about",
});

export default async function AboutPage() {
  const [about, milestones, locations] = await Promise.all([getAbout(), getMilestones(), getLocations()]);
  return (
    <PageTransition>
      <PageHero
        index="07"
        eyebrow="About Qtonz"
        title="Trust is everything."
        intro="Building products, creating possibilities and shaping digital experiences."
        className="bg-horizon"
        aside={<Logo variant="mark" className="h-28 text-fg md:h-40" label="" />}
      >
        <div className="container-site mt-section-sm">
          <MediaFrame
            media={OFFICE.exteriorFront}
            ratio="21 / 9"
            reveal="up"
            rounded="rounded-xl"
            priority
            sizes="100vw"
          />
        </div>
      </PageHero>

      {/* Company story */}
      <Section theme="light" id="story" aria-labelledby="story-title">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading index="01" eyebrow="Company story" id="story-title" title="Our story." size="md" />
            <Parallax speed={0.1} className="mt-12 max-lg:hidden">
              <MediaFrame media={OFFICE.workFloorPlanters} ratio="4 / 5" reveal="right" rounded="rounded-lg" />
            </Parallax>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {about.story.length ? (
              <Reveal stagger className="flex flex-col gap-6">
                {about.storyIsPlaceholder ? (
                  <div data-reveal-item>
                    <Badge tone="placeholder">Placeholder text</Badge>
                  </div>
                ) : null}
                {about.story.map((p, i) =>
                  i === 0 ? (
                    // the opening line lights up word by word, like the homepage statement
                    <ScrubText key={i} as="p" className="font-display-normal text-heading font-semibold">
                      {p}
                    </ScrubText>
                  ) : (
                    <p key={i} data-reveal-item className="text-lead text-muted">
                      {p}
                    </p>
                  ),
                )}
              </Reveal>
            ) : (
              <EmptyState title="The company story is being written.">
                It appears here once Qtonz has approved the text.
              </EmptyState>
            )}
          </div>
        </div>
      </Section>

      {/* Vision and philosophy */}
      <Section theme="dark" id="philosophy" aria-labelledby="philosophy-title" className="bg-ink">
        <div className="container-site">
          <SectionHeading
            index="02"
            eyebrow="Vision and philosophy"
            id="philosophy-title"
            title="What we stand for."
            size="md"
          />
          <Reveal as="ol" stagger className="mt-14">
            {about.philosophy.map((p, i) => (
              <li
                key={p.title}
                data-reveal-item
                className="grid gap-4 border-t border-line py-10 last:border-b md:grid-cols-12 md:items-baseline"
              >
                <span className="text-label-mono text-volt md:col-span-1">0{i + 1}</span>
                <h3 className="font-display-wide text-display-md font-semibold uppercase md:col-span-6">{p.title}</h3>
                <p className="flex flex-col items-start gap-3 text-lead text-muted md:col-span-4 md:col-start-9">
                  {p.isPlaceholder ? <Badge tone="placeholder">Placeholder</Badge> : null}
                  {p.text}
                </p>
              </li>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* Company timeline */}
      <Section theme="dark" id="timeline" aria-labelledby="timeline-title" className="overflow-hidden bg-void">
        <div className="container-site">
          <SectionHeading
            index="03"
            eyebrow="Company timeline"
            id="timeline-title"
            title="How we got here."
            size="md"
            layout="split"
            intro="The milestones that shaped Qtonz, in order."
          />
        </div>
        <div className="mt-section-sm">
          {milestones.length ? (
            <JourneyTimeline milestones={milestones} />
          ) : (
            <div className="container-site">
              <EmptyState title="The timeline is being verified.">
                Milestones appear here once each date and fact is confirmed.
              </EmptyState>
            </div>
          )}
        </div>
      </Section>

      {/* Global presence */}
      <GlobalPresence locations={locations} />

      {/* Verified achievements + company information */}
      <Section theme="light" spacing="none" className="pb-section" aria-labelledby="achievements-title">
        <div className="container-site grid gap-16 border-t border-line pt-section-sm lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="achievements-title" className="font-display-wide text-display-md font-semibold uppercase">
              Verified achievements
            </h2>
            {about.achievements.length ? (
              <Reveal as="ul" stagger className="mt-10">
                {about.achievements.map((a) => (
                  <li
                    key={a.title}
                    data-reveal-item
                    className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 last:border-b"
                  >
                    <span className="font-display-normal text-heading font-semibold">{a.title}</span>
                    {a.isPlaceholder ? (
                      <Badge tone="placeholder">{a.detail}</Badge>
                    ) : (
                      <span className="text-muted">{a.detail}</span>
                    )}
                  </li>
                ))}
              </Reveal>
            ) : (
              <EmptyState title="Achievements are being verified." className="mt-10">
                Only achievements Qtonz has confirmed are listed here.
              </EmptyState>
            )}
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="font-display-wide text-display-md font-semibold uppercase">Company information</h2>
            <dl className="mt-10">
              {about.facts.map((f) => (
                <div
                  key={f.label}
                  className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-5 last:border-b"
                >
                  <dt className="text-label-mono text-[0.62rem] text-muted">{f.label}</dt>
                  <dd className="font-medium">
                    {f.isPlaceholder ? <Badge tone="placeholder">{f.value}</Badge> : f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="container-site mt-section-sm flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-md font-display-normal text-heading font-semibold">{BRAND.tagline}</p>
          <div className="flex flex-wrap gap-3">
            <Button href="/leadership" variant="secondary" arrow>
              Meet the leadership
            </Button>
          </div>
        </div>
      </Section>
      <ClosingCTA />
    </PageTransition>
  );
}
