import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/media/MediaFrame";
import { KineticText } from "@/components/motion/KineticText";
import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumbs } from "@/components/page/Breadcrumbs";
import { neighbours, PrevNext } from "@/components/page/PrevNext";
import { SampleNote } from "@/components/page/SampleNote";
import { Badge } from "@/components/ui/Badge";
import { getLeader, getLeaders } from "@/lib/content";
import { slugParams } from "@/lib/content/static-params";
import { pageMetadata } from "@/lib/seo/site";

type Props = { params: Promise<{ slug: string }> };

/** Every published record gets a page at build time; anything else is a 404. */
export async function generateStaticParams() {
  return slugParams(await getLeaders());
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const leader = await getLeader((await params).slug);
  if (!leader) return { title: "Profile not found" };
  return pageMetadata({
    title: leader.isPlaceholder ? "Leadership profile (sample)" : leader.name,
    description: `${leader.name} — ${leader.role}`,
    path: `/leadership/${leader.slug}`,
    noindex: leader.isPlaceholder,
  });
}

export default async function LeaderPage({ params }: Props) {
  const { slug } = await params;
  const [leader, all] = await Promise.all([getLeader(slug), getLeaders()]);
  if (!leader) notFound();
  const { prev, next } = neighbours(all, slug);
  const n = (l: { slug: string; name: string }) => `${l.name} ${l.slug.slice(-2)}`;

  return (
    <PageTransition>
      <article
        aria-labelledby="page-title"
        className="theme-dark relative pt-[calc(var(--spacing-header)+clamp(2rem,5vw,4rem))] pb-section bg-horizon"
      >
        <div className="container-site">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Leadership", href: "/leadership" }, { label: leader.name }]}
            className="mb-12"
          />
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Portrait stays in view while the profile scrolls (desktop). */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-[calc(var(--spacing-header)+1rem)]">
                <MediaFrame
                  media={leader.portrait}
                  ratio="4 / 5"
                  reveal="up"
                  rounded="rounded-xl"
                  priority
                  caption={false}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-label-mono text-volt">
                {leader.group === "board" ? "Board of directors" : "Senior leadership"}
              </p>
              <KineticText
                as="h1"
                id="page-title"
                trigger="mount"
                splitBy="words"
                delay={0.15}
                className="mt-5 font-display-wide text-[clamp(2.25rem,4.6vw,5rem)] leading-[0.95] font-semibold break-words uppercase"
              >
                {leader.name}
              </KineticText>
              <p className="mt-5 text-lead text-muted">{leader.role}</p>
              {leader.isPlaceholder ? (
                <div className="mt-6">
                  <SampleNote>Sample profile · approved portrait and text pending</SampleNote>
                </div>
              ) : null}

              <Reveal stagger className="mt-14 flex flex-col gap-6 border-t border-line pt-10">
                <h2 className="text-label-mono text-muted">Profile</h2>
                {leader.bio.length === 0 ? (
                  <p data-profile-pending className="text-lead text-muted">
                    The full profile is being prepared.
                  </p>
                ) : null}
                {leader.bio.map((p, i) => (
                  <p
                    key={i}
                    className={i === 0 ? "font-display-normal text-heading font-semibold" : "text-lead text-muted"}
                  >
                    {p}
                  </p>
                ))}
              </Reveal>

              {leader.focus.length ? (
                <div className="mt-14 border-t border-line pt-10">
                  <h2 className="mb-5 text-label-mono text-muted">Areas of focus</h2>
                  <ul className="flex flex-wrap gap-2">
                    {leader.focus.map((f, i) => (
                      <li key={i}>
                        <Badge tone={leader.isPlaceholder ? "placeholder" : "outline"}>{f}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {/* Optional approved media: each block renders only when its asset exists. */}
              {leader.video && leader.video.type === "video" ? (
                <div className="mt-14 border-t border-line pt-10">
                  <h2 className="mb-5 text-label-mono text-muted">Video introduction</h2>
                  <video
                    src={leader.video.src}
                    poster={leader.video.poster}
                    controls
                    playsInline
                    preload="none"
                    aria-label={leader.video.alt}
                    className="aspect-video w-full rounded-lg bg-void"
                  />
                </div>
              ) : null}
              {leader.model3d ? (
                <div className="mt-14 border-t border-line pt-10" data-model3d={leader.model3d}>
                  <h2 className="mb-5 text-label-mono text-muted">3D portrait</h2>
                  <p className="text-muted">An approved 3D portrait is available for this profile.</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </article>
      <div className="theme-dark bg-bg text-fg">
        <PrevNext
          label="Profile navigation"
          prev={prev && { href: `/leadership/${prev.slug}`, label: prev.isPlaceholder ? n(prev) : prev.name }}
          next={next && { href: `/leadership/${next.slug}`, label: next.isPlaceholder ? n(next) : next.name }}
          all={{ href: "/leadership", label: "All leadership" }}
        />
      </div>
    </PageTransition>
  );
}
