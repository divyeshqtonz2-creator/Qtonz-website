"use client";

import { useRef, type ElementType } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, SplitText, useGSAP } from "@/lib/motion/gsap";
import { DURATION, EASE, STAGGER } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils/cn";

type SplitBy = "lines" | "words" | "chars";

/**
 * Kinetic headline: masked line/word/char reveal with a width-axis morph (Archivo `wdth`).
 * SplitText keeps the original text available to screen readers (aria: "auto") and
 * re-splits on resize / font load. Reduced motion → static text.
 */
export function KineticText({
  as: Tag = "h2",
  children,
  splitBy = "lines",
  trigger = "scroll",
  morph = true,
  delay = 0,
  id,
  className,
}: {
  as?: ElementType;
  children: string;
  splitBy?: SplitBy;
  /** "scroll" = when it enters the viewport, "mount" = immediately (hero). */
  trigger?: "scroll" | "mount";
  morph?: boolean;
  delay?: number;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      el.setAttribute("data-reveal-ready", "");
      if (reduced) return;
      let tween: gsap.core.Tween | undefined;
      const split = SplitText.create(el, {
        type: splitBy === "chars" ? "lines,words,chars" : splitBy === "words" ? "lines,words" : "lines",
        mask: "lines",
        aria: "auto",
        autoSplit: true,
        onSplit(self) {
          tween?.kill();
          const targets = splitBy === "chars" ? self.chars : splitBy === "words" ? self.words : self.lines;
          tween = gsap.from(targets, {
            yPercent: 115,
            rotate: splitBy === "lines" ? 2.5 : 0,
            fontVariationSettings: morph ? '"wdth" 62' : undefined,
            duration: DURATION.slow,
            ease: EASE.expo,
            delay,
            stagger: STAGGER[splitBy],
            scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
          });
          return tween;
        },
      });
      return () => split.revert();
    },
    { scope: ref, dependencies: [reduced, splitBy, trigger] },
  );

  return (
    <Tag ref={ref} id={id} data-reveal="" className={cn("[font-kerning:none]", className)}>
      {children}
    </Tag>
  );
}
