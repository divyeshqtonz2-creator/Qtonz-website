"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { cn } from "@/lib/utils/cn";

type Direction = "up" | "down" | "left" | "right" | "diamond";

const CLIP_FROM: Record<Direction, string> = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
  diamond: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
};
const CLIP_TO: Record<Direction, string> = {
  up: "inset(0% 0% 0% 0%)",
  down: "inset(0% 0% 0% 0%)",
  left: "inset(0% 0% 0% 0%)",
  right: "inset(0% 0% 0% 0%)",
  diamond: "polygon(50% -50%, 150% 50%, 50% 150%, -50% 50%)",
};

/**
 * Image masking reveal: clip-path wipe on the frame while the inner media settles
 * from a slight zoom. `diamond` opens from the centre in the logo's diamond shape.
 */
export function MaskReveal({
  children,
  direction = "up",
  className,
}: {
  children: ReactNode;
  direction?: Direction;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      el.setAttribute("data-reveal-ready", "");
      if (reduced) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 82%", once: true } });
      tl.fromTo(
        el,
        { clipPath: CLIP_FROM[direction] },
        { clipPath: CLIP_TO[direction], duration: 1.4, ease: "expo.inOut" },
      );
      if (el.firstElementChild) tl.from(el.firstElementChild, { scale: 1.25, duration: 1.8, ease: "expo.out" }, 0);
    },
    { scope: ref, dependencies: [reduced, direction] },
  );

  return (
    <div ref={ref} data-reveal="" className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}
