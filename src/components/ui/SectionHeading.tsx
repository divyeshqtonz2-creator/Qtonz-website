import type { ReactNode } from "react";
import { KineticText } from "@/components/motion/KineticText";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { cn } from "@/lib/utils/cn";

/**
 * Section heading: mono index ("01 / Products"), oversized kinetic title, optional intro.
 * `layout="split"` puts the intro in an offset column for asymmetric editorial layouts.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  id,
  level = 2,
  size = "lg",
  layout = "stack",
  className,
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  id?: string;
  level?: 1 | 2 | 3;
  size?: "xl" | "lg" | "md";
  layout?: "stack" | "split";
  className?: string;
}) {
  const sizes = { xl: "text-display-xl", lg: "text-display-lg", md: "text-display-md" } as const;
  return (
    <header
      className={cn(layout === "split" ? "grid gap-10 lg:grid-cols-12 lg:items-end" : "flex flex-col gap-8", className)}
    >
      <div className={cn(layout === "split" && "lg:col-span-8")}>
        {index || eyebrow ? (
          <p className="mb-6 flex items-center gap-3 text-label-mono text-muted">
            {index ? <ScrambleText text={index} className="text-accent light:text-fg" /> : null}
            {index && eyebrow ? <span aria-hidden className="h-px w-10 bg-line" /> : null}
            {eyebrow ? <span>{eyebrow}</span> : null}
          </p>
        ) : null}
        <KineticText
          as={`h${level}`}
          id={id}
          splitBy="lines"
          className={cn("font-display-wide font-semibold uppercase", sizes[size])}
        >
          {title}
        </KineticText>
      </div>
      {intro ? (
        <div className={cn("max-w-xl text-lead text-muted", layout === "split" && "lg:col-span-4 lg:pb-3")}>
          {typeof intro === "string" ? <p>{intro}</p> : intro}
        </div>
      ) : null}
    </header>
  );
}
