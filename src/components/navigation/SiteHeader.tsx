"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { FullscreenMenu } from "@/components/navigation/FullscreenMenu";
import { Logo } from "@/components/shared/Logo";
import { PRIMARY_NAV } from "@/config/navigation";
import { isUnderRoute } from "@/config/routes";
import { BRAND } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";

/**
 * Fixed site header (anchored during page transitions). Uses mix-blend-difference so it
 * stays legible over dark and light sections, hides on scroll down and returns on scroll
 * up. The menu button controls the full-screen navigation dialog.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const section =
    PRIMARY_NAV.find((n) => isUnderRoute(pathname, n.href))?.label ??
    (pathname === "/design-system" ? "Design system" : "");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > last + 4 ? true : y < last - 4 ? false : (h) => h);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 text-white mix-blend-difference transition-transform duration-700 ease-expo motion-reduce:transition-none",
          hidden && !open && "-translate-y-full",
        )}
      >
        <div className="container-site flex h-header items-center justify-between gap-6">
          <Link href="/" aria-label={`${BRAND.shortName} home`} className="relative z-10">
            <Logo variant="wordmark" className="h-6 md:h-7" label="" />
          </Link>
          {section ? (
            <span className="hidden items-center gap-3 text-label-mono md:flex" aria-hidden>
              <span className="size-1.5 rotate-45 bg-current" />
              {section}
            </span>
          ) : null}
          <Magnetic strength={0.3}>
            <button
              ref={button}
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
              aria-controls="site-menu"
              className="group flex h-12 items-center gap-3 pl-2 text-label-mono"
            >
              <span>Menu</span>
              <span aria-hidden className="flex w-7 flex-col items-end gap-1.5">
                <span className="h-px w-7 bg-current transition-all duration-500 ease-expo group-hover:w-4" />
                <span className="h-px w-4 bg-current transition-all duration-500 ease-expo group-hover:w-7" />
              </span>
            </button>
          </Magnetic>
        </div>
      </header>
      <FullscreenMenu open={open} onClose={() => setOpen(false)} originRef={button} />
    </>
  );
}
