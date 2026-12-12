"use client";

import { cloneElement, useId, useState, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Accessible tooltip: shows on hover AND keyboard focus, hides on Escape / blur.
 * The trigger (the single child element) gets aria-describedby. Supplementary info only.
 */
export function Tooltip({
  content,
  children,
  side = "top",
  className,
}: {
  content: ReactNode;
  children: ReactElement<{ "aria-describedby"?: string }>;
  side?: "top" | "bottom";
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <span
      className={cn("relative inline-flex", className)}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      {cloneElement(children, { "aria-describedby": id })}
      <span
        id={id}
        role="tooltip"
        data-open={open}
        className={cn(
          "pointer-events-none absolute left-1/2 z-50 w-max max-w-64 -translate-x-1/2 rounded-md bg-bone px-3 py-2 text-xs leading-snug text-ink normal-case shadow-e3 transition-[opacity,transform] duration-300 ease-expo data-[open=false]:opacity-0",
          side === "top"
            ? "bottom-full mb-3 data-[open=false]:translate-y-1"
            : "top-full mt-3 data-[open=false]:-translate-y-1",
        )}
      >
        {content}
        <span
          aria-hidden
          className={cn(
            "absolute left-1/2 size-2 -translate-x-1/2 rotate-45 bg-bone",
            side === "top" ? "-bottom-1" : "-top-1",
          )}
        />
      </span>
    </span>
  );
}
