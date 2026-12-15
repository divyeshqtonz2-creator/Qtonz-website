import type { ReactNode } from "react";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/motion/Reveal";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { ScrollSlide } from "@/components/motion/ScrollSlide";
import { Breadcrumbs, type Crumb } from "@/components/page/Breadcrumbs";
import { cn } from "@/lib/utils/cn";

/**
 * Opening block shared by the inner pages: breadcrumb, mono eyebrow, kinetic H1 and an
 * intro, with a free `aside` / `children` slot so every page keeps its own composition
 * (visual, filters, facts…). Clears the fixed header. Carries the homepage's look: an
 * orange glow on black and a giant ghost word that drifts as the page scrolls;
 * `plain` turns that off.
 */
export function PageHero({
  index,
  eyebrow,
  title,
  intro,
  crumbs,
  theme = "dark",
  size = "xl",
  aside,
  children,
  className,
  ghost,
  plain = false,
}: {
  /** The giant word drifting behind the heading (defaults to the eyebrow). */
  ghost?: string;
  /** Leave out the glow and the ghost word. */
  plain?: boolean;
  index?: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  crumbs?: Crumb[];
  theme?: "dark" | "light";
  size?: "xl" | "lg";
  /** Sits beside the intro on large screens (badges, facts, a small visual). */
  aside?: ReactNode;
  /** Rendered full-width under the heading (large visual, filters…). */
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      aria-labelledby="page-title"
      className={cn(
        theme === "light" ? "theme-light" : "theme-dark",
        "relative isolate overflow-hidden pt-[calc(var(--spacing-header)+clamp(2.5rem,7vw,6rem))] pb-section-sm",
        className,
      )}
    >
      {plain ? null : (
        <>
          <span
            aria-hidden
            data-hero-glow
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[90vh] bg-[radial-gradient(55%_60%_at_78%_8%,rgb(255_106_0/0.26),transparent_70%),radial-gradient(40%_45%_at_8%_70%,rgb(255_138_42/0.1),transparent_70%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[calc(var(--spacing-header)+1.5rem)] -z-10 select-none"
          >
            <ScrollSlide from={0} to={-22} className="w-max">
              <span className="block font-display-wide text-[23vw] leading-[0.85] font-bold whitespace-nowrap text-fg/[0.045] uppercase">
                {ghost ?? eyebrow} · {ghost ?? eyebrow} ·
              </span>
            </ScrollSlide>
          </div>
        </>
      )}
      <div className="container-site">
        {crumbs ? <Breadcrumbs items={crumbs} className="mb-10" /> : null}
        <p className="mb-6 flex items-center gap-3 text-label-mono text-muted">
          {index ? <ScrambleText text={index} className="text-accent light:text-fg" /> : null}
          {index ? <span aria-hidden className="h-px w-10 bg-line" /> : null}
          <span>{eyebrow}</span>
        </p>
        <KineticText
          as="h1"
          id="page-title"
          trigger="mount"
          splitBy="words"
          delay={0.15}
          className={cn(
            "max-w-[16ch] font-display-wide font-semibold uppercase",
            size === "xl" ? "text-display-xl" : "text-display-lg",
          )}
        >
          {title}
        </KineticText>
        {intro || aside ? (
          <Reveal delay={0.5} className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            {intro ? (
              <div className="max-w-xl text-lead text-muted lg:col-span-6">
                {typeof intro === "string" ? <p>{intro}</p> : intro}
              </div>
            ) : null}
            {aside ? <div className="lg:col-span-5 lg:col-start-8">{aside}</div> : null}
          </Reveal>
        ) : null}
      </div>
      {children}
    </section>
  );
}
