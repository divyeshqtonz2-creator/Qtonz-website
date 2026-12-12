import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** 4 → 8 → 12 column responsive grid (see `grid-site` utility). */
export function Grid({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={cn("grid-site gap-y-10", className)}>{children}</Tag>;
}

type Span = { base?: number; md?: number; lg?: number };
type Start = { md?: number; lg?: number };

/**
 * Grid column. Spans/starts are applied via CSS variables so any asymmetric
 * composition is possible without generating every Tailwind class.
 */
export function Col({
  span = { base: 4 },
  start,
  className,
  children,
  as: Tag = "div",
}: {
  span?: Span;
  start?: Start;
  className?: string;
  children: ReactNode;
  as?: ElementType;
}) {
  const style = {
    "--span": span.base ?? 4,
    "--span-md": span.md ?? Math.min(8, (span.base ?? 4) * 2),
    "--span-lg": span.lg ?? span.md ?? 12,
    "--start-md": start?.md ?? "auto",
    "--start-lg": start?.lg ?? "auto",
  } as CSSProperties;
  return (
    <Tag
      style={style}
      className={cn(
        "col-[span_var(--span)/span_var(--span)] md:col-[var(--start-md)/span_var(--span-md)] lg:col-[var(--start-lg)/span_var(--span-lg)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
