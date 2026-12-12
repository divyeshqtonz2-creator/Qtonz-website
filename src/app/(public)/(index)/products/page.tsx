import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Marquee } from "@/components/motion/Marquee";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageHero } from "@/components/page/PageHero";
import { ProductCatalogue } from "@/components/sections/products/ProductCatalogue";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Diamond } from "@/components/ui/icons";
import { getProducts } from "@/lib/content";
import { toProductPreview } from "@/lib/content/home";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description: "Products designed, built and owned by Qtonz.",
  path: "/products",
});

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <PageTransition>
      <PageHero
        index="01"
        eyebrow="Products"
        title="Products we own."
        intro="Designed, built and owned by Qtonz. Only our own products are listed here."
        className="bg-aurora"
        aside={
          <p
            className="font-display-condensed text-[clamp(4rem,10vw,9rem)] leading-none font-bold text-outline"
            aria-hidden
          >
            {String(products.length).padStart(2, "0")}
          </p>
        }
      />
      <Section theme="dark" spacing="none" className="pb-section" aria-labelledby="page-title">
        <div className="container-site">
          {products.length ? (
            <ProductCatalogue products={products.map(toProductPreview)} />
          ) : (
            <EmptyState title="The product catalogue is being prepared.">
              Qtonz products appear here as soon as they are published.
            </EmptyState>
          )}
        </div>
      </Section>
      <section className="theme-light border-t border-line py-section-sm" aria-label="Talk to us about a product">
        <Marquee duration={36} className="opacity-10" reverse>
          <span
            aria-hidden
            className="flex items-center gap-10 pr-10 font-display-wide text-display-lg font-bold uppercase"
          >
            Ideas become products <Diamond className="size-8" />
          </span>
        </Marquee>
        <div className="container-site -mt-6 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-md text-lead text-muted">Want to know more about a Qtonz product?</p>
          <Button href="/contact" variant="inverse" arrow magnetic size="lg">
            Contact Qtonz
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
