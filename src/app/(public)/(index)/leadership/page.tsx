import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PageTransition } from "@/components/motion/PageTransition";
import { Parallax } from "@/components/motion/Parallax";
import { PageHero } from "@/components/page/PageHero";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowUpRight } from "@/components/ui/icons";
import { getLeaders } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";

export const metadata: Metadata = pageMetadata({
  title: "Leadership",
  description: "The board members and senior leadership of Qtonz.",
  path: "/leadership",
});

export default async function LeadershipPage() {
  const leaders = await getLeaders();
  const board = leaders.filter((l) => l.group === "board");
  const senior = leaders.filter((l) => l.group === "senior");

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
        <Section theme="dark" spacing="none" className="pb-section" aria-labelledby="board-title">
          <div className="container-site">
            <h2 id="board-title" className="mb-4 flex items-center gap-3 text-label-mono text-muted">
              <span aria-hidden className="size-1.5 rotate-45 bg-volt" />
              Board of directors
            </h2>
            <ul>
              {board.map((l, i) => (
                <li key={l.slug} className="border-t border-line py-12 last:border-b md:py-16">
                  <Link
                    href={`/leadership/${l.slug}`}
                    data-cursor="View profile"
                    className="group grid items-center gap-8 md:grid-cols-12"
                  >
                    <div className={cn("md:col-span-4", i % 2 ? "md:order-2 md:col-start-9" : "")}>
                      <Parallax speed={0.08}>
                        <MediaFrame
                          media={l.portrait}
                          ratio="4 / 5"
                          reveal={i % 2 ? "left" : "right"}
                          rounded="rounded-lg"
                          caption={false}
                          sizes="(min-width: 768px) 33vw, 100vw"
                        />
                      </Parallax>
                    </div>
                    <div className={cn("md:col-span-7", i % 2 ? "md:order-1" : "md:col-start-6")}>
                      <span className="flex items-center gap-4 text-label-mono text-muted">
                        {String(i + 1).padStart(2, "0")}
                        {l.isPlaceholder ? <Badge tone="placeholder">Placeholder</Badge> : null}
                      </span>
                      <h3 className="mt-4 font-display-wide text-display-lg font-semibold uppercase transition-colors duration-500 group-hover:text-accent">
                        {l.name}
                      </h3>
                      <p className="mt-4 text-lead text-muted">{l.role}</p>
                      <span className="mt-8 inline-flex items-center gap-2 text-label-mono text-fg">
                        View profile
                        <ArrowUpRight className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}

      {senior.length ? (
        <Section theme="light" aria-labelledby="senior-title">
          <div className="container-site">
            <h2 id="senior-title" className="mb-12 font-display-wide text-display-md font-semibold uppercase">
              Senior leadership
            </h2>
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {senior.map((l, i) => (
                <li key={l.slug} className={cn(i % 3 === 1 && "lg:mt-20")}>
                  <Link href={`/leadership/${l.slug}`} data-cursor="View profile" className="group block">
                    <MediaFrame
                      media={l.portrait}
                      ratio="3 / 4"
                      reveal="up"
                      rounded="rounded-lg"
                      caption={false}
                      sizes="(min-width: 1024px) 33vw, 50vw"
                    />
                    <span className="mt-5 block border-t border-line pt-4 font-display-normal text-heading font-semibold decoration-2 underline-offset-4 group-hover:underline">
                      {l.name}
                    </span>
                    <span className="mt-1 block text-muted">{l.role}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}
    </PageTransition>
  );
}
