import { Section } from "@/components/layout/Section";
import { RouteButton } from "@/components/navigation/RouteLink";
import { ProductPreview, type ProductPreviewData } from "@/components/products/ProductPreview";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Section 3 — Qtonz-owned products. The first record gets the large feature
 * presentation, the rest form an editorial index with hover previews.
 */
export function Products({ products }: { products: ProductPreviewData[] }) {
  const [lead, ...rest] = products;
  return (
    <Section id="products" theme="dark" aria-labelledby="products-title" className="bg-aurora">
      <div className="container-site">
        <SectionHeading
          index="02"
          eyebrow="Products"
          id="products-title"
          title="Products we own."
          layout="split"
          intro="Designed, built and owned by Qtonz. Only our own products belong here."
        />
        {lead ? (
          <>
            <div className="mt-section-sm">
              <ProductPreview product={lead} index={0} variant="feature" />
            </div>
            <div className="mt-section-sm border-b border-line">
              {rest.map((p, i) => (
                <ProductPreview key={p.name} product={p} index={i + 1} />
              ))}
            </div>
          </>
        ) : (
          <EmptyState title="The product showcase is being prepared." className="mt-16">
            Qtonz products appear here as soon as they are published.
          </EmptyState>
        )}
        <div className="mt-14 flex justify-end">
          <RouteButton href="/products" label="The products page" arrow magnetic size="lg">
            All products
          </RouteButton>
        </div>
      </div>
    </Section>
  );
}
