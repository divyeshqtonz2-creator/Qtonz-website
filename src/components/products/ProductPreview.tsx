import type { CSSProperties, ReactNode } from "react";
import { MediaFrame } from "@/components/media/MediaFrame";
import type { MediaItem } from "@/components/media/types";
import { KineticHover } from "@/components/motion/KineticHover";
import { RouteButton, RouteLink } from "@/components/navigation/RouteLink";
import { Badge, PRODUCT_STATUS_BADGE } from "@/components/ui/Badge";
import { ArrowUpRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

export interface ProductPreviewData {
  name: string;
  tagline?: string;
  category?: string;
  platforms?: string[];
  status: keyof typeof PRODUCT_STATUS_BADGE;
  accent?: string;
  media: MediaItem;
  href?: string;
  isPlaceholder?: boolean;
}

/**
 * Product preview in two compositions:
 *  - "row": editorial index line — hover floods the row with the product accent and
 *    slides its visual in (desktop); visual is always visible on touch.
 *  - "feature": large split showcase, visual dominant.
 * Each product carries its own accent colour (CMS-editable) for a distinct identity.
 */
export function ProductPreview({
  product,
  index,
  variant = "row",
}: {
  product: ProductPreviewData;
  index: number;
  variant?: "row" | "feature";
}) {
  const status = PRODUCT_STATUS_BADGE[product.status];
  const accent = { "--product-accent": product.accent ?? "var(--color-volt)" } as CSSProperties;
  const num = String(index + 1).padStart(2, "0");
  const wrap = (children: ReactNode, className: string) =>
    product.href ? (
      <RouteLink href={product.href} label={product.name} className={className} cursor="View product" style={accent}>
        {children}
      </RouteLink>
    ) : (
      <div className={className} style={accent}>
        {children}
      </div>
    );

  const meta = (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone={status.tone}>{status.label}</Badge>
      {product.category ? <Badge tone="outline">{product.category}</Badge> : null}
      {product.platforms?.map((p) => (
        <Badge key={p} tone="neutral">
          {p}
        </Badge>
      ))}
      {product.isPlaceholder ? <Badge tone="placeholder">Sample data</Badge> : null}
    </div>
  );

  if (variant === "feature") {
    return (
      <article className="grid items-center gap-10 lg:grid-cols-12">
        {wrap(
          <>
            <MediaFrame media={product.media} ratio="16 / 11" reveal="diamond" rounded="rounded-xl" />
            <span
              aria-hidden
              className="absolute -inset-px -z-10 rounded-xl bg-[var(--product-accent)] opacity-0 blur-3xl transition-opacity duration-700 group-hover/product:opacity-25"
            />
          </>,
          "group/product relative block w-full lg:col-span-7",
        )}
        <div className="flex flex-col gap-6 lg:col-span-5" style={accent}>
          <span className="text-label-mono text-muted">Product {num}</span>
          <h3 className="font-display-wide text-display-md font-semibold uppercase">{product.name}</h3>
          {product.tagline ? <p className="max-w-md text-lead text-muted">{product.tagline}</p> : null}
          {meta}
          <span aria-hidden className="h-1 w-16 rounded-full bg-[var(--product-accent)]" />
          {product.href ? (
            <div>
              <RouteButton href={product.href} label={product.name} variant="secondary" arrow>
                View product
              </RouteButton>
            </div>
          ) : null}
        </div>
      </article>
    );
  }

  return wrap(
    <>
      <span
        aria-hidden
        className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[var(--product-accent)] opacity-[0.08] transition-transform duration-700 ease-expo group-hover/product:scale-y-100"
      />
      <div className="grid items-center gap-6 md:grid-cols-12">
        <span aria-hidden className="font-display-condensed text-6xl font-bold text-outline md:col-span-1 md:text-7xl">
          {num}
        </span>
        <div className="flex flex-col gap-4 md:col-span-6">
          <h3 className="font-display-wide text-heading font-semibold uppercase md:text-[clamp(2rem,3.4vw,3.5rem)]">
            <KineticHover text={product.name} />
          </h3>
          {product.tagline ? <p className="max-w-lg text-muted">{product.tagline}</p> : null}
        </div>
        <div className="md:col-span-3">{meta}</div>
        <div className="relative max-md:w-2/5 md:col-span-2">
          <div className="transition-all duration-700 ease-expo md:translate-x-6 md:-rotate-3 md:opacity-0 md:group-hover/product:translate-x-0 md:group-hover/product:rotate-0 md:group-hover/product:opacity-100">
            <MediaFrame media={product.media} ratio="4 / 5" caption={false} rounded="rounded-lg" sizes="20vw" />
          </div>
          {product.href ? (
            <ArrowUpRight
              className={cn(
                "absolute top-0 right-0 hidden size-6 text-[var(--product-accent)] transition-transform duration-500 group-hover/product:translate-x-1 group-hover/product:-translate-y-1 md:block",
              )}
            />
          ) : null}
        </div>
      </div>
    </>,
    "group/product relative block w-full border-t border-line py-8 md:py-10",
  );
}
