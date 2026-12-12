/** Motion tokens — mirror the CSS easing tokens in globals.css. */
export const EASE = {
  expo: "expo.out",
  quart: "power4.inOut",
  out: "power3.out",
  back: "back.out(1.6)",
} as const;

export const DURATION = {
  micro: 0.2,
  base: 0.6,
  reveal: 0.9,
  slow: 1.4,
} as const;

export const STAGGER = {
  chars: 0.018,
  words: 0.045,
  lines: 0.09,
  items: 0.08,
} as const;
