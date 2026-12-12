import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  "aria-hidden": true,
} as const;

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M2 8h11M9 4l4 4-4 4" strokeLinecap="square" />
  </svg>
);
export const ArrowUpRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" strokeLinecap="square" />
  </svg>
);
export const ChevronLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="M10 3L5 8l5 5" strokeLinecap="square" />
  </svg>
);
export const ChevronRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 3l5 5-5 5" strokeLinecap="square" />
  </svg>
);
export const Close = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" strokeLinecap="square" />
  </svg>
);
export const Plus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M8 2.5v11M2.5 8h11" strokeLinecap="square" />
  </svg>
);
export const Play = (p: P) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M4.5 2.8v10.4L13 8 4.5 2.8z" />
  </svg>
);
/** Diamond node — the atomic shape of the Qtonz mark. */
export const Diamond = (p: P) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <rect x="3.5" y="3.5" width="9" height="9" rx="1.6" transform="rotate(45 8 8)" />
  </svg>
);
