"use client";

import { useRef } from "react";
import { Badge } from "@/components/ui/Badge";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import type { MilestonePreview } from "@/lib/content/home";

/**
 * Section 9 (interactive part) — the company journey as a timeline.
 *  - With motion (every screen size): the section pins and vertical scroll drives the
 *    track sideways while the line draws itself.
 *  - Reduced motion: nothing is pinned; the track scrolls sideways natively.
 */
export function JourneyTimeline({ milestones }: { milestones: MilestonePreview[] }) {
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const t = track.current;
        const v = viewport.current;
        if (!t || !v || !root.current) return;
        const distance = () => Math.max(0, t.scrollWidth - v.clientWidth);
        gsap.set(v, { overflowX: "hidden" });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "center center",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(t, { x: () => -distance() }, 0).fromTo(line.current, { scaleX: 0 }, { scaleX: 1 }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} data-journey="">
      <p
        aria-hidden
        className="container-site mb-8 flex items-center justify-between text-label-mono text-muted lg:mb-12"
      >
        <span>Company journey</span>
        <span className="flex items-center gap-3">
          Keep scrolling <span className="h-px w-12 bg-volt" />
        </span>
      </p>
      <div ref={viewport} className="[scrollbar-width:thin] overflow-x-auto">
        <ol ref={track} className="relative flex w-max flex-row px-gutter pt-10 pr-[12vw] lg:pr-[30vw]">
          <span ref={line} aria-hidden className="absolute top-10 right-0 left-0 h-px origin-left bg-volt/60" />
          {milestones.map((m, i) => (
            <li
              key={i}
              className="relative w-[78vw] max-w-[30rem] pt-10 pr-8 sm:w-[48vw] lg:w-[30vw] lg:pt-12 lg:pr-12"
            >
              <span aria-hidden className="absolute -top-1.5 left-0 size-3 rotate-45 rounded-[2px] bg-volt" />
              <p className="text-label-mono text-volt">{m.period}</p>
              <h3 className="mt-3 font-display-normal text-[clamp(1.75rem,2.8vw,3.25rem)] leading-none font-semibold tracking-[-0.03em] uppercase">
                {m.title}
              </h3>
              <p className="mt-4 max-w-sm text-muted">{m.text}</p>
              {m.isPlaceholder ? (
                <Badge tone="placeholder" className="mt-5">
                  Placeholder
                </Badge>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
