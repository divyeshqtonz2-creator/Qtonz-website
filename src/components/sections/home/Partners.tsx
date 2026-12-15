"use client";

import { useState } from "react";
import { MediaFrame } from "@/components/media/MediaFrame";
import { RouteButton } from "@/components/navigation/RouteLink";
import { Logo } from "@/components/shared/Logo";
import { Badge } from "@/components/ui/Badge";
import type { PartnerSlot } from "@/lib/content/home";
import { cn } from "@/lib/utils/cn";

/** Diamond lattice around the Qtonz mark (percent coordinates inside a square stage). */
const SLOTS: Array<[number, number]> = [
  [50, 14],
  [86, 50],
  [50, 86],
  [14, 50],
  [29, 29],
  [71, 29],
  [71, 71],
  [29, 71],
];

/**
 * Section 4 (interactive part) — partners arranged as nodes around Qtonz. Hover, focus
 * or tap a node to read it. Only verified partners with approved logos are ever shown
 * as real entries; in preview the slots are visibly reserved placeholders.
 */
export function PartnerConstellation({ partners, showLink = true }: { partners: PartnerSlot[]; showLink?: boolean }) {
  const [active, setActive] = useState<number | null>(null);
  const shown = partners.slice(0, SLOTS.length);
  const current = active === null ? null : shown[active];

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="order-2 lg:order-1 lg:col-span-4" aria-live="polite">
        <p className="text-label-mono text-muted">
          {current
            ? `Node ${String((active ?? 0) + 1).padStart(2, "0")}`
            : `${shown.length} ${shown.length === 1 ? "partner" : "nodes"}`}
        </p>
        <p className="mt-3 min-h-[2.4em] font-display-normal text-heading font-semibold">
          {current ? current.name : shown.length === 1 ? shown[0]!.name : "Select a node"}
        </p>
        <div className="mt-4 flex min-h-7 flex-wrap gap-2">
          {(current ?? (shown.length === 1 ? shown[0] : null)) ? (
            (current ?? shown[0])!.isPlaceholder ? (
              <Badge tone="placeholder">Reserved · placeholder</Badge>
            ) : (
              <Badge tone="live">Verified official partner</Badge>
            )
          ) : null}
        </div>
        <p className="mt-5 max-w-sm text-muted">Only official partners of Qtonz are shown here.</p>
        {showLink ? (
          <div className="mt-8">
            <RouteButton href="/partners" label="The partners page" variant="secondary" arrow>
              All partners
            </RouteButton>
          </div>
        ) : null}
      </div>

      <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
        <div className="relative mx-auto aspect-square w-full max-w-[40rem]" onPointerLeave={() => setActive(null)}>
          <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full">
            <rect
              x="24.5"
              y="24.5"
              width="51"
              height="51"
              rx="5"
              transform="rotate(45 50 50)"
              fill="none"
              stroke="var(--env-line)"
              strokeWidth="0.25"
            />
            {shown.map((_, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={SLOTS[i]![0]}
                y2={SLOTS[i]![1]}
                stroke={active === i ? "var(--color-pulse)" : "var(--env-line)"}
                strokeWidth={active === i ? 0.5 : 0.25}
                className="transition-all duration-500"
              />
            ))}
          </svg>
          <div className="absolute top-1/2 left-1/2 grid size-[22%] -translate-1/2 place-items-center rounded-full bg-ink text-bone shadow-e3">
            <Logo variant="mark" className="h-1/2" label="Qtonz" />
          </div>
          {shown.map((p, i) => (
            <button
              key={i}
              type="button"
              aria-label={p.isPlaceholder ? `${p.name} (placeholder)` : p.name}
              aria-pressed={active === i}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{ left: `${SLOTS[i]![0]}%`, top: `${SLOTS[i]![1]}%` }}
              className={cn(
                "group absolute grid size-[17%] -translate-1/2 rotate-45 place-items-center overflow-hidden rounded-[18%] transition-all duration-500 ease-expo",
                p.isPlaceholder
                  ? "border border-dashed border-fg/35 bg-raised"
                  : "border border-volt/60 bg-raised shadow-glow-volt",
                active === i && "scale-115 border-solid border-pulse shadow-e3",
                active !== null && active !== i && "opacity-45",
              )}
            >
              <span className="-rotate-45">
                {p.logo && !p.isPlaceholder ? (
                  <MediaFrame media={p.logo} ratio="1 / 1" zoom={false} caption={false} rounded="" className="w-14" />
                ) : p.isPlaceholder ? (
                  <span className="text-label-mono text-[0.6rem] text-muted group-hover:text-fg">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                ) : (
                  <span className="font-display-normal text-[clamp(0.7rem,1.5vw,1.05rem)] font-semibold">{p.name}</span>
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
