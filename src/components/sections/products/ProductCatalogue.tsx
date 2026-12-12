"use client";

import { useState } from "react";
import { FilterChips } from "@/components/page/FilterChips";
import { ProductPreview, type ProductPreviewData } from "@/components/products/ProductPreview";
import { PRODUCT_STATUS_BADGE } from "@/components/ui/Badge";

const ALL = "All";

/**
 * Product listing: status filter + an alternating rhythm of large feature
 * presentations and editorial index rows (never a uniform card grid).
 */
export function ProductCatalogue({ products }: { products: ProductPreviewData[] }) {
  const [status, setStatus] = useState(ALL);
  const labels = [...new Set(products.map((p) => PRODUCT_STATUS_BADGE[p.status].label))];
  const shown = products.filter((p) => status === ALL || PRODUCT_STATUS_BADGE[p.status].label === status);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-6 border-y border-line py-6">
        <FilterChips label="Filter by status" options={[ALL, ...labels]} value={status} onChange={setStatus} />
        <p className="text-label-mono text-muted" aria-live="polite" data-testid="product-count">
          {String(shown.length).padStart(2, "0")} {shown.length === 1 ? "product" : "products"}
        </p>
      </div>
      <div key={status}>
        {shown.map((p, i) =>
          i % 3 === 0 ? (
            <div key={p.name} className="border-b border-line py-section-sm first:pt-16">
              <ProductPreview product={p} index={i} variant="feature" />
            </div>
          ) : (
            <ProductPreview key={p.name} product={p} index={i} />
          ),
        )}
      </div>
    </div>
  );
}
