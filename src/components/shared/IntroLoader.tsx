import { InlineScript } from "@/components/shared/InlineScript";

/**
 * Branded intro: the mark's diamond nodes assemble, then the curtain lifts.
 * - Pure CSS, ~1.4s, `pointer-events: none` from the first frame — it never blocks
 *   interaction and the page renders underneath immediately.
 * - Shown once per browser session (an inline script marks <html> before first paint).
 * - Hidden entirely with reduced motion or without JS.
 */
export function IntroLoader() {
  return (
    <>
      <InlineScript
        html={`try{if(sessionStorage.getItem("qtonz:intro"))document.documentElement.dataset.introSeen="1";else sessionStorage.setItem("qtonz:intro","1")}catch(e){}`}
      />
      <div aria-hidden className="intro-loader">
        <div className="intro-loader__nodes">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <span key={i} style={{ ["--i" as string]: i }} />
          ))}
        </div>
      </div>
    </>
  );
}
