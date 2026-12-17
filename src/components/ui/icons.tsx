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

/* Social icons: thin line drawings on a 24px grid, matching the outlined circle buttons. */
const social = {
  ...base,
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
export const LinkedInIcon = (p: P) => (
  <svg {...social} {...p}>
    <path d="M7 10v7.5M7 6.6v.01M11 17.5V10M11 13.6a3 3 0 0 1 6 0v3.9" />
  </svg>
);
export const InstagramIcon = (p: P) => (
  <svg {...social} {...p}>
    <rect x="4.5" y="4.5" width="15" height="15" rx="4.2" />
    <circle cx="12" cy="12" r="3.4" />
    <path d="M16.3 7.7v.01" />
  </svg>
);
export const FacebookIcon = (p: P) => (
  <svg {...social} {...p}>
    <path d="M14.8 5h-1.6A3.2 3.2 0 0 0 10 8.2V19M7.8 11.4h6" />
  </svg>
);
export const YouTubeIcon = (p: P) => (
  <svg {...social} {...p}>
    <rect x="3.5" y="6" width="17" height="12" rx="3.5" />
    <path d="M10.5 9.6v4.8l4-2.4z" />
  </svg>
);
export const Star = (p: P) => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z" />
  </svg>
);
