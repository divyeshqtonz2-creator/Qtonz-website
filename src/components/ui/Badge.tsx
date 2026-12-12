import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeTone = "neutral" | "accent" | "live" | "beta" | "dev" | "sunset" | "placeholder" | "outline";

const TONES: Record<BadgeTone, string> = {
  neutral: "bg-fg/8 text-fg",
  accent: "bg-accent text-accent-fg",
  live: "bg-volt/15 text-volt light:bg-volt-deep/15 light:text-[#4f6a00]",
  beta: "bg-signal/15 text-signal light:text-[#8a5300]",
  dev: "bg-pulse/15 text-pulse-soft light:text-pulse-deep",
  sunset: "bg-mist/15 text-mist light:text-[#5d626b]",
  placeholder: "border border-dashed border-signal/70 text-signal light:text-[#8a5300]",
  outline: "border border-line text-fg",
};
const DOT: Partial<Record<BadgeTone, string>> = {
  live: "bg-volt animate-pulse",
  beta: "bg-signal",
  dev: "bg-pulse",
  sunset: "bg-mist",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-2 rounded-full px-3 text-label-mono text-[0.62rem] whitespace-nowrap",
        TONES[tone],
        className,
      )}
    >
      {DOT[tone] ? <span aria-hidden className={cn("size-1.5 rotate-45 rounded-[1px]", DOT[tone])} /> : null}
      {children}
    </span>
  );
}

/** Product lifecycle → badge (mirrors the ProductStatus enum). */
export const PRODUCT_STATUS_BADGE = {
  LIVE: { tone: "live", label: "Live" },
  BETA: { tone: "beta", label: "Beta" },
  IN_DEVELOPMENT: { tone: "dev", label: "In development" },
  SUNSET: { tone: "sunset", label: "Sunset" },
} as const satisfies Record<string, { tone: BadgeTone; label: string }>;
