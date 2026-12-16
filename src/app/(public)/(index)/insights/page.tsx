import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PageTransition } from "@/components/motion/PageTransition";
import { ClosingCTA } from "@/components/page/ClosingCTA";
import { PageHero } from "@/components/page/PageHero";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowRight } from "@/components/ui/icons";
import { getArticles, queryArticles } from "@/lib/content";
import type { Article } from "@/lib/content/types";
import { pageMetadata } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";

type Search = { category?: string | string[]; q?: string | string[]; page?: string | string[] };
type Props = { searchParams: Promise<Search> };

/**
 * The static export (GitHub Pages) has no server to read the query string, so the listing
 * is rendered once, unfiltered. Reading `searchParams` would force per-request rendering.
 */
const STATIC_EXPORT = process.env.STATIC_EXPORT === "true";

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

/** Builds a listing URL, dropping empty values and page 1. */
function listingHref({ category, q, page }: { category?: string; q?: string; page?: number }) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (q) params.set("q", q);
  if (page && page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/insights?${qs}` : "/insights";
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp: Search = STATIC_EXPORT ? {} : await searchParams;
  const filtered = Boolean(one(sp.category) || one(sp.q) || one(sp.page));
  return pageMetadata({
    title: "Insights",
    description: "Technology, product and company articles from Qtonz.",
    path: "/insights",
    // filtered and paginated views are not separate indexable pages
    noindex: filtered,
  });
}

function Meta({ article }: { article: Article }) {
  return (
    <span className="flex flex-wrap items-center gap-3 text-label-mono text-[0.6rem] text-muted">
      {article.category}
      <span aria-hidden className="size-1 rotate-45 bg-current" />
      {article.dateISO ? <time dateTime={article.dateISO}>{article.dateLabel}</time> : article.dateLabel}
      {article.isPlaceholder ? <Badge tone="placeholder">Sample</Badge> : null}
    </span>
  );
}

export default async function InsightsPage({ searchParams }: Props) {
  const sp: Search = STATIC_EXPORT ? {} : await searchParams;
  const category = one(sp.category);
  const q = one(sp.q)?.slice(0, 80);
  const page = Number(one(sp.page)) || 1;
  const [result, all] = await Promise.all([queryArticles({ category, q, page }), getArticles()]);
  const filtered = Boolean(category || q);
  // The newest article leads the unfiltered first page; the rest follow as an index.
  const lead = !filtered && result.page === 1 ? result.items[0] : undefined;
  const rest = lead ? result.items.slice(1) : result.items;

  return (
    <PageTransition>
      <PageHero
        index="06"
        eyebrow="Insights"
        title="Ideas worth exploring."
        theme="light"
        intro="Technology, product and company articles from Qtonz."
      />
      <Section theme="light" spacing="none" className="pb-section" aria-labelledby="page-title">
        <div className="container-site">
          {all.length === 0 ? (
            <EmptyState title="The first articles are being written.">
              Insights appear here as soon as they are published.
            </EmptyState>
          ) : (
            <>
              <div className="grid gap-8 border-y border-line py-8 lg:grid-cols-12 lg:items-center">
                <nav aria-label="Article categories" className="lg:col-span-8">
                  <ul className="flex flex-wrap gap-2">
                    {[undefined, ...result.categories].map((c) => {
                      const active = c === category;
                      return (
                        <li key={c ?? "all"}>
                          <Link
                            href={listingHref({ category: c, q })}
                            scroll={false}
                            aria-current={active ? "true" : undefined}
                            className={cn(
                              "inline-flex h-9 items-center rounded-full border px-4 text-sm transition-colors duration-300",
                              active ? "border-fg bg-fg text-bg" : "border-line text-fg hover:border-fg",
                            )}
                          >
                            {c ?? "All"}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
                <form action="/insights" method="get" role="search" className="flex gap-2 lg:col-span-4">
                  {category ? <input type="hidden" name="category" value={category} /> : null}
                  <label htmlFor="insights-search" className="sr-only">
                    Search articles
                  </label>
                  <input
                    id="insights-search"
                    type="search"
                    name="q"
                    defaultValue={q}
                    maxLength={80}
                    placeholder="Search articles"
                    className="h-11 min-w-0 flex-1 rounded-full border border-line bg-transparent px-5 text-fg placeholder:text-muted focus:border-fg focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center rounded-full bg-fg px-5 text-label-mono text-[0.65rem] text-bg transition-opacity hover:opacity-85"
                  >
                    Search
                  </button>
                </form>
              </div>

              <p
                className="mt-6 flex flex-wrap items-center gap-4 text-label-mono text-muted"
                data-testid="article-count"
              >
                <span aria-live="polite">
                  {String(result.total).padStart(2, "0")} {result.total === 1 ? "article" : "articles"}
                  {q ? ` for “${q}”` : ""}
                  {category ? ` in ${category}` : ""}
                </span>
                {filtered ? (
                  <Link href="/insights" scroll={false} className="text-fg underline underline-offset-4">
                    Clear filters
                  </Link>
                ) : null}
              </p>

              {result.total === 0 ? (
                <p className="mt-8 border-t border-line py-12 text-lead text-muted">
                  No articles match. Try another search or category.
                </p>
              ) : null}

              {lead ? (
                <Link
                  href={`/insights/${lead.slug}`}
                  data-cursor="Read"
                  className="group mt-10 grid items-end gap-8 border-b border-line pb-14 lg:grid-cols-12"
                >
                  <div className="lg:col-span-7">
                    <MediaFrame
                      media={lead.cover}
                      ratio="16 / 10"
                      reveal="up"
                      rounded="rounded-xl"
                      caption={false}
                      priority
                      sizes="(min-width: 1024px) 58vw, 100vw"
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <Meta article={lead} />
                    <h2 className="mt-5 font-display-wide text-display-md font-semibold uppercase decoration-2 underline-offset-8 group-hover:underline">
                      {lead.title}
                    </h2>
                    <p className="mt-5 text-lead text-muted">{lead.excerpt}</p>
                    <span className="mt-8 inline-flex items-center gap-3 text-label-mono">
                      Read article
                      <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-2" />
                    </span>
                  </div>
                </Link>
              ) : null}

              {rest.length ? (
                <ol>
                  {rest.map((a) => (
                    <li key={a.slug} className="border-b border-line">
                      <Link
                        href={`/insights/${a.slug}`}
                        data-cursor="Read"
                        className="group grid items-center gap-6 py-8 transition-[padding] duration-500 ease-expo md:grid-cols-12 md:hover:px-4"
                      >
                        <div className="md:col-span-3">
                          <Meta article={a} />
                        </div>
                        <div className="md:col-span-6">
                          <h2 className="font-display-normal text-heading font-semibold decoration-2 underline-offset-4 group-hover:underline">
                            {a.title}
                          </h2>
                          <p className="mt-2 text-muted">{a.excerpt}</p>
                        </div>
                        <div className="md:col-span-2 md:col-start-11">
                          <MediaFrame
                            media={a.cover}
                            ratio="4 / 3"
                            rounded="rounded-md"
                            caption={false}
                            sizes="(min-width: 768px) 16vw, 100vw"
                            className="max-md:hidden"
                          />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ol>
              ) : null}

              {result.pages > 1 ? (
                <nav aria-label="Pagination" className="mt-12 flex flex-wrap items-center justify-between gap-6">
                  <PageLink
                    href={result.page > 1 ? listingHref({ category, q, page: result.page - 1 }) : undefined}
                    rel="prev"
                  >
                    ← Previous
                  </PageLink>
                  <ul className="flex items-center gap-2">
                    {Array.from({ length: result.pages }, (_, i) => i + 1).map((p) => (
                      <li key={p}>
                        <Link
                          href={listingHref({ category, q, page: p })}
                          aria-label={`Page ${p}`}
                          aria-current={p === result.page ? "page" : undefined}
                          className={cn(
                            "grid size-11 place-items-center rounded-full border text-label-mono transition-colors duration-300",
                            p === result.page ? "border-fg bg-fg text-bg" : "border-line hover:border-fg",
                          )}
                        >
                          {String(p).padStart(2, "0")}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <PageLink
                    href={result.page < result.pages ? listingHref({ category, q, page: result.page + 1 }) : undefined}
                    rel="next"
                  >
                    Next →
                  </PageLink>
                </nav>
              ) : null}
            </>
          )}
        </div>
      </Section>
      <ClosingCTA eyebrow="Insights" title="Have a story to share?" action="Contact Qtonz" band="Ideas worth reading" />
    </PageTransition>
  );
}

function PageLink({ href, rel, children }: { href?: string; rel: "prev" | "next"; children: string }) {
  return href ? (
    <Link href={href} rel={rel} className="text-label-mono underline-offset-4 hover:underline">
      {children}
    </Link>
  ) : (
    <span aria-disabled="true" className="text-label-mono text-muted opacity-50">
      {children}
    </span>
  );
}
