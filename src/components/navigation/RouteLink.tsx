"use client";

import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { isRouteBuilt } from "@/config/routes";
import { notify } from "@/lib/ui/toast";

/**
 * Defined development behaviour for destinations that are not built yet: instead of a
 * dead link or a 404, the control stays a real button and announces that the page is
 * in build. When the route is added to BUILT_ROUTES it becomes a normal link — no
 * call-site changes.
 */
export const inBuildMessage = (label: string) => `${label} is in build. It opens after the homepage is approved.`;

export function RouteLink({
  href,
  label,
  cursor,
  className,
  style,
  children,
}: {
  href: string;
  /** Human name of the destination, used in the in-build message. */
  label: string;
  cursor?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  if (isRouteBuilt(href))
    return (
      <Link href={href} className={className} style={style} data-cursor={cursor}>
        {children}
      </Link>
    );
  return (
    <button
      type="button"
      data-in-build=""
      data-cursor={cursor ? "In build" : undefined}
      onClick={() => notify(inBuildMessage(label))}
      className={className}
      style={{ textAlign: "start", ...style }}
    >
      {children}
    </button>
  );
}

type ButtonCommon = Pick<ComponentProps<typeof Button>, "variant" | "size" | "arrow" | "magnetic" | "className">;

export function RouteButton({
  href,
  label,
  cursor,
  children,
  ...rest
}: ButtonCommon & { href: string; label: string; cursor?: string; children: ReactNode }) {
  if (isRouteBuilt(href))
    return (
      <Button href={href} cursor={cursor} {...rest}>
        {children}
      </Button>
    );
  return (
    <Button data-in-build="" cursor="In build" onClick={() => notify(inBuildMessage(label))} {...rest}>
      {children}
    </Button>
  );
}
