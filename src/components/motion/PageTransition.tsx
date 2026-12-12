import { ViewTransition, type ReactNode } from "react";

/**
 * Cinematic page transition built on React's <ViewTransition> + the browser View
 * Transitions API: the old page drifts up and blurs out, the new page wipes in from the
 * bottom (CSS in globals.css). Wrap each page's content (not layouts — they persist).
 * Browser back/forward navigations stay instant (React skips them to preserve scroll),
 * unsupported browsers simply swap pages, and reduced motion disables the animation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
