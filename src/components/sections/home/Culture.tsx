"use client";

import { useState } from "react";
import { Gallery } from "@/components/media/Gallery";
import type { CultureEventPreview } from "@/lib/content/home";
import { cn } from "@/lib/utils/cn";

const ALL = "All";

/**
 * Section 6 (interactive part) — explore moments by category and by year. Both filters
 * are real controls; the mosaic re-composes on every change and each tile opens the
 * full-screen lightbox.
 */
export function CultureExplorer({
  categories,
  years,
  events,
}: {
  categories: string[];
  years: string[];
  events: CultureEventPreview[];
}) {
  const [category, setCategory] = useState(ALL);
  const [year, setYear] = useState(ALL);
  // only offer categories that actually have moments
  const usedCategories = categories.filter((c) => events.some((e) => e.category === c));
  const filtered = events.filter(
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
                  year === y ? "text-fg" : "text-fg/25 hover:text-fg/60",
                )}
              >
                {y}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7" role="group" aria-label="Filter by category">
          <p className="mb-3 text-label-mono text-muted">Category</p>
          <div className="flex flex-wrap gap-2">
            {[ALL, ...usedCategories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "h-9 rounded-full border px-4 text-sm transition-colors duration-300",
                  category === c ? "border-fg bg-fg text-bg" : "border-line text-fg hover:border-fg",
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-label-mono text-muted" aria-live="polite" data-testid="culture-count">
        {String(filtered.length).padStart(2, "0")} {filtered.length === 1 ? "moment" : "moments"}
      </p>

      {filtered.length ? (
        <Gallery
          key={`${category}-${year}`}
          items={filtered.slice(0, 6).map((e) => e.media)}
          layout="mosaic"
          label="Life at Qtonz"
          className="mt-8 md:pb-12"
        />
      ) : (
        <p className="mt-8 border-t border-line py-12 text-lead text-muted">No moments in this combination yet.</p>
      )}
    </div>
  );
}
