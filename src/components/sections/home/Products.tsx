"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { RouteButton, RouteLink } from "@/components/navigation/RouteLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProductSectionPreview } from "@/lib/content/home";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { scrollToTarget } from "@/lib/motion/scroll";
import { cn } from "@/lib/utils/cn";

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * Section 3 - Qtonz-owned products, shown on a phone. The stage is pinned:
 * the phone rises and switches on, the mobile applications appear on its home screen,
 * then the screen swipes across to the games. The buttons beside the phone are real
 * tabs, so the same content is reachable without scrolling. The scene runs on every
 * screen size; with reduced motion nothing is pinned and the tabs switch the screen.
 * Every icon opens its product.
 */
export function Products({ sections, intro }: { sections: ProductSectionPreview[]; intro: string }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(0);
  const count = sections.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scope = root.current;
        if (!scope || !stage.current || !track.current || !count) return;
        const q = gsap.utils.selector(scope);
        let shown = 0;
        const starts: number[] = [];
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: stage.current,
            start: "top top",
            end: "+=320%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
          onUpdate: () => {
            const time = tl.time();
            const next = starts.reduce((a, s, i) => (time >= s ? i : a), 0);
            if (next !== shown) setActive((shown = next));
          },
        });
        // the phone rises and switches on
        tl.fromTo(
          q("[data-phone]"),
          { yPercent: 22, rotate: -9, scale: 0.88 },
          { yPercent: 0, rotate: 0, scale: 1, duration: 1.1, ease: "power2.out" },
          0,
        )
          .fromTo(q("[data-phone-boot]"), { opacity: 1 }, { opacity: 1, duration: 0.01 }, 0)
          .fromTo(
            q("[data-phone-boot-line]"),
            { scaleX: 0, scaleY: 1 },
            { scaleX: 1, duration: 0.45, ease: "power2.out" },
            0.9,
          )
          .to(q("[data-phone-boot-line]"), { scaleY: 400, duration: 0.3, ease: "power2.in" }, 1.35)
          .to(q("[data-phone-boot]"), { opacity: 0, duration: 0.45 }, 1.65);
        let t = 1.85;
        sections.forEach((_, i) => {
          const screen = q("[data-product-area]")[i];
          if (!screen) return;
          if (i > 0) {
            starts[i] = t + 0.45;
            tl.to(track.current, { xPercent: (-100 / count) * i, duration: 0.9, ease: "power2.inOut" }, t);
            t += 0.6;
          } else starts[i] = 0;
          const icons = screen.querySelectorAll("[data-app-icon]");
          tl.fromTo(
            icons,
            { scale: 0.3, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)", stagger: { amount: 0.9 } },
            t,
          );
          t += 1.5;
          tl.addLabel(`screen-${i}`, t);
          const list = screen.querySelector<HTMLElement>("[data-app-list]");
          if (list) {
            tl.to(
              list,
              { scrollTop: () => Math.max(0, list.scrollHeight - list.clientHeight), duration: 1, ease: "sine.inOut" },
              t + 0.2,
            );
          }
          t += 1.4;
        });
        tl.to({}, { duration: 0.5 }, t);
        timeline.current = tl;
        return () => {
          timeline.current = null;
        };
      });
    },
    { scope: root, dependencies: [count] },
  );

  // without the pinned scene the tabs move the screen themselves
  useEffect(() => {
    if (timeline.current || !track.current || !count) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(track.current, {
      xPercent: (-100 / count) * active,
      duration: reduced ? 0 : 0.7,
      ease: "power3.inOut",
      overwrite: true,
    });
  }, [active, count]);

  const select = (i: number) => {
    const tl = timeline.current;
    const st = tl?.scrollTrigger;
    const at = tl?.labels[`screen-${i}`];
    if (tl && st && at !== undefined) scrollToTarget(st.start + (at / tl.duration()) * (st.end - st.start));
    else setActive(i);
  };

  return (
    <section
      ref={root}
      id="products"
      aria-labelledby="products-title"
      className="theme-dark relative overflow-hidden bg-aurora"
    >
      <div className="container-site pt-section">
        <SectionHeading
          index="02"
          eyebrow="Products"
          id="products-title"
          title="Products we own."
          layout="split"
          intro={intro}
        />
      </div>
      {count ? (
        <div
          ref={stage}
          className="container-site grid min-h-svh content-center items-center gap-6 pt-20 pb-6 motion-reduce:py-section-sm lg:grid-cols-12 lg:gap-8 lg:py-16"
        >
          <div className="lg:col-span-6">
            <p className="hidden items-center gap-3 text-label-mono text-volt lg:flex">
              <span aria-hidden className="size-1.5 rotate-45 bg-volt" />
              Now on screen
            </p>
            <div className="relative grid lg:mt-6">
              {sections.map((s, i) => (
                <h3
                  key={s.name}
                  aria-hidden={i !== active}
                  className={cn(
                    "col-start-1 row-start-1 font-display-wide text-[clamp(1.6rem,4.6vw,4.75rem)] leading-[0.95] font-semibold uppercase transition-[opacity,translate] duration-500 ease-expo motion-reduce:transition-none",
                    i === active ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0",
                  )}
                >
                  {s.name}
                </h3>
              ))}
            </div>
            <div role="tablist" aria-label="Product areas" className="mt-4 flex flex-wrap gap-2 lg:mt-10 lg:gap-3">
              {sections.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  role="tab"
                  id={`products-tab-${slug(s.name)}`}
                  aria-selected={i === active}
                  aria-controls={`products-panel-${slug(s.name)}`}
                  onClick={() => select(i)}
                  className={cn(
                    "rounded-full border px-4 py-2.5 text-label-mono text-[0.62rem] transition-colors duration-300 lg:px-5 lg:py-3 lg:text-[length:inherit]",
                    i === active
                      ? "border-volt bg-volt text-black"
                      : "border-line text-fog hover:border-volt hover:text-bone",
                  )}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <p className="mt-8 hidden max-w-sm text-muted lg:block">
              Choose an icon on the phone to open that product.
            </p>
            <div className="mt-10 hidden lg:block">
              <RouteButton href="/products" label="The products page" arrow magnetic size="lg">
                All products
              </RouteButton>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <span
              aria-hidden
              className="absolute top-1/2 left-1/2 size-[min(34rem,90vw)] -translate-1/2 rounded-full bg-volt/25 blur-[120px]"
            />
            <div
              data-phone
              className="relative mx-auto aspect-[9/19] h-[min(60svh,44rem)] max-w-full rounded-[3rem] border border-white/20 bg-[#0c0c0d] p-2.5 shadow-[0_40px_120px_-20px_rgb(255_106_0/0.45),inset_0_0_0_2px_rgb(255_255_255/0.04)] will-change-transform lg:h-[min(80svh,44rem)]"
            >
              <span aria-hidden className="absolute top-28 -left-[3px] h-10 w-[3px] rounded-l bg-white/25" />
              <span aria-hidden className="absolute top-44 -left-[3px] h-16 w-[3px] rounded-l bg-white/25" />
              <span aria-hidden className="absolute top-36 -right-[3px] h-20 w-[3px] rounded-r bg-white/25" />
              <div className="relative size-full overflow-hidden rounded-[2.4rem] bg-black">
                <span
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,rgb(255_106_0/0.28),transparent_60%),linear-gradient(to_bottom,#140a03,#050505)]"
                />
                <span
                  aria-hidden
                  className="absolute top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black"
                />
                <div ref={track} className="relative flex h-full" style={{ width: `${count * 100}%` }}>
                  {sections.map((s, i) => (
                    <div
                      key={s.name}
                      role="tabpanel"
                      id={`products-panel-${slug(s.name)}`}
                      aria-labelledby={`products-tab-${slug(s.name)}`}
                      data-product-area={s.name}
                      inert={i !== active}
                      className="flex h-full flex-col px-3 pt-11 pb-4 lg:px-4 lg:pt-14 lg:pb-5"
                      style={{ width: `${100 / count}%` }}
                    >
                      <p className="text-center text-label-mono text-fog">{s.name}</p>
                      <ul
                        data-app-list
                        className={cn(
                          "mt-4 grid min-h-0 flex-1 [scrollbar-width:none] content-start gap-x-2.5 gap-y-3 overflow-y-auto motion-safe:overflow-y-hidden lg:mt-5 lg:gap-x-3 lg:gap-y-4",
                          s.items.length > 8 ? "grid-cols-4" : "grid-cols-2 gap-x-5 gap-y-3 px-7",
                        )}
                      >
                        {s.items.map((p) => (
                          <li key={p.href} data-app-icon>
                            <RouteLink href={p.href} label={p.name} cursor="View product" className="group block">
                              <span className="relative block aspect-square overflow-hidden rounded-[24%] bg-raised shadow-deep transition-transform duration-500 ease-expo group-hover:scale-110">
                                {p.icon ? (
                                  <Image src={p.icon} alt="" fill sizes="96px" className="object-cover" />
                                ) : null}
                              </span>
                              <span className="mt-1.5 block truncate text-center text-[10px] leading-tight text-fog">
                                {p.name}
                              </span>
                            </RouteLink>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-center text-[11px] text-muted">
                        {s.count > s.items.length ? `and ${s.count - s.items.length} more` : " "}
                      </p>
                      <span aria-hidden className="mt-2 flex justify-center gap-1.5">
                        {sections.map((x, d) => (
                          <span
                            key={x.name}
                            className={cn("size-1.5 rounded-full", d === i ? "bg-volt" : "bg-white/25")}
                          />
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
                <div
                  data-phone-boot
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 flex items-center overflow-hidden bg-black opacity-0"
                >
                  <span
                    data-phone-boot-line
                    className="block h-px w-full bg-volt shadow-[0_0_24px_4px_rgb(255_106_0/0.9)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {count ? (
        <div className="container-site flex pt-4 pb-section-sm lg:hidden">
          <RouteButton href="/products" label="The products page" arrow magnetic size="lg">
            All products
          </RouteButton>
        </div>
      ) : (
        <div className="container-site pb-section">
          <EmptyState title="The product showcase is being prepared." className="mt-16">
            Qtonz products appear here as soon as they are published.
          </EmptyState>
          <div className="mt-14 flex justify-end">
            <RouteButton href="/products" label="The products page" arrow magnetic size="lg">
              All products
            </RouteButton>
          </div>
        </div>
      )}
    </section>
  );
}
