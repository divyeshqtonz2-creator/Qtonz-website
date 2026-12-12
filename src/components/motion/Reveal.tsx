"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { DURATION, EASE, STAGGER } from "@/lib/motion/tokens";

type Effect = "rise" | "fade" | "blur" | "scale";

const FROM: Record<Effect, gsap.TweenVars> = {
  rise: { y: 48, opacity: 0 },
  fade: { opacity: 0 },
  blur: { opacity: 0, filter: "blur(14px)", y: 16 },
  scale: { opacity: 0, scale: 0.92 },
};

/**
 * Scroll-triggered entrance. With `stagger`, animates direct children marked
 * `data-reveal-item` (or all direct children) one after another.
 */
export function Reveal({
  as: Tag = "div",
  effect = "rise",
  delay = 0,
  stagger = false,
  start = "top 85%",
  className,
  children,
}: {
  as?: ElementType;
  effect?: Effect;
  delay?: number;
  stagger?: boolean | number;
  start?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      el.setAttribute("data-reveal-ready", "");
      if (reduced) return;
      const marked = el.querySelectorAll<HTMLElement>(":scope > [data-reveal-item]");
      const targets = stagger ? (marked.length ? Array.from(marked) : Array.from(el.children)) : [el];
      gsap.from(targets, {
        ...FROM[effect],
        duration: DURATION.reveal,
        ease: EASE.expo,
        delay,
        stagger: stagger ? (typeof stagger === "number" ? stagger : STAGGER.items) : 0,
        clearProps: "filter,transform",
        scrollTrigger: { trigger: el, start, once: true },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <Tag ref={ref} data-reveal="" className={className}>
      {children}
    </Tag>
  );
}
