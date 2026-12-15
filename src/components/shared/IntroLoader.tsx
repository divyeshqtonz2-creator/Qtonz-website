import { InlineScript } from "@/components/shared/InlineScript";

const SPARKS = 18;

/**
 * Opening moment, played on every full page load: sparks spiral into the centre, a star
 * ignites, then an iris of light opens onto the page.
 * - Pure CSS, about 2 seconds, `pointer-events: none` from the first frame — it never
 *   blocks interaction and the page renders underneath immediately.
 * - An inline script gives each load a different starting angle.
 * - Hidden entirely with reduced motion or without JS.
 */
export function IntroLoader() {
  return (
    <>
      <InlineScript
        html={`try{document.documentElement.style.setProperty("--intro-turn",Math.round(Math.random()*360)+"deg")}catch(e){}`}
      />
      <div aria-hidden className="intro-loader">
        <div className="intro-loader__stage">
          {Array.from({ length: SPARKS }, (_, i) => (
            <span key={i} className="intro-loader__spark" style={{ ["--i" as string]: i, ["--n" as string]: SPARKS }} />
          ))}
          <span className="intro-loader__star" />
          <span className="intro-loader__ring" />
        </div>
      </div>
    </>
  );
}
