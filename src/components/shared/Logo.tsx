import { withBasePath } from "@/lib/utils/base-path";
import { cn } from "@/lib/utils/cn";

type Variant = "lockup" | "mark" | "wordmark";

/** Aspect ratios measured from the official artwork (public/brand). */
const ASSETS: Record<Variant, { src: string; ratio: string }> = {
  lockup: { src: "/brand/qtonz-logo.svg", ratio: "775.74 / 625.36" },
  mark: { src: "/brand/qtonz-mark.svg", ratio: "317.62 / 365.78" },
  wordmark: { src: "/brand/qtonz-wordmark.svg", ratio: "775.74 / 216.28" },
};

/**
 * Official Qtonz logo. Rendered as a CSS mask of the untouched brand SVG so it inherits
 * `currentColor`: white (original) on dark sections, ink on light editorial sections.
 * Size it with a height class, e.g. `className="h-8"`. Pass label="" when it sits inside
 * an already-labelled link (it is then hidden from assistive tech).
 */
export function Logo({
  variant = "wordmark",
  className,
  label = "Qtonz",
}: {
  variant?: Variant;
  className?: string;
  label?: string;
}) {
  const { src: file, ratio } = ASSETS[variant];
  const src = withBasePath(file);
  return (
    <span
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={cn("inline-block bg-current", className)}
      style={{
        aspectRatio: ratio,
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
