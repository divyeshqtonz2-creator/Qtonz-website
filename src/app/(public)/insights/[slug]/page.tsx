import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/media/MediaFrame";
import { KineticText } from "@/components/motion/KineticText";
import { PageTransition } from "@/components/motion/PageTransition";
import { Breadcrumbs } from "@/components/page/Breadcrumbs";
import { neighbours, PrevNext } from "@/components/page/PrevNext";
import { SampleNote } from "@/components/page/SampleNote";
import { ReadingProgress } from "@/components/sections/insights/ReadingProgress";
import { getArticle, getArticles } from "@/lib/content";
import { slugParams } from "@/lib/content/static-params";
import type { ArticleBlock } from "@/lib/content/types";
import { pageMetadata } from "@/lib/seo/site";

type Props = { params: Promise<{ slug: string }> };

/** Every published record gets a page at build time; anything else is a 404. */
export async function generateStaticParams() {
  return slugParams(await getArticles());
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return { title: "Article not found" };
  return {
    ...pageMetadata({
      title: article.title,
      description: article.excerpt,
      path: `/insights/${article.slug}`,
      noindex: article.isPlaceholder,
    }),
  };
}

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-8 font-display-normal text-heading font-semibold">{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="my-6 border-l-2 border-fg pl-6 font-display-normal text-display-md leading-tight font-semibold">
          {block.text}
        </blockquote>
      );
    case "list":
      return (
        <ul className="flex flex-col gap-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-4 text-lead text-muted">
              <span aria-hidden className="mt-3 size-1.5 shrink-0 rotate-45 bg-fg" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "media":
      return (
        <div className="my-6 lg:-mx-16">
          <MediaFrame media={block.media} ratio="16 / 9" rounded="rounded-lg" sizes="(min-width: 1024px) 60vw, 100vw" />
        </div>
      );
    default:
      return <p className="text-lead text-muted">{block.text}</p>;
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [article, all] = await Promise.all([getArticle(slug), getArticles()]);
  if (!article) notFound();
  const { prev, next } = neighbours(all, slug);
  const related = all.filter((a) => a.slug !== slug && a.category === article.category).slice(0, 3);

  return (
    <PageTransition>
      <ReadingProgress />
      <article
        aria-labelledby="page-title"
        className="theme-light bg-bg pt-[calc(var(--spacing-header)+clamp(2rem,5vw,4rem))] pb-section text-fg"
      >
        <header className="container-site">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]}
            className="mb-12"
          />
          <p className="flex flex-wrap items-center gap-3 text-label-mono text-muted">
            <Link
              href={`/insights?category=${encodeURIComponent(article.category)}`}
              className="text-fg underline-offset-4 hover:underline"
            >
              {article.category}
            </Link>
            <span aria-hidden className="size-1 rotate-45 bg-current" />
            {article.dateISO ? <time dateTime={article.dateISO}>{article.dateLabel}</time> : article.dateLabel}
            {article.readingMinutes ? (
              <>
                <span aria-hidden className="size-1 rotate-45 bg-current" />
                {article.readingMinutes} min read
              </>
            ) : null}
          </p>
          <KineticText
            as="h1"
            id="page-title"
            trigger="mount"
            splitBy="words"
            delay={0.15}
            className="mt-6 max-w-[18ch] font-display-wide text-display-lg font-semibold uppercase"
          >
            {article.title}
          </KineticText>
          <p className="mt-8 max-w-2xl text-lead text-muted">{article.excerpt}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            {article.author ? <p className="text-label-mono">By {article.author}</p> : null}
            {article.isPlaceholder ? <SampleNote>Sample article · shown for design review only</SampleNote> : null}
          </div>
          <MediaFrame
            media={article.cover}
            ratio="21 / 9"
            reveal="up"
            rounded="rounded-xl"
            priority
            caption={false}
            sizes="100vw"
            className="mt-14"
          />
        </header>

        <div data-article-body className="container-site mt-section-sm">
          <div className="mx-auto flex max-w-[44rem] flex-col gap-6">
            {article.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        </div>

        {related.length ? (
          <aside aria-labelledby="related-title" className="container-site mt-section">
            <h2 id="related-title" className="mb-4 text-label-mono text-muted">
              More in {article.category}
            </h2>
            <ul>
              {related.map((a) => (
                <li key={a.slug} className="border-t border-line last:border-b">
                  <Link
                    href={`/insights/${a.slug}`}
                    className="group flex flex-wrap items-baseline justify-between gap-4 py-6"
                  >
                    <span className="font-display-normal text-heading font-semibold decoration-2 underline-offset-4 group-hover:underline">
                      {a.title}
                    </span>
                    <span className="text-label-mono text-[0.6rem] text-muted">{a.dateLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </article>
      <div className="theme-dark bg-bg text-fg">
        <PrevNext
          label="Article navigation"
          prev={prev && { href: `/insights/${prev.slug}`, label: prev.title }}
          next={next && { href: `/insights/${next.slug}`, label: next.title }}
          all={{ href: "/insights", label: "All insights" }}
        />
      </div>
    </PageTransition>
  );
}
