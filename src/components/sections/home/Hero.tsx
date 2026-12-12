"use client";

import { useCallback, useRef, useState } from "react";
import { KineticText } from "@/components/motion/KineticText";
import { Reveal } from "@/components/motion/Reveal";
import { Scene3D } from "@/components/three/Scene3D";
import { Button } from "@/components/ui/Button";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { scrollToTarget } from "@/lib/motion/scroll";
import { cn } from "@/lib/utils/cn";

/**
 * Each of the seven nodes of the 3D mark is one area of the ecosystem. Hovering a node
 * highlights its area; clicking it (or the matching link in the index) scrolls there.
 */
export const ECOSYSTEM_NODES = [
  { label: "Products", target: "#products" },
  { label: "Partners", target: "#partners" },
  { label: "Infrastructure", target: "#infrastructure" },
  { label: "Life at Qtonz", target: "#culture" },
  { label: "Leadership", target: "#leadership" },
  { label: "Insights", target: "#insights" },
  { label: "Journey", target: "#journey" },
] as const;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const [node, setNode] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const select = useCallback((i: number) => {
    const n = ECOSYSTEM_NODES[i];
    if (n) scrollToTarget(n.target);
  }, []);

  useGSAP(
    () => {
      if (reduced || !root.current) return;
      // scrolling away: the 3D object turns and recedes, the copy lifts out
      gsap.to(content.current, {
        yPercent: -18,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            progress.current = self.progress;
          },
        },
      });
    },
    { scope: root, dependencies: [reduced] },
  );

  return (
    <section
      ref={root}
      id="top"
      aria-labelledby="hero-title"
      className="theme-dark relative h-svh min-h-[38rem] overflow-hidden bg-void"
    >
      <Scene3D className="absolute inset-0" intro progress={progress} onHover={setNode} onSelect={select} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--color-void)_4%,transparent_46%),linear-gradient(to_right,rgb(5_6_7/0.55),transparent_60%)]"
      />

      <div
        ref={content}
        className="pointer-events-none relative container-site flex h-full flex-col justify-end pb-24 md:pb-28"
      >
        <Reveal effect="fade" delay={0.2}>
          <p className="flex items-center gap-3 text-label-mono text-volt">
            <span aria-hidden className="size-1.5 rotate-45 bg-volt" />
            Qtonz · The Living Ecosystem
          </p>
        </Reveal>
        <KineticText
          as="h1"
          id="hero-title"
          trigger="mount"
          splitBy="words"
          delay={0.35}
          className="mt-5 max-w-[14ch] font-display-wide text-[clamp(2.5rem,6.2vw,7rem)] leading-[0.9] font-semibold tracking-[-0.035em] uppercase"
        >
          We build what moves tomorrow.
        </KineticText>
        <Reveal effect="rise" delay={0.9} className="mt-7 flex flex-col gap-8 md:mt-9">
          <p className="max-w-md text-lead text-fog">
            Building products, creating possibilities and shaping digital experiences.
          </p>
          <div className="pointer-events-auto flex flex-wrap items-center gap-4">
            <Button arrow magnetic cursor="Explore" onClick={() => scrollToTarget("#intro")}>
              Explore the ecosystem
            </Button>
            <Button
              variant="secondary"
              onClick={() => scrollToTarget("#products")}
              className="bg-void/40 backdrop-blur"
            >
              Our products
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Ecosystem index: the keyboard / no-3D equivalent of clicking the nodes */}
      <nav
        aria-label="Explore the ecosystem"
        className="absolute right-gutter bottom-24 hidden text-right lg:block xl:bottom-28"
      >
        <p className="mb-3 text-label-mono text-[0.6rem] text-mist">
          {node === null ? "Hover or click a node" : `Node ${String(node + 1).padStart(2, "0")} · click to explore`}
        </p>
        <ul className="flex flex-col items-end gap-1">
          {ECOSYSTEM_NODES.map((n, i) => (
            <li key={n.target}>
              <a
                href={n.target}
                data-cursor="Explore"
                className={cn(
                  "group flex items-center gap-3 py-0.5 text-label-mono text-[0.65rem] transition-colors duration-300 hover:text-volt",
                  node === i ? "text-volt" : "text-fog/70",
                )}
              >
                {n.label}
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 rotate-45 bg-current transition-transform duration-300 group-hover:scale-150",
                    node === i && "scale-150",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        onClick={() => scrollToTarget("#intro")}
        data-cursor="Scroll"
        className="group absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-label-mono text-[0.6rem] text-fog transition-colors hover:text-volt"
      >
        <span>Scroll</span>
        <span aria-hidden className="relative h-10 w-px overflow-hidden bg-bone/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-hint bg-volt motion-reduce:animate-none" />
        </span>
      </button>
    </section>
  );
}
