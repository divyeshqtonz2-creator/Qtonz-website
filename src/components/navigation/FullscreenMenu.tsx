"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCursor } from "@/components/cursor/CursorProvider";
import { Badge } from "@/components/ui/Badge";
import { ArrowRight } from "@/components/ui/icons";
import { PRIMARY_NAV } from "@/config/navigation";
import { isUnderRoute } from "@/config/routes";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/motion/gsap";
import { lockScroll, unlockScroll } from "@/lib/motion/scroll";
import { BRAND } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";

/** Node positions for the "ecosystem map" in the preview panel (one per nav item). */
const MAP = [
  [50, 12],
  [82, 26],
  [90, 58],
  [70, 86],
  [38, 92],
  [12, 70],
  [14, 34],
  [36, 44],
  [62, 50],
] as const;

/**
 * Full-screen navigation built on the native <dialog>: focus is trapped and restored,
 * the page behind is inert, Escape closes, scroll is locked. Opens with a diamond
 * clip-path expanding from the menu button (the logo's shape), then a staggered link
 * reveal. Desktop shows a live "ecosystem map" preview; mobile is a clean stacked list.
 */
export function FullscreenMenu({
  open,
  onClose,
  originRef,
}: {
  open: boolean;
  onClose: () => void;
  originRef: React.RefObject<HTMLElement | null>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const { available: cursorAvailable, enabled: cursorOn, setEnabled: setCursor } = useCursor();
  const [active, setActive] = useState(() =>
    Math.max(
      0,
      PRIMARY_NAV.findIndex((n) => isUnderRoute(pathname, n.href)),
    ),
  );
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lockScroll();
      if (!reduced) {
        const r = originRef.current?.getBoundingClientRect();
        const x = r ? ((r.left + r.width / 2) / window.innerWidth) * 100 : 95;
        const y = r ? ((r.top + r.height / 2) / window.innerHeight) * 100 : 5;
        const from = `polygon(${x}% ${y}%, ${x}% ${y}%, ${x}% ${y}%, ${x}% ${y}%)`;
        const to = `polygon(${x}% ${y - 300}%, ${x + 300}% ${y}%, ${x}% ${y + 300}%, ${x - 300}% ${y}%)`;
        tl.current?.kill();
        tl.current = gsap
          .timeline()
          .fromTo(d, { clipPath: from }, { clipPath: to, duration: 1.1, ease: "expo.inOut" })
          .from(
            d.querySelectorAll("[data-menu-item]"),
            { yPercent: 120, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.05 },
            0.45,
          )
          .from(d.querySelectorAll("[data-menu-fade]"), { opacity: 0, y: 20, duration: 0.8, stagger: 0.08 }, 0.7)
          .from(
            d.querySelectorAll("[data-map-line]"),
            { strokeDashoffset: 120, duration: 1.4, ease: "power2.out", stagger: 0.03 },
            0.6,
          );
      }
    }
  }, [open, reduced, originRef]);

  /** Animated close. Cleanup lives in the native "close" event (also fires on force-close). */
  const close = () => {
    const d = dialog.current;
    if (!d?.open) return;
    if (reduced) return d.close();
    tl.current?.kill();
    gsap.to(d, {
      clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
      duration: 0.7,
      ease: "expo.inOut",
      onComplete: () => d.close(),
    });
  };

  const handleClosed = () => {
    if (dialog.current) gsap.set(dialog.current, { clearProps: "clipPath" });
    unlockScroll();
    onClose();
  };

  return (
    <dialog
      ref={dialog}
      id="site-menu"
      aria-label="Site navigation"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={handleClosed}
      className="theme-dark m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-void p-0 backdrop:bg-transparent"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-lines opacity-40" aria-hidden />
      <div className="pointer-events-none absolute inset-0 opacity-80 bg-aurora" aria-hidden />
      <div className="relative container-site flex min-h-dvh flex-col pt-28 pb-8 md:pt-32">
        <div className="mb-8 flex items-center justify-between" data-menu-fade>
          <span className="text-label-mono text-mist">Index · {PRIMARY_NAV.length} nodes</span>
          <button
            type="button"
            onClick={close}
            className="group flex items-center gap-3 text-label-mono text-bone"
            aria-label="Close menu"
          >
            Close
            <span
              className="grid size-11 place-items-center rounded-full border border-bone/20 transition-transform duration-500 group-hover:rotate-90"
              aria-hidden
            >
              ✕
            </span>
          </button>
        </div>

        <div className="grid flex-1 gap-12 lg:grid-cols-12">
          <nav aria-label="Primary" className="lg:col-span-8">
            <ul className="flex flex-col">
              {PRIMARY_NAV.map((item, i) => {
                const current = isUnderRoute(pathname, item.href);
                const exact = item.href === pathname;
                const num = String(i + 1).padStart(2, "0");
                const label = (
                  <span className="flex min-w-0 items-baseline gap-4 md:gap-6">
                    <span className="w-8 shrink-0 text-label-mono text-mist tabular-nums">{num}</span>
                    <span className="menu-label min-w-0 font-display-normal text-[clamp(1.9rem,5vw,5rem)] leading-[0.95] font-semibold tracking-[-0.03em] break-words uppercase transition-[font-variation-settings,color] duration-500 ease-expo">
                      {item.label}
                    </span>
                  </span>
                );
                return (
                  <li key={item.href} className="overflow-hidden border-b border-bone/8">
                    <div data-menu-item className="py-2 md:py-3">
                      {item.available ? (
                        <Link
                          href={item.href}
                          onClick={close}
                          onPointerEnter={() => setActive(i)}
                          onFocus={() => setActive(i)}
                          aria-current={exact ? "page" : current ? "true" : undefined}
                          data-cursor="Go"
                          className={cn(
                            "group/nav flex items-center justify-between gap-4 hover:[&_.menu-label]:text-volt hover:[&_.menu-label]:[font-variation-settings:'wdth'_78] focus-visible:[&_.menu-label]:text-volt",
                            current && "[&_.menu-label]:text-volt",
                          )}
                        >
                          {label}
                          <ArrowRight className="size-6 shrink-0 -translate-x-4 opacity-0 transition-all duration-500 ease-expo group-hover/nav:translate-x-0 group-hover/nav:opacity-100" />
                        </Link>
                      ) : (
                        <span
                          aria-disabled="true"
                          onPointerEnter={() => setActive(i)}
                          className="flex items-center justify-between gap-4 text-bone/30"
                        >
                          {label}
                          <Badge tone="outline" className="shrink-0 border-bone/15 text-mist">
                            In build
                          </Badge>
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <aside className="hidden flex-col justify-between gap-10 lg:col-span-4 lg:flex" data-menu-fade aria-hidden>
            <div className="rounded-xl p-8 surface-glass">
              <svg viewBox="0 0 100 100" className="mb-8 aspect-square w-full">
                {MAP.map(([x, y], i) =>
                  MAP.slice(i + 1).map(([x2, y2], j) =>
                    Math.hypot(x - x2, y - y2) < 42 ? (
                      <line
                        key={`${i}-${j}`}
                        data-map-line
                        x1={x}
                        y1={y}
                        x2={x2}
                        y2={y2}
                        strokeDasharray="120"
                        className={cn(
                          "transition-[stroke,stroke-opacity] duration-500",
                          i === active || i + j + 1 === active ? "stroke-volt" : "stroke-bone/15",
                        )}
                        strokeWidth="0.4"
                      />
                    ) : null,
                  ),
                )}
                {MAP.map(([x, y], i) => (
                  <rect
                    key={i}
                    x={x - 2.2}
                    y={y - 2.2}
                    width="4.4"
                    height="4.4"
                    rx="0.8"
                    transform={`rotate(45 ${x} ${y})`}
                    className={cn("transition-all duration-500", i === active ? "fill-volt" : "fill-bone/40")}
                  />
                ))}
              </svg>
              <p className="text-label-mono text-volt">
                {String(active + 1).padStart(2, "0")} / {PRIMARY_NAV[active]?.label}
              </p>
              <p className="mt-3 text-lead text-fog">{PRIMARY_NAV[active]?.description}</p>
            </div>
            <p className="font-display-wide text-heading font-semibold uppercase">{BRAND.tagline}</p>
          </aside>
        </div>

        <div
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-bone/10 pt-6 text-sm text-mist"
          data-menu-fade
        >
          <span>© {BRAND.legalName}</span>
          {cursorAvailable ? (
            <button
              type="button"
              onClick={() => setCursor(!cursorOn)}
              className="rounded-full border border-bone/15 px-4 py-2 text-label-mono hover:border-bone/40"
              aria-pressed={cursorOn}
            >
              Interactive cursor: {cursorOn ? "On" : "Off"}
            </button>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
