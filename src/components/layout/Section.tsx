import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * Page section with its own visual environment. `theme` switches every semantic token
 * (bg/fg/muted/line/accent) for everything inside — dark immersive or light editorial.
 */
export function Section({
  id,
  theme = "dark",
  spacing = "lg",
  className,
  children,
  "aria-labelledby": labelledBy,
}: {
  id?: string;
  theme?: "dark" | "light";
  spacing?: "none" | "sm" | "lg";
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        theme === "light" ? "theme-light" : "theme-dark",
        "relative isolate",
        spacing === "lg" && "py-section",
        spacing === "sm" && "py-section-sm",
        className,
      )}
    >
      {children}
    </section>
  );
}
