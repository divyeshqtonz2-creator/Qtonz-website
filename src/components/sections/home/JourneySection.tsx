import { Section } from "@/components/layout/Section";
import { RouteButton } from "@/components/navigation/RouteLink";
import { JourneyTimeline } from "@/components/sections/home/Journey";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { MilestonePreview } from "@/lib/content/home";

/** Section 9 — company journey (verified milestones only). */
export function JourneySection({ milestones }: { milestones: MilestonePreview[] }) {
  return (
    <Section id="journey" theme="dark" aria-labelledby="journey-title" className="overflow-hidden bg-ink">
      <div className="container-site">
        <SectionHeading
          index="08"
          eyebrow="Company journey"
          id="journey-title"
          title="How we got here."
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
      <div className="container-site mt-16">
        <RouteButton href="/about" label="The about page" variant="secondary" arrow>
          The full story
        </RouteButton>
      </div>
    </Section>
  );
}
