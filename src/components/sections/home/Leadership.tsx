import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/media/MediaFrame";
import { Parallax } from "@/components/motion/Parallax";
import { RouteButton, RouteLink } from "@/components/navigation/RouteLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LeaderPreview } from "@/lib/content/home";
import { cn } from "@/lib/utils/cn";

/** Alternating vertical offsets + drift speeds give the row a staggered, editorial rhythm. */
const RHYTHM = [
  { offset: "lg:mt-0", speed: 0.08 },
  { offset: "lg:mt-28", speed: -0.06 },
  { offset: "lg:mt-10", speed: 0.12 },
  { offset: "lg:mt-40", speed: -0.04 },
];

/**
 * Section 7 — board and senior leadership. Tall portraits in a staggered row (a swipeable
 * reel on phones). Portraits are approved photographs only — never stock imagery.
 */
export function Leadership({ leaders }: { leaders: LeaderPreview[] }) {
  return (
    <Section id="leadership" theme="dark" aria-labelledby="leadership-title" className="overflow-hidden bg-horizon">
      <div className="container-site">
        <SectionHeading
          index="06"
          eyebrow="Leadership"
          id="leadership-title"
          title="The people behind the vision."
          layout="split"
          intro="Board members and senior leadership."
        />
      </div>
      {leaders.length ? (
        <ul
          aria-label="Leadership"
          className="mt-section-sm flex snap-x snap-mandatory [scrollbar-width:none] gap-5 overflow-x-auto px-gutter pb-6 lg:container-site lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible lg:pb-0"
        >
          {leaders.map((l, i) => {
            const r = RHYTHM[i % RHYTHM.length]!;
            return (
              <li key={i} className={cn("w-[68vw] shrink-0 snap-center sm:w-[42vw] lg:w-auto", r.offset)}>
                <Parallax speed={r.speed}>
                  <RouteLink
                    href={l.href}
                    label="The leadership page"
                    cursor="View profile"
                    className="group block w-full"
                  >
                    <MediaFrame media={l.portrait} ratio="3 / 4" reveal="up" rounded="rounded-lg" caption={false} />
                    <span className="mt-5 flex items-baseline justify-between gap-4 border-t border-line pt-4">
                      <span className="font-display-normal text-subheading font-semibold transition-colors group-hover:text-volt">
                        {l.name}
                      </span>
                      <span className="text-label-mono text-[0.6rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="mt-1 block text-sm text-muted">{l.role}</span>
                  </RouteLink>
                </Parallax>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="container-site mt-16">
          <EmptyState title="Leadership profiles are being approved.">
            Profiles appear here once each one is approved for publication.
          </EmptyState>
        </div>
      )}
      <div className="container-site mt-16 flex lg:mt-24">
        <RouteButton href="/leadership" label="The leadership page" variant="secondary" arrow magnetic>
          Meet the leadership
        </RouteButton>
      </div>
    </Section>
  );
}
