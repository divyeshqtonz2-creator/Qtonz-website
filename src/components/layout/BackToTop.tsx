"use client";

import { scrollToTarget } from "@/lib/motion/scroll";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      data-cursor="Top"
      className="group flex items-center gap-3 text-label-mono text-fog transition-colors hover:text-volt"
    >
      Back to top
      <span
        aria-hidden
        className="grid size-10 place-items-center rounded-full border border-line transition-colors group-hover:border-volt"
      >
        ↑
      </span>
    </button>
  );
}
