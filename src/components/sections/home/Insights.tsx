import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/media/MediaFrame";
import { Reveal } from "@/components/motion/Reveal";
import { RouteButton, RouteLink } from "@/components/navigation/RouteLink";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowUpRight } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ArticlePreview } from "@/lib/content/home";

/**
 * Section 8 — editorial showcase: one lead story with a large cover and a numbered
 * list of the next articles. Fed by `ArticlePreview[]`, so published blog posts drop in.
 */
export function Insights({ articles }: { articles: ArticlePreview[] }) {
  const [lead, ...rest] = articles;
  return (
    <Section id="insights" theme="light" aria-labelledby="insights-title">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading index="07" eyebrow="Insights" id="insights-title" title="Ideas worth exploring." />
          <RouteButton href="/insights" label="The insights page" variant="secondary" arrow>
            All insights
          </RouteButton>
        </div>

        {lead ? (
          <div className="mt-section-sm grid gap-14 lg:grid-cols-12">
            <article className="lg:col-span-7">
              <RouteLink href={lead.href} label="This article" cursor="Read" className="group block w-full">
                <MediaFrame media={lead.media} ratio="16 / 10" reveal="right" rounded="rounded-lg" caption={false} />
                <span className="mt-6 flex flex-wrap items-center gap-3">
                  <Badge tone="outline">{lead.category}</Badge>
                  <span className="text-label-mono text-[0.6rem] text-muted">{lead.dateLabel}</span>
                  {lead.isPlaceholder ? <Badge tone="placeholder">Sample data</Badge> : null}
                </span>
                <span className="mt-4 block font-display-normal text-display-md font-semibold decoration-2 underline-offset-8 group-hover:underline">
                  {lead.title}
                </span>
              </RouteLink>
            </article>

            <Reveal as="ol" stagger className="lg:col-span-5 lg:pt-2">
              {rest.map((a, i) => (
                <li key={a.href} data-reveal-item className="border-t border-line last:border-b">
                  <article>
                    <RouteLink
                      href={a.href}
                      label="This article"
                      cursor="Read"
                      className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-7"
                    >
                      <span className="font-display-condensed text-3xl font-bold text-outline">0{i + 2}</span>
                      <span>
                        <span className="flex flex-wrap items-center gap-3 text-label-mono text-[0.6rem] text-muted">
                          {a.category}
                          <span aria-hidden className="size-1 rotate-45 bg-current" />
                          {a.dateLabel}
                        </span>
                        <span className="mt-2 block font-display-normal text-subheading font-semibold">{a.title}</span>
                        {a.isPlaceholder ? (
                          <Badge tone="placeholder" className="mt-3">
                            Sample data
                          </Badge>
                        ) : null}
                      </span>
                      <ArrowUpRight className="mt-1 size-5 transition-transform duration-500 ease-expo group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </RouteLink>
                  </article>
                </li>
              ))}
            </Reveal>
          </div>
        ) : (
          <EmptyState title="The first articles are being written." className="mt-16">
            Insights from Qtonz appear here once they are published.
          </EmptyState>
        )}
      </div>
    </Section>
  );
}
