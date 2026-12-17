"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { FullscreenMenu } from "@/components/navigation/FullscreenMenu";
import { Logo } from "@/components/shared/Logo";
import { ArrowUpRight } from "@/components/ui/icons";
import { PRIMARY_NAV } from "@/config/navigation";
import { isUnderRoute } from "@/config/routes";
import { BRAND } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";

/** The pages reachable straight from the bar on large screens; everything is in the menu. */
const QUICK = ["/products", "/infrastructure", "/culture", "/leadership", "/about"];

/**
 * Fixed site header: a floating glass bar with the logo, quick links (large screens), a
 * "Let's talk" button and the menu button. Hides on scroll down and returns on scroll up;
 * stays anchored during page transitions. The menu button opens the full-screen menu.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const quick = PRIMARY_NAV.filter((n) => QUICK.includes(n.href) && n.available);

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
          "pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-700 ease-expo motion-reduce:transition-none md:px-5 md:pt-4",
          hidden && !open && "-translate-y-[140%]",
        )}
      >
        <div
          data-header-bar
          className="pointer-events-auto mx-auto flex h-14 max-w-[112rem] items-center justify-between gap-4 rounded-full border border-white/10 bg-black/60 pr-1.5 pl-4 text-bone shadow-[0_14px_40px_-14px_rgb(0_0_0/0.9)] backdrop-blur-xl md:h-16 md:pr-2 md:pl-6"
        >
          <Link href="/" aria-label={`${BRAND.shortName} home`} className="shrink-0">
            <Logo variant="lockup" className="h-8 md:h-10" label="" />
          </Link>

          {quick.length ? (
            <nav aria-label="Quick links" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {quick.map((item) => {
                  const current = isUnderRoute(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "relative flex h-10 items-center rounded-full px-4 text-sm transition-colors duration-300 hover:bg-white/[0.06] hover:text-volt",
                          current ? "text-volt" : "text-fog",
                        )}
                      >
                        {item.label}
                        {current ? (
                          <span
                            aria-hidden
                            className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-volt"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ) : null}

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden h-11 items-center gap-2 rounded-full bg-volt px-5 text-label-mono text-[0.68rem] text-black transition-colors duration-300 hover:bg-pulse md:inline-flex md:h-12"
            >
              Let’s talk
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Magnetic strength={0.25}>
              <button
                ref={button}
                type="button"
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls="site-menu"
                className="group flex h-11 items-center gap-3 rounded-full border border-white/15 pr-4 pl-4 text-label-mono text-[0.68rem] transition-colors duration-300 hover:border-volt hover:text-volt md:h-12 md:pl-5"
              >
                <span className="sr-only sm:not-sr-only">Menu</span>
                <span aria-hidden className="flex w-5 flex-col items-end gap-[5px]">
                  <span className="h-[1.5px] w-5 rounded bg-current transition-all duration-500 ease-expo group-hover:w-3" />
                  <span className="h-[1.5px] w-3 rounded bg-current transition-all duration-500 ease-expo group-hover:w-5" />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>
      <FullscreenMenu open={open} onClose={() => setOpen(false)} originRef={button} />
    </>
  );
}
