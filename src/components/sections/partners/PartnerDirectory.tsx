"use client";

import { useState } from "react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { FilterChips } from "@/components/page/FilterChips";
import { Badge } from "@/components/ui/Badge";
import { TextLink } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/icons";
import type { Partner } from "@/lib/content/types";
import { cn } from "@/lib/utils/cn";

const ALL = "All";

/**
 * Partner showcase: category filter + wide editorial rows. Each row carries the logo
 * (or a reserved slot), the relationship description, its category and the official
 * link. Rows lift and the logo tile turns into the diamond on hover.
 */
export function PartnerDirectory({ partners }: { partners: Partner[] }) {
  const [category, setCategory] = useState(ALL);
  const categories = [...new Set(partners.map((p) => p.category))];
  const shown = partners.filter((p) => category === ALL || p.category === category);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-6 border-y border-line py-6">
        <FilterChips
          label="Filter by category"
          options={[ALL, ...categories]}
          value={category}
          onChange={setCategory}
        />
        <p className="text-label-mono text-muted" aria-live="polite" data-testid="partner-count">
          {String(shown.length).padStart(2, "0")} {shown.length === 1 ? "partner" : "partners"}
        </p>
      </div>
      <ul>
        {shown.map((p, i) => (
          <li
            key={p.slug}
            className="group grid items-center gap-6 border-b border-line py-8 transition-[padding] duration-500 ease-expo md:grid-cols-12 md:py-10 md:hover:px-4"
          >
            <span className="text-label-mono text-muted md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
            <div className="flex items-center gap-5 md:col-span-4">
              <span
                className={cn(
                  "grid size-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-raised transition-transform duration-700 ease-expo group-hover:rotate-45",
                  p.logo ? "shadow-e2" : "border border-dashed border-fg/35",
                )}
              >
                {p.logo ? (
                  <MediaFrame media={p.logo} ratio="1 / 1" zoom={false} caption={false} rounded="" className="w-full" />
                ) : (
                  <span className="font-display-wide text-2xl font-semibold text-muted transition-transform duration-700 ease-expo group-hover:-rotate-45">
                    {p.isPlaceholder ? "·" : p.name.charAt(0)}
                  </span>
                )}
              </span>
              <h2 className="font-display-normal text-heading font-semibold">{p.name}</h2>
            </div>
            <p className="text-muted md:col-span-4">{p.description}</p>
            <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
              <Badge tone="outline">{p.category}</Badge>
              {p.isPlaceholder ? (
                <Badge tone="placeholder">Reserved · placeholder</Badge>
              ) : (
                <Badge tone="live">Official</Badge>
              )}
              {p.url ? (
                <TextLink href={p.url} external className="ml-2">
                  Official site <ArrowUpRight className="size-4" />
                </TextLink>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
