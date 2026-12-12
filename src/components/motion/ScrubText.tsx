"use client";

import { useRef, type ElementType } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, SplitText, useGSAP } from "@/lib/motion/gsap";

/**
 * Storytelling text: words light up one by one as the visitor scrolls through it.
 * Fully readable without motion (reduced motion / no JS → plain text).
 */
export function ScrubText({
  as: Tag = "p",
  children,
  id,
  className,
}: {
  as?: ElementType;
  id?: string;
  children: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || reduced) return;
      const split = SplitText.create(el, { type: "words", aria: "auto" });
      gsap.fromTo(
        split.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 55%", scrub: true },
        },
      );
      return () => split.revert();
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
