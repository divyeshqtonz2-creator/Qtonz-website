import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { PageTransition } from "@/components/motion/PageTransition";
import { ClosingCTA } from "@/components/page/ClosingCTA";
import { PageHero } from "@/components/page/PageHero";
import { Leadership } from "@/components/sections/home/Leadership";
import { EmptyState } from "@/components/ui/EmptyState";
import { getLeaders } from "@/lib/content";
import type { LeaderPreview } from "@/lib/content/home";
import type { Leader } from "@/lib/content/types";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  title: "Leadership",
  description: "The board members and senior leadership of Qtonz.",
  path: "/leadership",
});

const toPreview = (l: Leader): LeaderPreview => ({
  name: l.name,
  role: l.role,
  href: `/leadership/${l.slug}`,
  portrait: l.headshot ?? l.portrait,
  photo: l.portrait,
  isPlaceholder: l.isPlaceholder,
});

export default async function LeadershipPage() {
  const leaders = await getLeaders();
  const boardMembers = leaders.filter((l) => l.group === "board");
  const seniorMembers = leaders.filter((l) => l.group === "senior");
  // The arch portrait cards always lead the page: the board when there is one,
  // otherwise senior leadership.
  const board = boardMembers.length ? boardMembers : seniorMembers;
  const senior = boardMembers.length ? seniorMembers : [];
  const leadLabel = boardMembers.length ? "Board of directors" : "Senior leadership";

  return (
    <PageTransition>
      <PageHero
        index="05"
        eyebrow="Leadership"
        title="The people behind the vision."
        size="lg"
        intro="Board members and senior leadership."
        className="bg-horizon"
      />

      {leaders.length === 0 ? (
        <Section theme="dark" spacing="none" className="pb-section">
          <div className="container-site">
            <EmptyState title="Leadership profiles are being approved.">
              Profiles appear here once each one is approved for publication.
            </EmptyState>
          </div>
        </Section>
      ) : null}

      {board.length ? (
        <Leadership
          id="lead"
          leaders={board.map(toPreview)}
          eyebrow="Leadership"
          heading={leadLabel}
          showLink={false}
        />
      ) : null}
      {senior.length ? (
        <Leadership
          id="senior"
          leaders={senior.map(toPreview)}
          eyebrow="Leadership"
          heading="Senior leadership"
          showLink={false}
        />
      ) : null}
      <ClosingCTA
        eyebrow="Join the journey"
        title="Trust is everything."
        action="Contact Qtonz"
        band="The people behind the vision"
      />
    </PageTransition>
  );
}
