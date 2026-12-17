"use client";

import Image from "next/image";
import { useRef } from "react";
import { KineticText } from "@/components/motion/KineticText";
import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { scrollToTarget } from "@/lib/motion/scroll";

/** Section shortcuts shown in the hero on large screens. */
export const ECOSYSTEM_NODES = [
  { label: "Products", target: "#products" },
  { label: "Partners", target: "#partners" },
  { label: "Infrastructure", target: "#infrastructure" },
  { label: "Life at Qtonz", target: "#culture" },
  { label: "Leadership", target: "#leadership" },
  { label: "Insights", target: "#insights" },
  { label: "Journey", target: "#journey" },
] as const;

const ROWS = 5;

/**
 * Section 1 — hero. No logo: the visual is a "runway" of real Qtonz product icons, a
 * tilted plane of rows streaming in opposite directions towards an orange horizon. The
 * plane leans with the pointer and rises and flattens as the visitor scrolls away.
 * Reduced motion: the rows stand still and nothing reacts to pointer or scroll.
 */
export function Hero({ icons }: { icons: Array<{ name: string; icon: string }> }) {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const lean = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const perRow = Math.max(6, Math.ceil(icons.length / ROWS));
  const rows = icons.length
    ? Array.from({ length: ROWS }, (_, r) =>
        Array.from({ length: perRow }, (_, i) => icons[(r * perRow + i) % icons.length]!),
      )
    : [];

  useGSAP(
    () => {
      if (reduced || !root.current) return;
      // scrolling away: the runway rises and flattens, the copy lifts out
      gsap.to(content.current, {
        yPercent: -22,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "70% top", scrub: true },
      });
      gsap.fromTo(
        plane.current,
        { rotateX: 62, yPercent: 0, scale: 1 },
        {
          rotateX: 34,
          yPercent: -24,
          scale: 1.18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.4 },
        },
      );
      // the runway leans a little towards the pointer
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const rz = gsap.quickTo(lean.current, "rotateZ", { duration: 1.2, ease: "power3.out" });
        const x = gsap.quickTo(lean.current, "xPercent", { duration: 1.2, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const k = e.clientX / window.innerWidth - 0.5;
          rz(-8 + k * 7);
          x(k * -3);
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      });
      // touch screens have no pointer to follow: the runway sways slowly on its own
      mm.add("(hover: none), (pointer: coarse)", () => {
        gsap.fromTo(
          lean.current,
          { rotateZ: -10, xPercent: 2 },
          { rotateZ: -5, xPercent: -2, duration: 4.5, ease: "sine.inOut", repeat: -1, yoyo: true },
        );
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="theme-dark relative flex h-svh min-h-[42rem] flex-col overflow-hidden bg-void"
    >
      {/* orange horizon */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-[40%] left-1/2 h-[42%] w-[130%] -translate-x-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,rgb(255_106_0/0.42),rgb(255_106_0/0.1)_45%,transparent_70%)]"
      />

      {/* product runway */}
      {rows.length ? (
        <div
          aria-hidden
          data-hero-runway
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] [perspective-origin:50%_0%] [perspective:1100px] md:h-[42%]"
        >
          <div ref={lean} className="absolute inset-0 [transform:rotateZ(-8deg)] [transform-style:preserve-3d]">
            <div
              ref={plane}
              className="absolute top-0 left-1/2 flex w-[190vw] origin-top -translate-x-1/2 [transform:rotateX(62deg)] flex-col gap-4 will-change-transform md:w-[150vw] md:gap-6"
            >
              {rows.map((row, r) => (
                <Marquee key={r} duration={46 + r * 9} reverse={r % 2 === 1}>
                  {row.map((p, i) => (
                    <span
                      key={`${p.icon}-${i}`}
                      className="relative mr-4 block size-20 shrink-0 overflow-hidden rounded-[22%] bg-raised shadow-deep md:mr-6 md:size-28"
                    >
                      <Image
                        src={p.icon}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 224px, 160px"
                        loading="eager"
                        className="object-cover"
                      />
                    </span>
                  ))}
                </Marquee>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* fades: into black at the horizon and at the bottom edge */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#000_0%,#000_56%,rgb(0_0_0/0.45)_66%,transparent_80%,rgb(0_0_0/0.8)_100%)]"
      />

      <div
        ref={content}
        className="relative container-site flex flex-1 flex-col items-center pt-[calc(var(--spacing-header)+clamp(1rem,4vh,3.5rem))] text-center"
      >
        <Reveal effect="fade" delay={0.15}>
          <p className="flex items-center gap-3 text-label-mono text-volt">
            <span aria-hidden className="size-1.5 rotate-45 bg-volt" />
            Mobile applications and games
          </p>
        </Reveal>
        <KineticText
          as="h1"
          id="hero-title"
          trigger="mount"
          splitBy="words"
          delay={0.3}
          className="mt-6 max-w-[15ch] font-display-wide text-[clamp(2.4rem,6vw,7rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase"
        >
          We build what moves tomorrow.
        </KineticText>
        <Reveal effect="rise" delay={0.85} className="mt-6 flex flex-col items-center gap-7">
          <p className="max-w-lg text-lead text-fog">
            Building products, creating possibilities and shaping digital experiences.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button arrow magnetic cursor="Explore" onClick={() => scrollToTarget("#intro")}>
              Explore our work
            </Button>
            <Button
              variant="secondary"
              onClick={() => scrollToTarget("#products")}
              className="bg-void/50 backdrop-blur"
            >
              Our products
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Section shortcuts (large screens) */}
      <nav
        aria-label="Explore our work"
        className="absolute right-gutter bottom-8 left-gutter hidden justify-center lg:flex"
      >
        <ul className="flex items-center gap-1 rounded-full border border-line bg-black/75 px-2 py-1.5 backdrop-blur-md">
          {ECOSYSTEM_NODES.map((n) => (
            <li key={n.target}>
              <a
                href={n.target}
                data-cursor="Explore"
                className="block rounded-full px-4 py-2 text-label-mono text-[0.62rem] text-fog transition-colors duration-300 hover:bg-volt hover:text-black"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        onClick={() => scrollToTarget("#intro")}
        data-cursor="Scroll"
        className="group absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 rounded-full bg-black/75 px-5 pt-3 pb-2 text-label-mono text-[0.6rem] text-fog backdrop-blur-md transition-colors hover:text-volt lg:hidden"
      >
        <span>Scroll</span>
        <span aria-hidden className="relative h-6 w-px overflow-hidden bg-bone/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-hint bg-volt motion-reduce:animate-none" />
        </span>
      </button>
    </section>
  );
}
