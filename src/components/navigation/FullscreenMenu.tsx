"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCursor } from "@/components/cursor/CursorProvider";
import { Logo } from "@/components/shared/Logo";
import { Badge } from "@/components/ui/Badge";
import { ArrowUpRight, FacebookIcon, InstagramIcon, LinkedInIcon, YouTubeIcon } from "@/components/ui/icons";
import { MENU_PREVIEWS } from "@/config/menu-previews";
import { PRIMARY_NAV } from "@/config/navigation";
import { isUnderRoute } from "@/config/routes";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { CONTACT, SOCIAL_LINKS } from "@/lib/content/company";
import { gsap } from "@/lib/motion/gsap";
import { lockScroll, unlockScroll } from "@/lib/motion/scroll";
import { BRAND } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";

const SOCIAL_ICONS: Record<string, typeof InstagramIcon> = {
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
  youtube: YouTubeIcon,
};

/** The picture beside the list (large screens): a photograph, or product icons. */
function Preview({ href, active }: { href: string; active: boolean }) {
  const p = MENU_PREVIEWS[href];
  return (
    <div
      className={cn(
        "absolute inset-0 transition-[opacity,scale] duration-700 ease-expo",
        active ? "scale-100 opacity-100" : "scale-110 opacity-0",
      )}
    >
      {p && "src" in p ? (
        <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 36vw, 1px" className="object-cover" />
      ) : p ? (
        <div className="grid size-full grid-cols-3 content-start gap-4 bg-[radial-gradient(80%_60%_at_50%_40%,rgb(255_106_0/0.35),transparent_70%)] px-10 pt-12 pb-32">
          {p.icons.map((icon) => (
            <span key={icon} className="relative aspect-square overflow-hidden rounded-[24%] shadow-deep">
              <Image src={icon} alt="" fill sizes="120px" className="object-cover" />
            </span>
          ))}
        </div>
      ) : (
        <div className="size-full bg-[radial-gradient(70%_60%_at_50%_40%,rgb(255_106_0/0.4),transparent_70%)]" />
      )}
    </div>
  );
}

