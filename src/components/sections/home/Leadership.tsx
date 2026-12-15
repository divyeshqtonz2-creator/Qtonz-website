"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { KineticText } from "@/components/motion/KineticText";
import { PlaceholderArt } from "@/components/media/PlaceholderArt";
import type { MediaItem } from "@/components/media/types";
import { RouteButton, RouteLink } from "@/components/navigation/RouteLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArrowUpRight } from "@/components/ui/icons";
import type { LeaderPreview } from "@/lib/content/home";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion/gsap";
import { cn } from "@/lib/utils/cn";

function Portrait({ media, sizes, className }: { media: MediaItem; sizes: string; className?: string }) {
  if (media.type === "image")
    return (
      <Image src={media.src} alt={media.alt} fill sizes={sizes} className={cn("object-cover object-top", className)} />
    );
  if (media.type === "placeholder") return <PlaceholderArt seed={media.seed} className="absolute inset-0 size-full" />;
  return null;
}

/**
 * Section 7 — board and senior leadership as a scroll-driven roster. On large screens
 * the names run down the left in giant type while one tall portrait stays in view on the
 * right and changes to whoever is in focus (by scrolling, hovering or keyboard focus).
 * On phones each person is a full portrait card. Approved photographs only.
 */
export function Leadership({
  leaders,
  id = "leadership",
  eyebrow = "06 — Leadership",
  heading = "The people behind the vision.",
  showLink = true,
}: {
  leaders: LeaderPreview[];
  id?: string;
  eyebrow?: string;
  heading?: string;
  /** The link to the leadership page (off on that page itself). */
  showLink?: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const current = leaders[active] ?? leaders[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-leader-row]").forEach((row, i) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => {
              if (self.isActive) setActive(i);
            },
          });
        });
      });
    },
    { scope: root, dependencies: [leaders.length] },
  );

  return (
    <section
      ref={root}
      id={id}
      aria-labelledby={`${id}-title`}
      className="theme-dark relative isolate bg-void py-section"
    >
      <div className="container-site">
        <p className="flex items-center gap-3 text-label-mono text-volt">
          <span aria-hidden className="size-1.5 rotate-45 bg-volt" />
          {eyebrow}
        </p>
        <KineticText
          as="h2"
          id={`${id}-title`}
          splitBy="lines"
          className="mt-6 max-w-[14ch] font-display-wide text-display-lg font-semibold uppercase"
        >
          {heading}
        </KineticText>

        {leaders.length && current ? (
          <div className="mt-section-sm grid gap-10 lg:grid-cols-12">
            <ul aria-label="Leadership" className="flex flex-col gap-10 lg:col-span-7 lg:gap-0">
              {leaders.map((l, i) => (
                <li
                  key={l.href}
                  data-leader-row
                  data-active={active === i}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="lg:flex lg:min-h-[44vh] lg:items-center lg:border-t lg:border-line"
                >
                  <RouteLink
                    href={l.href}
                    label="The leadership page"
                    cursor="View profile"
                    className="group block w-full text-left"
                  >
                    <span className="relative mb-6 block aspect-[4/5] overflow-hidden rounded-3xl bg-raised lg:hidden">
                      <Portrait media={l.photo} sizes="92vw" />
                      <span
                        aria-hidden
                        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.75),transparent_45%)]"
                      />
                    </span>
                    <span
                      className={cn(
                        "block transition-[opacity,translate] duration-700 ease-expo",
                        active === i ? "lg:translate-x-6" : "lg:opacity-25",
                      )}
                    >
                      <span
                        className={cn(
                          "block text-label-mono transition-colors duration-500",
                          active === i ? "text-volt" : "text-volt lg:text-muted",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-3 block font-display-wide text-[clamp(2.1rem,4.6vw,5rem)] leading-[0.92] font-semibold tracking-[-0.03em] uppercase">
                        {l.name}
                      </span>
                      <span className="mt-4 flex items-center gap-3 text-lead text-muted">
                        {l.role}
                        <ArrowUpRight className="size-4 text-volt transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </span>
                  </RouteLink>
                </li>
              ))}
            </ul>

            {/* one portrait stays in view and follows the roster (large screens) */}
            <div aria-hidden className="hidden lg:col-span-5 lg:block">
              <div className="sticky top-[13vh] h-[74vh]">
                <span className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_106_0/0.35),transparent)] blur-2xl" />
                <div className="relative size-full overflow-hidden rounded-[2rem] bg-raised">
                  {leaders.map((l, i) => (
                    <div
                      key={l.href}
                      className={cn(
                        "absolute inset-0 transition-[opacity,scale] duration-[900ms] ease-expo",
                        active === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
                      )}
                    >
                      <Portrait media={l.photo} sizes="40vw" />
                    </div>
                  ))}
                  <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.8),transparent_40%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <p className="flex items-center justify-between text-label-mono text-fog">
                      <span className="text-volt">{current.role}</span>
                      <span>
                        {String(active + 1).padStart(2, "0")} / {String(leaders.length).padStart(2, "0")}
                      </span>
                    </p>
                    <span className="mt-4 block h-px w-full bg-fg/20">
                      <span
                        className="block h-px origin-left bg-volt transition-transform duration-700 ease-expo"
                        style={{ transform: `scaleX(${(active + 1) / leaders.length})` }}
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <EmptyState title="Leadership profiles are being approved." className="mt-16">
            Profiles appear here once each one is approved for publication.
          </EmptyState>
        )}

        {showLink ? (
          <div className="mt-16 flex lg:mt-24">
            <RouteButton href="/leadership" label="The leadership page" variant="secondary" arrow magnetic>
              Meet the leadership
            </RouteButton>
          </div>
        ) : null}
      </div>
    </section>
  );
}
