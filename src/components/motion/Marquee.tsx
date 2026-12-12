import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Infinite kinetic ticker (pure CSS, pauses on hover; static under reduced motion).
 * Content is duplicated once for a seamless loop; the copy is hidden from assistive tech.
 */
export function Marquee({
  children,
  duration = 30,
  reverse = false,
  className,
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("group flex overflow-hidden", className)}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      <div
        className={cn(
          "flex w-max shrink-0 animate-marquee group-hover:[animation-play-state:paused]",
          reverse && "[animation-direction:reverse]",
        )}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
