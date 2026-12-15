"use client";

import { useState } from "react";
import { Lightbox } from "@/components/media/Lightbox";
import { MediaFrame } from "@/components/media/MediaFrame";
import type { MediaItem } from "@/components/media/types";
import { Reveal } from "@/components/motion/Reveal";
import { Plus } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

type Layout = "mosaic" | "masonry" | "reel";

/** Asymmetric mosaic rhythm (repeats every 6 items) — avoids uniform card grids. */
const MOSAIC = [
  "col-span-2 md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-4 md:translate-y-12",
  "md:col-span-4",
];
const MOSAIC_RATIO = ["4 / 5", "16 / 10", "16 / 10", "1 / 1", "3 / 4", "1 / 1"];
const MASONRY_RATIO = ["3 / 4", "4 / 3", "1 / 1", "4 / 5", "16 / 10", "3 / 4"];

/**
 * Culture / infrastructure gallery with three compositions. Every item is a real
 * <button> that opens the full-screen Lightbox at that index.
 */
export function Gallery({
  items,
  layout = "mosaic",
  label = "Gallery",
  natural = false,
  className,
}: {
  items: MediaItem[];
  layout?: Layout;
  label?: string;
  /** Masonry only: keep each photograph's own shape instead of cropping it. */
  natural?: boolean;
  className?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);

  const tile = (m: MediaItem, i: number, ratio: string) => (
    <button
      type="button"
      onClick={() => setIndex(i)}
      data-cursor="Open"
      aria-label={`Open ${m.alt} in full screen`}
      className="group/tile relative block w-full text-left"
    >
      <MediaFrame
        media={m}
        ratio={ratio}
        caption={false}
        overlay={
          <span className="pointer-events-none absolute right-3 bottom-3 grid size-10 scale-75 place-items-center rounded-full bg-bone text-ink opacity-0 transition-all duration-500 ease-expo group-hover/tile:scale-100 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100">
            <Plus />
          </span>
        }
      />
      {m.caption ? <span className="mt-3 block text-sm text-muted">{m.caption}</span> : null}
    </button>
  );

  return (
    <div className={className}>
      {layout === "mosaic" ? (
        <Reveal stagger className="grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
          {items.map((m, i) => (
            <div key={i} data-reveal-item className={cn(MOSAIC[i % MOSAIC.length])}>
              {tile(m, i, MOSAIC_RATIO[i % MOSAIC_RATIO.length]!)}
            </div>
          ))}
        </Reveal>
      ) : layout === "masonry" ? (
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {items.map((m, i) => (
            <div key={i}>
              {tile(
                m,
                i,
                natural && m.type === "image" && m.width && m.height
                  ? `${m.width} / ${m.height}`
                  : MASONRY_RATIO[i % MASONRY_RATIO.length]!,
              )}
            </div>
          ))}
        </div>
      ) : (
        <div
          role="region"
          aria-label={`${label} (scroll horizontally)`}
          tabIndex={0}
          className="-mx-gutter flex snap-x snap-mandatory [scrollbar-width:thin] gap-5 overflow-x-auto px-gutter pb-4"
        >
          {items.map((m, i) => (
            <div key={i} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[32vw]">
              {tile(m, i, i % 2 ? "4 / 5" : "3 / 4")}
            </div>
          ))}
        </div>
      )}
      <Lightbox items={items} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} label={label} />
    </div>
  );
}
