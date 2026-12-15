"use client";

import { useEffect, ViewTransition, type ReactNode } from "react";

/** How long the opening animation (IntroLoader) owns the screen after a full page load. */
const INTRO_MS = 2600;

/**
 * False during a full page load, true afterwards. React also fires the "enter" transition
 * while the first page hydrates and streams in; that transition paints above the opening
 * cover, so the page showed, went black and showed again. Only in-app navigations animate.
 */
let navigationsAnimate = false;

/**
 * Cinematic page transition built on React's <ViewTransition> + the browser View
 * Transitions API: the old page drifts up and blurs out, the new page wipes in from the
 * bottom (CSS in globals.css). Wrap each page's content (not layouts — they persist).
 * Browser back/forward navigations stay instant (React skips them to preserve scroll),
 * unsupported browsers simply swap pages, and reduced motion disables the animation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (navigationsAnimate) return;
    const timer = setTimeout(() => (navigationsAnimate = true), Math.max(0, INTRO_MS - performance.now()));
    return () => clearTimeout(timer);
  }, []);

  const animate = navigationsAnimate;
  return (
    <ViewTransition enter={animate ? "page-in" : "none"} exit={animate ? "page-out" : "none"} default="none">
      {children}
    </ViewTransition>
  );
}
