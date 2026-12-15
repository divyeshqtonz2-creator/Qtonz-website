"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FilterChips } from "@/components/page/FilterChips";
import { ArrowUpRight } from "@/components/ui/icons";

const ALL = "All";

export interface ProductCard {
  slug: string;
  name: string;
  summary: string;
  section: string;
  icon?: string;
}

/**
 * Product listing in the two areas Qtonz works in (mobile applications and games).
 * A section filter sits above icon tiles; every tile opens the product's own page.
 */
export function ProductCatalogue({ products, sections }: { products: ProductCard[]; sections: string[] }) {
  const [section, setSection] = useState(ALL);
  const used = sections.filter((s) => products.some((p) => p.section === s));
  const groups = used.filter((s) => section === ALL || s === section);
  const count = products.filter((p) => section === ALL || p.section === section).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-6 border-y border-line py-6">
        <FilterChips label="Filter by section" options={[ALL, ...used]} value={section} onChange={setSection} />
        <p className="text-label-mono text-muted" aria-live="polite" data-testid="product-count">
          {String(count).padStart(2, "0")} {count === 1 ? "product" : "products"}
        </p>
      </div>
      {groups.map((g) => {
        const items = products.filter((p) => p.section === g);
        return (
          <section key={g} aria-label={g} className="pt-section-sm" data-product-section={g}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display-wide text-display-md font-semibold uppercase">{g}</h2>
              <p aria-hidden className="font-display-condensed text-6xl leading-none font-bold text-outline">
                {String(items.length).padStart(2, "0")}
              </p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    data-cursor="View product"
                    className="group flex h-full min-w-0 items-start gap-4 rounded-2xl border border-line bg-raised/40 p-4 transition-[translate,border-color,background-color,box-shadow] duration-500 ease-expo hover:-translate-y-1 hover:border-volt/60 hover:bg-raised hover:shadow-[0_18px_50px_-18px_rgb(255_106_0/0.55)]"
                  >
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-raised transition-transform duration-500 ease-expo group-hover:scale-105 group-hover:-rotate-6">
                      {p.icon ? <Image src={p.icon} alt="" fill sizes="64px" className="object-cover" /> : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2">
                        <span className="font-display-normal text-base leading-snug font-semibold">{p.name}</span>
                        <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
                      </span>
                      <span className="mt-1.5 line-clamp-2 block text-sm text-muted">{p.summary}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
