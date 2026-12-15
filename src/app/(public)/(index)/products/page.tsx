import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { PageTransition } from "@/components/motion/PageTransition";
import { ClosingCTA } from "@/components/page/ClosingCTA";
import { DriftRows } from "@/components/page/DriftRow";
import { PageHero } from "@/components/page/PageHero";
import { ProductCatalogue } from "@/components/sections/products/ProductCatalogue";
import { EmptyState } from "@/components/ui/EmptyState";
import { getProducts } from "@/lib/content";
import { FOCUS } from "@/lib/content/company";
import { PRODUCT_SECTIONS } from "@/lib/content/products";
import { pageMetadata } from "@/lib/seo/site";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description: "Mobile applications and games designed, built and owned by Qtonz.",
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
        intro={`Designed, built and owned by Qtonz. ${FOCUS}`}
        className="bg-aurora"
        aside={
          <p
            className="font-display-condensed text-[clamp(4rem,10vw,9rem)] leading-none font-bold text-outline"
            aria-hidden
          >
            {String(products.length).padStart(2, "0")}
          </p>
        }
      >
        <DriftRows
          className="mt-section-sm"
          images={products.flatMap((p) => (p.logo?.type === "image" ? [p.logo.src] : []))}
        />
      </PageHero>
      <Section theme="dark" spacing="none" className="pb-section" aria-labelledby="page-title">
        <div className="container-site">
          {products.length ? (
            <ProductCatalogue
              sections={[...new Set([...PRODUCT_SECTIONS, ...products.map((p) => p.category)])]}
              products={products.map((p) => ({
                slug: p.slug,
                name: p.name,
                summary: p.tagline,
                section: p.category,
                icon: p.logo?.type === "image" ? p.logo.src : undefined,
              }))}
            />
          ) : (
            <EmptyState title="The product catalogue is being prepared.">
              Qtonz products appear here as soon as they are published.
            </EmptyState>
          )}
        </div>
      </Section>
      <ClosingCTA
        eyebrow="Talk to us"
        title="Ideas become products."
        action="Contact Qtonz"
        band="Ideas become products"
      />
    </PageTransition>
  );
}
