import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/Section";
import { Gallery } from "@/components/media/Gallery";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHero } from "@/components/page/PageHero";
import { neighbours, PrevNext } from "@/components/page/PrevNext";
import { SampleNote } from "@/components/page/SampleNote";
import { Play } from "@/components/ui/icons";
import { getCultureEvent, getCultureEvents } from "@/lib/content";
import { slugParams } from "@/lib/content/static-params";
import { pageMetadata } from "@/lib/seo/site";

type Props = { params: Promise<{ slug: string }> };

/** Every published record gets a page at build time; anything else is a 404. */
export async function generateStaticParams() {
  return slugParams(await getCultureEvents());
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getCultureEvent((await params).slug);
  if (!event) return { title: "Event not found" };
  return pageMetadata({
    title: event.title,
    description: event.summary,
    path: `/culture/${event.slug}`,
    noindex: event.isPlaceholder,
  });
}

export default async function CultureEventPage({ params }: Props) {
  const { slug } = await params;
  const [event, all] = await Promise.all([getCultureEvent(slug), getCultureEvents()]);
  if (!event) notFound();
  const { prev, next } = neighbours(all, slug);
  const facts = [
    { label: "Date", value: event.dateLabel, dateTime: event.dateISO },
    { label: "Category", value: event.category },
    { label: "Year", value: event.year },
    { label: "Photographs", value: String(event.gallery.length) },
  ];

  return (
    <PageTransition>
      <PageHero
        eyebrow={event.category}
        title={event.title}
        size="lg"
        crumbs={[{ label: "Home", href: "/" }, { label: "Culture", href: "/culture" }, { label: event.title }]}
        intro={event.summary}
        aside={event.isPlaceholder ? <SampleNote /> : undefined}
      >
        <div className="container-site mt-section-sm">
          <MediaFrame
            media={event.cover}
            ratio="21 / 9"
            reveal="diamond"
            rounded="rounded-xl"
            priority
            sizes="100vw"
            caption={false}
          />
          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-line py-6 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-label-mono text-[0.6rem] text-muted">{f.label}</dt>
                <dd className="mt-2 font-display-normal text-subheading font-semibold">
                  {f.dateTime ? <time dateTime={f.dateTime}>{f.value}</time> : f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </PageHero>

      <Section theme="light" aria-labelledby="gallery-title">
        <div className="container-site">
          <h2 id="gallery-title" className="mb-12 font-display-wide text-display-md font-semibold uppercase">
            Gallery
          </h2>
          <Gallery items={event.gallery} layout="masonry" label={`${event.title} gallery`} />
        </div>
      </Section>

      {event.videos.length ? (
        <Section theme="dark" spacing="sm" aria-labelledby="videos-title">
          <div className="container-site">
            <h2 id="videos-title" className="mb-10 font-display-wide text-display-md font-semibold uppercase">
              Videos
            </h2>
            <ul className="grid gap-8 md:grid-cols-2">
              {event.videos.map((v, i) => (
                <li key={i}>
                  {v.type === "video" ? (
                    <figure>
                      <video
                        src={v.src}
                        poster={v.poster}
                        controls
                        playsInline
                        preload="none"
                        aria-label={v.alt}
                        className="aspect-video w-full rounded-lg bg-void"
                      />
                      {v.caption ? <figcaption className="mt-3 text-sm text-muted">{v.caption}</figcaption> : null}
                    </figure>
                  ) : (
                    <MediaFrame
                      media={v}
                      ratio="16 / 9"
                      rounded="rounded-lg"
                      zoom={false}
                      overlay={
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="grid size-16 place-items-center rounded-full text-bone surface-glass">
                            <Play className="size-5" />
                          </span>
                        </span>
                      }
                    />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}

      <div className="theme-dark bg-bg text-fg">
        <PrevNext
          label="Event navigation"
          prev={prev && { href: `/culture/${prev.slug}`, label: prev.title }}
          next={next && { href: `/culture/${next.slug}`, label: next.title }}
          all={{ href: "/culture", label: "Culture archive" }}
        />
      </div>
    </PageTransition>
  );
}
