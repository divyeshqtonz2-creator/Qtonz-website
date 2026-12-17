"use client";

import Image from "next/image";
import { useRef } from "react";
import type { MediaItem } from "@/components/media/types";
import { RouteButton } from "@/components/navigation/RouteLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { gsap, useGSAP } from "@/lib/motion/gsap";

/**
 * Section 5 — infrastructure. A pinned scroll scene: a framed office photograph grows
 * until it fills the screen while the heading rises over it, on every screen size. With
 * reduced motion the photograph is simply full-bleed with the text on top.
 * Only approved, public-safe photographs are shown.
 */
export function Infrastructure({ previews }: { previews: MediaItem[] }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const cover = previews.find((m) => m.type === "image");

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", narrow: "(max-width: 767.98px)" }, (ctx) => {
        if (!ctx.conditions?.motion || !stage.current || !frame.current) return;
        // a narrower frame on phones, so the starting photograph is not a sliver
        const start = ctx.conditions.narrow ? "inset(20% 7% 26% 7% round 28px)" : "inset(18% 26% 18% 26% round 40px)";
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage.current,
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.fromTo(frame.current, { clipPath: start }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 }, 0)
          .fromTo(photo.current, { scale: 1.3 }, { scale: 1, duration: 1 }, 0)
          .fromTo(copy.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.45 }, 0.5);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="infrastructure" aria-labelledby="infra-title" className="theme-dark relative bg-void">
      <div ref={stage} className="relative flex min-h-svh items-end overflow-hidden md:items-center">
        {cover && cover.type === "image" ? (
          <div ref={frame} className="absolute inset-0 will-change-[clip-path]">
            <div ref={photo} className="absolute inset-0 will-change-transform">
              <Image src={cover.src} alt={cover.alt} fill sizes="100vw" className="object-cover" />
            </div>
            <span
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.9),rgb(0_0_0/0.35)_55%,rgb(0_0_0/0.55))]"
            />
          </div>
        ) : null}
        <div ref={copy} className="relative z-10 container-site py-section-sm md:text-center">
          <p className="flex items-center gap-3 text-label-mono text-volt md:justify-center">
            <span aria-hidden className="size-1.5 rotate-45 bg-volt" />
            04 - Infrastructure
          </p>
          <h2
            id="infra-title"
            className="mt-6 font-display-wide text-display-lg font-semibold uppercase md:mx-auto md:max-w-[14ch]"
          >
            The spaces behind the work.
          </h2>
          <p className="mt-6 max-w-md text-lead text-fog md:mx-auto">
            The workspaces behind our products and our people.
          </p>
          {cover ? (
            <div className="mt-10 flex md:justify-center">
              <RouteButton href="/infrastructure" label="The infrastructure page" arrow magnetic>
                Explore infrastructure
              </RouteButton>
            </div>
          ) : (
            <EmptyState title="Infrastructure previews are being approved." className="mt-10">
              Images appear here once they are cleared for public use.
            </EmptyState>
          )}
        </div>
      </div>
    </section>
  );
}
