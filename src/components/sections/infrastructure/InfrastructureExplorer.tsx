"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Lightbox } from "@/components/media/Lightbox";
import { MediaFrame } from "@/components/media/MediaFrame";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Plus } from "@/components/ui/icons";
import type { InfrastructureArea } from "@/lib/content/types";
import { cn } from "@/lib/utils/cn";

/** Abstract diamond lattice — a visual index of the areas, NOT a floor plan or network diagram. */
const MAP: Array<[number, number]> = [
  [50, 22],
  [26, 52],
  [74, 52],
  [50, 82],
  [26, 82],
  [74, 82],
];

function PhotoViewer({ area }: { area: InfrastructureArea }) {
  const [photo, setPhoto] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const media = area.media;
  const current = media[photo]!;
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(photo)}
        data-cursor="Open"
        aria-label={`Open ${current.alt} in full screen`}
        className="group/tile relative block w-full"
      >
        <MediaFrame
          key={photo}
          media={current}
          ratio="16 / 10"
          reveal="up"
          rounded="rounded-xl"
          caption={false}
          sizes="(min-width: 1024px) 60vw, 100vw"
          overlay={
            <span className="pointer-events-none absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-bone text-ink opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100">
              <Plus />
            </span>
          }
        />
      </button>
      <p className="mt-4 flex items-baseline justify-between gap-6 text-sm text-muted">
        <span data-testid="infra-caption">{current.caption ?? current.alt}</span>
        <span className="text-label-mono tabular-nums">
          {String(photo + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}
        </span>
      </p>
      <ul
        className="mt-5 flex [scrollbar-width:thin] gap-3 overflow-x-auto p-1 pb-2"
        aria-label={`${area.name} photographs`}
      >
        {media.map((m, i) => (
          <li key={i} className="w-24 shrink-0 md:w-28">
            <button
              type="button"
              onClick={() => setPhoto(i)}
              aria-label={`Show ${m.alt}`}
              aria-current={photo === i}
              className={cn(
                "block w-full overflow-hidden rounded-md transition-opacity duration-300",
                photo === i ? "ring-2 ring-volt" : "opacity-55 hover:opacity-100",
              )}
            >
              <MediaFrame media={m} ratio="4 / 3" zoom={false} caption={false} rounded="" sizes="120px" />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={media} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} label={area.name} />
    </div>
  );
}

/**
 * Interactive infrastructure explorer: the areas as tabs (arrow keys move between
 * them) with an abstract diamond index and a photo viewer per area. Shows approved
 * photographs only — no technical, network or security details.
 */
export function InfrastructureExplorer({ areas }: { areas: InfrastructureArea[] }) {
  const firstReady = Math.max(
    0,
    areas.findIndex((a) => !a.pending),
  );
  const [active, setActive] = useState(firstReady);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  // fall back to the first area if the list shrinks while a later tab is selected
  const area = areas[active] ?? areas[0]!;

  const onKey = (e: KeyboardEvent) => {
    const delta =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    const next =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? areas.length - 1
          : delta
            ? (active + delta + areas.length) % areas.length
            : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-4">
        <div role="tablist" aria-label="Infrastructure areas" aria-orientation="vertical" onKeyDown={onKey}>
          {areas.map((a, i) => (
            <button
              key={a.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`infra-tab-${a.slug}`}
              aria-selected={active === i}
              aria-controls="infra-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "group flex w-full items-center gap-4 border-t border-line py-5 text-left transition-colors duration-300 last:border-b",
                active === i ? "text-fg" : "text-muted hover:text-fg",
              )}
            >
              <span className="text-label-mono text-[0.62rem]">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-display-normal text-subheading font-semibold">{a.name}</span>
              <span
                aria-hidden
                className={cn(
                  "size-2.5 rotate-45 rounded-[1px] transition-all duration-300",
                  active === i ? "scale-125 bg-volt" : a.pending ? "border border-current" : "bg-current",
                )}
              />
            </button>
          ))}
        </div>

        <div aria-hidden className="relative mx-auto mt-12 hidden aspect-[5/4] max-w-[18rem] lg:block">
          {areas.map((a, i) => (
            <div
              key={a.slug}
              onClick={() => setActive(i)}
              style={{ left: `${MAP[i]![0]}%`, top: `${MAP[i]![1]}%` }}
              className={cn(
                "absolute grid size-[30%] -translate-1/2 rotate-45 cursor-pointer place-items-center rounded-[16%] border transition-all duration-500 ease-expo",
                active === i
                  ? "scale-110 border-volt bg-volt/15"
                  : a.pending
                    ? "border-dashed border-line"
                    : "border-line surface-metal",
              )}
            >
              <span className="-rotate-45 text-label-mono text-[0.6rem]">{String(i + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 hidden text-center text-label-mono text-[0.55rem] text-muted lg:block">
          Visual index · not a floor plan
        </p>
      </div>

      <div
        role="tabpanel"
        id="infra-panel"
        aria-labelledby={`infra-tab-${area.slug}`}
        tabIndex={0}
        className="min-w-0 outline-offset-8 lg:col-span-8"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="font-display-wide text-display-md font-semibold uppercase">{area.name}</h3>
            <p className="mt-3 max-w-xl text-lead text-muted">{area.summary}</p>
          </div>
          {area.pending ? (
            <Badge tone="placeholder">Pending approval</Badge>
          ) : (
            <Badge tone="outline">{area.media.length} photographs</Badge>
          )}
        </div>
        {area.media.length ? (
          <PhotoViewer key={area.slug} area={area} />
        ) : (
          <EmptyState title="Nothing to show for this area yet.">
            Only approved, public-safe photographs are published. They will appear here once cleared.
          </EmptyState>
        )}
      </div>
    </div>
  );
}
