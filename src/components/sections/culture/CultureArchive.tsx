"use client";

import Link from "next/link";
import { useState } from "react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { FilterChips } from "@/components/page/FilterChips";
import type { CultureEvent } from "@/lib/content/types";
import { cn } from "@/lib/utils/cn";

const ALL = "All";
const RATIOS = ["4 / 5", "16 / 11", "1 / 1", "3 / 4", "16 / 10", "4 / 5"];

/**
 * Culture archive: year (large numerals) + category filters over a masonry wall of
 * events. Every tile links to the event's own page.
 */
export function CultureArchive({ events, categories }: { events: CultureEvent[]; categories: string[] }) {
  const [category, setCategory] = useState(ALL);
  const [year, setYear] = useState(ALL);
  const years = [...new Set(events.map((e) => e.year))];
  const used = categories.filter((c) => events.some((e) => e.category === c));
  const shown = events.filter(
    (e) => (category === ALL || e.category === category) && (year === ALL || e.year === year),
  );

  return (
    <div>
      <div className="grid gap-10 border-y border-line py-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5" role="group" aria-label="Filter by year">
          <p className="mb-3 text-label-mono text-muted">Year</p>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            {[ALL, ...years].map((y) => (
              <button
                key={y}
                type="button"
                aria-pressed={year === y}
                onClick={() => setYear(y)}
                className={cn(
                  "font-display-condensed text-[clamp(1.75rem,3.6vw,3.25rem)] leading-none font-bold uppercase transition-colors duration-300",
                  year === y ? "text-fg" : "text-fg/30 hover:text-fg/60",
                )}
              >
                {y}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <p className="mb-3 text-label-mono text-muted">Category</p>
          <FilterChips label="Filter by category" options={[ALL, ...used]} value={category} onChange={setCategory} />
        </div>
      </div>

      <p className="mt-6 text-label-mono text-muted" aria-live="polite" data-testid="event-count">
        {String(shown.length).padStart(2, "0")} {shown.length === 1 ? "event" : "events"}
      </p>

      {shown.length ? (
        <ul
          key={`${category}-${year}`}
          className="mt-8 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-10 [&>li]:break-inside-avoid"
        >
          {shown.map((e, i) => (
            <li key={e.slug}>
              <Link href={`/culture/${e.slug}`} data-cursor="View event" className="group block">
                <MediaFrame
                  media={e.cover}
                  // real photographs keep their own shape so nobody is cropped out of a group shot
                  ratio={
                    e.cover.type === "image" && e.cover.width && e.cover.height
                      ? `${e.cover.width} / ${e.cover.height}`
                      : RATIOS[i % RATIOS.length]
                  }
                  rounded="rounded-lg"
                  caption={false}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <span className="mt-4 flex flex-wrap items-center gap-3 text-label-mono text-[0.6rem] text-muted">
                  {e.category}
                  <span aria-hidden className="size-1 rotate-45 bg-current" />
                  {e.dateLabel}
                </span>
                <span className="mt-2 block font-display-normal text-heading font-semibold decoration-2 underline-offset-4 group-hover:underline">
                  {e.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 border-t border-line py-12 text-lead text-muted">No events in this combination yet.</p>
      )}
    </div>
  );
}
