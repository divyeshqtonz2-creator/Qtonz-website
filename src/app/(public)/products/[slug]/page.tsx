import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Section } from "@/components/layout/Section";
import { Gallery } from "@/components/media/Gallery";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/page/PageHero";
import { neighbours, PrevNext } from "@/components/page/PrevNext";
import { SampleNote } from "@/components/page/SampleNote";
import { Badge, PRODUCT_STATUS_BADGE } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Play } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProduct, getProducts } from "@/lib/content";
import { slugParams } from "@/lib/content/static-params";
import { pageMetadata } from "@/lib/seo/site";

type Props = { params: Promise<{ slug: string }> };

/** Every published record gets a page at build time; anything else is a 404. */
export async function generateStaticParams() {
  return slugParams(await getProducts());
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return { title: "Product not found" };
  return pageMetadata({
    title: product.name,
    description: product.tagline,
    path: `/products/${product.slug}`,
    noindex: product.isPlaceholder,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [product, all] = await Promise.all([getProduct(slug), getProducts()]);
  if (!product) notFound();
  const status = PRODUCT_STATUS_BADGE[product.status];
  const { prev, next } = neighbours(all, slug);
  const accent = { "--product-accent": product.accent } as CSSProperties;

  return (
    <PageTransition>
      <div style={accent}>
        <PageHero
          eyebrow="Product"
          title={product.name}
          size="lg"
          crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: product.name }]}
          intro={product.tagline}
          aside={
            <div className="flex flex-col items-start gap-6">
              <div className="flex items-center gap-4">
                <span className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-raised">
                  {product.logo ? (
                    <MediaFrame
                      media={product.logo}
                      ratio="1 / 1"
                      zoom={false}
                      caption={false}
                      rounded=""
                      className="w-full"
                    />
                  ) : (
                    <span
                      aria-label="Product logo pending"
                      role="img"
                      className="size-7 rotate-45 rounded-[4px] bg-[var(--product-accent)]"
                    />
                  )}
                </span>
                <div className="flex flex-wrap gap-2">
                  <Badge tone={status.tone}>{status.label}</Badge>
                  <Badge tone="outline">{product.category}</Badge>
                  {product.platforms.map((p) => (
                    <Badge key={p}>{p}</Badge>
                  ))}
                </div>
              </div>
              {product.officialUrl ? (
                <Button href={product.officialUrl} external arrow magnetic>
                  {product.officialUrl.includes("play.google.com")
                    ? "View on Google Play"
                    : "Visit the official product"}
                </Button>
              ) : (
                <Badge tone="placeholder">Official product link pending</Badge>
              )}
              {product.isPlaceholder ? <SampleNote /> : null}
            </div>
          }
        >
          <span
            aria-hidden
            className="absolute -top-40 right-0 -z-10 size-[60vw] rounded-full bg-[var(--product-accent)] opacity-15 blur-[140px]"
          />
          {product.cover ? (
            <div className="container-site mt-section-sm">
              <MediaFrame
                media={product.cover}
                ratio="16 / 8"
                reveal="up"
                rounded="rounded-xl"
                priority
                sizes="100vw"
                caption={false}
              />
            </div>
          ) : null}
        </PageHero>

        <Section theme="light" aria-labelledby="about-product">
          <div className="container-site grid gap-12 lg:grid-cols-12">
            <h2 id="about-product" className="text-label-mono text-muted lg:col-span-4">
              About the product
            </h2>
            {product.description.length === 0 ? (
              <dl className="lg:col-span-7" data-product-facts>
                {[
                  ["Area", product.category],
                  ["Platform", product.platforms.join(", ")],
                  ["Status", status.label],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-baseline justify-between gap-6 border-t border-line py-5 last:border-b"
                  >
                    <dt className="text-label-mono text-muted">{k}</dt>
                    <dd className="font-display-normal text-subheading font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            <Reveal stagger className="flex flex-col gap-6 lg:col-span-7">
              {product.description.map((p, i) => (
                <p
                  key={i}
                  className={i === 0 ? "font-display-normal text-heading font-semibold" : "text-lead text-muted"}
                >
                  {p}
                </p>
              ))}
            </Reveal>
          </div>

          {product.features.length ? (
            <div className="container-site mt-section-sm">
              <h2 className="mb-10 text-label-mono text-muted">Features</h2>
              <Reveal as="ol" stagger className="grid gap-x-12 md:grid-cols-2">
                {product.features.map((f, i) => (
                  <li key={i} data-reveal-item className="grid grid-cols-[4rem_1fr] gap-4 border-t border-line py-8">
                    <span aria-hidden className="font-display-condensed text-5xl font-bold text-outline">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display-normal text-subheading font-semibold">{f.title}</h3>
                      <p className="mt-2 text-muted">{f.text}</p>
                    </div>
                  </li>
                ))}
              </Reveal>
            </div>
          ) : null}
        </Section>

        {product.screenshots.length ? (
          <Section theme="dark" aria-labelledby="screens-title" className="overflow-hidden">
            <div className="container-site">
              <SectionHeading eyebrow="Screenshots" id="screens-title" title="Inside the product." size="md" />
              <Gallery
                items={product.screenshots}
                layout="reel"
                label={`${product.name} screenshots`}
                className="mt-14"
              />
            </div>
          </Section>
        ) : null}

        {product.demo ? (
          <Section theme="dark" spacing="none" className="pb-section" aria-labelledby="demo-title">
            <div className="container-site">
              <h2 id="demo-title" className="mb-8 text-label-mono text-muted">
                Product demonstration
              </h2>
              {product.demo.type === "video" ? (
                <video
                  src={product.demo.src}
                  poster={product.demo.poster}
                  controls
                  playsInline
                  preload="none"
                  aria-label={product.demo.alt}
                  className="aspect-video w-full rounded-xl bg-void"
                />
              ) : (
                <MediaFrame
                  media={product.demo}
                  ratio="16 / 9"
                  rounded="rounded-xl"
                  zoom={false}
                  caption={false}
                  sizes="100vw"
                  overlay={
                    <span className="absolute inset-0 grid place-items-center">
                      <span className="flex flex-col items-center gap-4 text-label-mono text-bone">
                        <span className="grid size-20 place-items-center rounded-full surface-glass">
                          <Play className="size-6" />
                        </span>
                        Demonstration video pending
                      </span>
                    </span>
                  }
                />
              )}
            </div>
          </Section>
        ) : null}

        <div className="theme-dark">
          <PrevNext
            label="Product navigation"
            prev={prev && { href: `/products/${prev.slug}`, label: prev.name }}
            next={next && { href: `/products/${next.slug}`, label: next.name }}
            all={{ href: "/products", label: "All products" }}
          />
        </div>
      </div>
    </PageTransition>
  );
}
