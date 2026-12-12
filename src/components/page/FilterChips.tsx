"use client";

import { cn } from "@/lib/utils/cn";

/** Single-select filter rendered as real toggle buttons (`aria-pressed`). */
export function FilterChips({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={cn(
            "h-9 rounded-full border px-4 text-sm transition-colors duration-300",
            value === o ? "border-fg bg-fg text-bg" : "border-line text-fg hover:border-fg",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
