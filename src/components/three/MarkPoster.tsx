import { cn } from "@/lib/utils/cn";

/**
 * Static, zero-JS stand-in for 3D scenes (loading state, reduced motion, no WebGL,
 * low-power devices). Uses the official mark artwork with a soft depth treatment.
 */
export function MarkPoster({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative grid size-full place-items-center overflow-hidden bg-void max-md:items-start max-md:pt-28",
        className,
      )}
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_45%,rgb(255_106_0/0.32),transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-grid-lines [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)] opacity-30"
      />
      <span
        aria-hidden
        className="relative h-[32%] animate-float bg-gradient-to-b from-[#ffb36b] to-volt opacity-90 drop-shadow-[0_20px_60px_rgb(255_106_0/0.45)] md:h-[46%] md:opacity-100"
        style={{
          aspectRatio: "317.62 / 365.78",
          maskImage: "url(/brand/qtonz-mark.svg)",
          WebkitMaskImage: "url(/brand/qtonz-mark.svg)",
          maskSize: "contain",
          WebkitMaskSize: "contain",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
      />
      {children}
    </div>
  );
}
