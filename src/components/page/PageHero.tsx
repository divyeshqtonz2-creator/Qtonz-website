import type { ReactNode } from "react";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/motion/Reveal";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { Breadcrumbs, type Crumb } from "@/components/page/Breadcrumbs";
import { cn } from "@/lib/utils/cn";

/**
 * Opening block shared by the inner pages: breadcrumb, mono eyebrow, kinetic H1 and an
 * intro, with a free `aside` / `children` slot so every page keeps its own composition
 * (visual, filters, facts…). Clears the fixed header.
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
}: {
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
