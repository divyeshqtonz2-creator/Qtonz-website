import type { CSSProperties } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Brand loader: the diamond-node trail from the Qtonz mark pulsing in sequence
 * (nodes grow toward the bottom, as in the logo). CSS-only; static under reduced motion.
 */
export function NodeLoader({
  label = "Loading",
  className,
  size = "md",
}: {
  label?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const node = { sm: "size-1.5", md: "size-2.5", lg: "size-4" }[size];
  const gap = { sm: "gap-1", md: "gap-2", lg: "gap-3" }[size];
  return (
    <span role="status" className={cn("inline-flex", className)}>
      <span aria-hidden className={cn("flex flex-col items-center", gap)}>
        {[0.55, 0.7, 0.85, 1].map((s, i) => (
          <span
            key={i}
            className={cn("block animate-node-pulse rounded-[2px] bg-current", node)}
            style={{ "--s": s, animationDelay: `${i * 0.14}s` } as CSSProperties}
          />
        ))}
      </span>
      <span className="sr-only">{label}…</span>
    </span>
  );
}

/** Compact inline spinner for buttons/forms. */
export function Spinner({ className, label = "Loading" }: { className?: string; label?: string }) {
  return (
    <span
      role="status"
      className={cn(
        "inline-block size-4 animate-spin rounded-full border-2 border-current border-r-transparent",
        className,
      )}
    >
      <span className="sr-only">{label}…</span>
    </span>
  );
}

/** Content skeleton block. */
export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block animate-pulse rounded-sm bg-fg/8", className)} />;
}
