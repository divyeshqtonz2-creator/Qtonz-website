import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { DotGlobe } from "@/components/sections/home/DotGlobe";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LocationPreview } from "@/lib/content/home";

/**
 * Section 10 — global presence. An abstract globe (no geography) beside a list of
 * verified locations. Addresses are shown only after they are approved.
 */
export function GlobalPresence({ locations }: { locations: LocationPreview[] }) {
  return (
    <Section id="presence" theme="light" aria-labelledby="presence-title" className="overflow-hidden">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:items-center">
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-square w-full max-w-[36rem]">
            <span
              aria-hidden
              className="absolute inset-[-6%] animate-spin-slow rounded-full border border-dashed border-line motion-reduce:animate-none"
            />
            <span
              aria-hidden
              className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(47_107_255/0.16),transparent_65%)]"
            />
            <DotGlobe className="absolute inset-0 size-full" />
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <SectionHeading index="09" eyebrow="Global presence" id="presence-title" title="Where we are." size="lg" />
          {locations.length ? (
            <Reveal as="ul" stagger className="mt-12">
              {locations.map((l, i) => (
                <li
                  key={i}
                  data-reveal-item
                  className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 last:border-b"
                >
                  <span className="flex items-center gap-4">
                    <span aria-hidden className="size-2.5 rotate-45 rounded-[1px] bg-pulse" />
                    <span className="font-display-normal text-heading font-semibold">{l.name}</span>
                  </span>
                  {l.isPlaceholder ? (
                    <Badge tone="placeholder">{l.detail}</Badge>
                  ) : (
                    <span className="text-muted">{l.detail}</span>
                  )}
                </li>
              ))}
            </Reveal>
          ) : (
            <EmptyState title="Locations are being verified." className="mt-12">
              Each office appears here once its details are confirmed.
            </EmptyState>
          )}
          <p className="mt-8 max-w-sm text-sm text-muted">
            Only verified locations are listed. Addresses are shown after approval.
          </p>
        </div>
      </div>
    </Section>
  );
}
