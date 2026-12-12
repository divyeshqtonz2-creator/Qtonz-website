import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/media/MediaFrame";
import type { MediaItem } from "@/components/media/types";
import { Marquee } from "@/components/motion/Marquee";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { RouteButton } from "@/components/navigation/RouteLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Section 5 — infrastructure teaser. Layered, overlapping previews on a technical grid;
 * only approved, public-safe imagery is ever shown (no internal details).
 */
export function Infrastructure({ previews }: { previews: MediaItem[] }) {
  const [a, b, c] = previews;
  return (
    <Section id="infrastructure" theme="dark" aria-labelledby="infra-title" className="overflow-hidden bg-void">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid-lines [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)] opacity-40"
      />
      <Marquee duration={50} className="pointer-events-none absolute inset-x-0 top-10 -z-10 opacity-[0.07]" reverse>
        <span aria-hidden className="pr-16 font-display-wide text-display-2xl font-bold text-outline uppercase">
          Infrastructure · Infrastructure ·
        </span>
      </Marquee>

      <div className="container-site grid gap-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHeading
            index="04"
            eyebrow="Infrastructure"
            id="infra-title"
            title="The systems behind the work."
            size="md"
            intro="The technology environment behind our products and our people."
          />
          <Reveal className="mt-10 flex flex-col items-start gap-6">
            <RouteButton href="/infrastructure" label="The infrastructure page" arrow magnetic>
              Explore infrastructure
            </RouteButton>
            <p className="flex items-center gap-3 text-label-mono text-[0.6rem] text-mist">
              <span aria-hidden className="size-1.5 rotate-45 bg-pulse" />
              Approved, public-safe information only
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          {a ? (
            <div className="relative pb-[18%] md:pr-[12%]">
              <div className="rounded-xl p-2 surface-metal">
                <MediaFrame media={a} ratio="16 / 10" reveal="left" rounded="rounded-lg" />
              </div>
              {b ? (
                <Parallax speed={-0.25} className="absolute bottom-0 left-[6%] w-[30%]">
                  <MediaFrame media={b} ratio="4 / 5" reveal="up" rounded="rounded-lg" className="shadow-deep" />
                </Parallax>
              ) : null}
              {c ? (
                <Parallax speed={0.3} className="absolute right-0 bottom-[8%] hidden w-[34%] md:block">
                  <MediaFrame media={c} ratio="1 / 1" reveal="diamond" rounded="rounded-lg" className="shadow-deep" />
                </Parallax>
              ) : null}
            </div>
          ) : (
            <EmptyState title="Infrastructure previews are being approved.">
              Images appear here once they are cleared for public use.
            </EmptyState>
          )}
        </div>
      </div>
    </Section>
  );
}
