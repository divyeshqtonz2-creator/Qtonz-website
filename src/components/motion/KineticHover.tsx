"use client";

import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/motion/gsap";
import { cn } from "@/lib/utils/cn";

/**
 * Hover/focus wave across the width axis of each character (kinetic typography).
 * The visible chars are aria-hidden; the full word is exposed once as visually hidden text.
 */
export function KineticHover({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const play = (on: boolean) => {
    if (reduced || !ref.current) return;
    gsap.to(ref.current.children, {
      fontVariationSettings: on ? '"wdth" 125' : '"wdth" 100',
      color: on ? "var(--env-accent)" : "inherit",
      duration: 0.5,
      ease: "power3.out",
      stagger: { each: 0.025, from: "start" },
      overwrite: true,
    });
  };

  return (
    <span className={cn("inline-flex", className)} onPointerEnter={() => play(true)} onPointerLeave={() => play(false)}>
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden className="inline-flex">
        {Array.from(text).map((ch, i) => (
          <span key={i} className="inline-block whitespace-pre" style={{ fontVariationSettings: '"wdth" 100' }}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}
