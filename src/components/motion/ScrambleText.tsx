"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils/cn";

const GLYPHS = "◆◇▲△■□01QTONZ/<>#";

/**
 * Decodes text through random glyphs (for labels and indices). Screen readers get the
 * final text only; replays on hover/focus when `replayOnHover`.
 */
export function ScrambleText({
  text,
  className,
  replayOnHover = true,
  duration = 700,
}: {
  text: string;
  className?: string;
  replayOnHover?: boolean;
  duration?: number;
}) {
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const frame = useRef<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  const run = () => {
    if (reduced) return;
    const start = performance.now();
    if (frame.current) cancelAnimationFrame(frame.current);
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const settled = Math.floor(p * text.length);
      setDisplay(
        Array.from(text)
          .map((ch, i) => (i < settled || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (p < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        run();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (frame.current) cancelAnimationFrame(frame.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, text]);

  return (
    <span
      ref={ref}
      className={cn("inline-block tabular-nums", className)}
      onPointerEnter={replayOnHover ? run : undefined}
      onFocus={replayOnHover ? run : undefined}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>{display}</span>
    </span>
  );
}