/**
 * Full-screen navigation built on the native <dialog>: focus is trapped and restored,
 * the page behind is inert, Escape closes, scroll is locked. It opens with an orange
 * curtain followed by the black menu panel, then the entries rise in. Large screens show
 * a photograph for the entry in focus; every size ends with direct contact details and
 * the social channels.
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
  const current = Math.max(
    0,
    PRIMARY_NAV.findIndex((n) => isUnderRoute(pathname, n.href)),
  );
  const [active, setActive] = useState(current);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const currentRef = useRef(current);
  useEffect(() => {
    currentRef.current = current;
  }, [current]);
  const wasOpen = useRef(false);
  const socials = SOCIAL_LINKS.filter((s) => s.href);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    // Open only when the prop turns true. Re-running for anything else (such as the page
    // changing while the menu is closing) must never reopen it.
    const opening = open && !wasOpen.current;
    wasOpen.current = open;
    if (opening && !d.open) {
      setActive(currentRef.current);
      d.showModal();
      lockScroll();
      if (!reduced) {
        tl.current?.kill();
        tl.current = gsap
          .timeline()
          .fromTo(
            d.querySelector("[data-menu-curtain]"),
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power4.inOut" },
          )
          .fromTo(
            d.querySelector("[data-menu-panel]"),
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "power4.inOut" },
            0.18,
          )
          .from(
            d.querySelectorAll("[data-menu-item]"),
            { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.045 },
            0.55,
          )
          .from(d.querySelectorAll("[data-menu-fade]"), { opacity: 0, y: 18, duration: 0.7, stagger: 0.07 }, 0.7)
          .from(d.querySelector("[data-menu-preview]"), { opacity: 0, scale: 0.92, duration: 1 }, 0.6);
      }
    }
  }, [open, reduced]);

  /** Animated close. Cleanup lives in the native "close" event (also fires on force-close). */
  const close = () => {
    const d = dialog.current;
    if (!d?.open) return;
    const t = tl.current;
    // a timeline still at its start would never report finishing its reverse
    if (reduced || !t || t.time() < 0.05) return d.close();
    t.timeScale(2.2)
      .eventCallback("onReverseComplete", () => d.close())
      .reverse();
    // safety net: a slow or interrupted animation must never leave the menu open
    window.setTimeout(() => {
      if (d.open) d.close();
    }, 1400);
  };

  const handleClosed = () => {
    tl.current?.kill();
    tl.current = null;
    dialog.current
      ?.querySelectorAll(
        "[data-menu-curtain], [data-menu-panel], [data-menu-item], [data-menu-fade], [data-menu-preview]",
      )
      .forEach((el) => gsap.set(el, { clearProps: "all" }));
    unlockScroll();
    onClose();
    originRef.current?.focus();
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
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
    >
      <div data-menu-curtain aria-hidden className="absolute inset-0 bg-volt" />
      <div data-menu-panel className="theme-dark absolute inset-0 overflow-x-hidden overflow-y-auto bg-void text-bone">
        {/* the glow is clipped to the screen so it never makes the menu scroll */}
        <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute -top-1/3 -right-1/4 size-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgb(255_106_0/0.22),transparent)]" />
        </span>
        <div className="relative flex min-h-dvh flex-col px-3 pt-3 md:px-5 md:pt-4">
          {/* same place and shape as the header bar, so the close button sits where "Menu" was */}
          <div className="mx-auto flex h-14 w-full max-w-[112rem] items-center justify-between rounded-full border border-white/10 pr-1.5 pl-4 md:h-16 md:pr-2 md:pl-6">
            <Link href="/" onClick={close} aria-label={`${BRAND.shortName} home`}>
              <Logo variant="lockup" className="h-8 md:h-10" label="" />
            </Link>
            <span data-menu-fade className="hidden text-label-mono text-[0.62rem] text-mist md:block">
              {String(active + 1).padStart(2, "0")} / {String(PRIMARY_NAV.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="group flex h-11 items-center gap-3 rounded-full border border-white/15 pr-3 pl-4 text-label-mono text-[0.68rem] transition-colors duration-300 hover:border-volt hover:text-volt md:h-12 md:pl-5"
            >
              <span className="hidden sm:inline">Close</span>
              <span
                aria-hidden
                className="relative block size-5 transition-transform duration-500 group-hover:rotate-90"
              >
                <span className="absolute top-1/2 left-0 h-[1.5px] w-5 rotate-45 rounded bg-current" />
                <span className="absolute top-1/2 left-0 h-[1.5px] w-5 -rotate-45 rounded bg-current" />
              </span>
            </button>
          </div>

          <div className="container-site grid flex-1 items-center gap-10 py-5 lg:grid-cols-12 [@media(min-height:800px)]:md:py-8">
            <nav aria-label="Primary" className="lg:col-span-7">
              <ul className="flex flex-col">
                {PRIMARY_NAV.map((item, i) => {
                  const here = isUnderRoute(pathname, item.href);
                  const exact = item.href === pathname;
                  const inner = (
                    <>
                      <span className="w-7 shrink-0 text-label-mono text-[0.62rem] text-mist tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "menu-label min-w-0 flex-1 font-display-wide text-[clamp(1.5rem,min(3.3vw,4.2vh),3.4rem)] leading-[1] font-semibold tracking-[-0.02em] uppercase transition-[translate,color] duration-500 ease-expo",
                          here && "text-volt",
                        )}
                      >
                        {item.label}
                      </span>
                    </>
                  );
                  return (
                    <li key={item.href} className="overflow-hidden border-b border-white/[0.08]">
                      <div data-menu-item>
                        {item.available ? (
                          <Link
                            href={item.href}
                            onClick={close}
                            onPointerEnter={() => setActive(i)}
                            onFocus={() => setActive(i)}
                            aria-current={exact ? "page" : here ? "true" : undefined}
                            data-cursor="Go"
                            className="group/nav flex items-center gap-4 py-2.5 md:gap-6 md:py-[clamp(0.4rem,1.1vh,0.9rem)] hover:[&_.menu-label]:translate-x-3 hover:[&_.menu-label]:text-volt focus-visible:[&_.menu-label]:text-volt"
                          >
                            {inner}
                            <span
                              aria-hidden
                              className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-fog transition-[background-color,border-color,color,rotate] duration-500 ease-expo group-hover/nav:rotate-45 group-hover/nav:border-volt group-hover/nav:bg-volt group-hover/nav:text-black"
                            >
                              <ArrowUpRight className="size-4" />
                            </span>
                          </Link>
                        ) : (
                          <span
                            aria-disabled="true"
                            onPointerEnter={() => setActive(i)}
                            className="flex items-center gap-4 py-2.5 text-bone/30 md:gap-6 md:py-[clamp(0.4rem,1.1vh,0.9rem)]"
                          >
                            {inner}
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

            <aside aria-hidden className="hidden lg:col-span-5 lg:block">
              <div
                data-menu-preview
                className="relative mx-auto aspect-[4/5] max-h-[62vh] overflow-hidden rounded-[2rem] border border-white/10 bg-raised shadow-[0_40px_120px_-30px_rgb(255_106_0/0.45)]"
              >
                {PRIMARY_NAV.map((item, i) => (
                  <Preview key={item.href} href={item.href} active={i === active} />
                ))}
                <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.85),transparent_45%)]" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <p className="text-label-mono text-[0.62rem] text-volt">{PRIMARY_NAV[active]?.label}</p>
                  <p className="mt-2 text-lead text-bone">{PRIMARY_NAV[active]?.description}</p>
                </div>
              </div>
            </aside>
          </div>

          <div
            data-menu-fade
            className="container-site flex flex-col gap-6 border-t border-white/10 pt-6 pb-6 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex flex-col gap-1.5 text-sm">
              <a href={`mailto:${CONTACT.email}`} className="text-bone transition-colors hover:text-volt">
                {CONTACT.email}
              </a>
              <a href={CONTACT.phoneHref} className="text-fog transition-colors hover:text-volt">
                {CONTACT.phone}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {socials.map((s) => {
                const Icon = SOCIAL_ICONS[s.label.toLowerCase()];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="grid size-11 place-items-center rounded-full border border-white/20 text-fog transition-colors duration-300 hover:border-volt hover:bg-volt/10 hover:text-volt"
                  >
                    {Icon ? <Icon className="size-5" /> : s.label.slice(0, 2)}
                  </a>
                );
              })}
              {cursorAvailable ? (
                <button
                  type="button"
                  onClick={() => setCursor(!cursorOn)}
                  className="ml-1 h-11 rounded-full border border-white/15 px-4 text-label-mono text-[0.62rem] text-mist hover:border-white/40"
                  aria-pressed={cursorOn}
                >
                  Cursor: {cursorOn ? "On" : "Off"}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
