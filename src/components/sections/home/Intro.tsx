import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { ScrollSlide } from "@/components/motion/ScrollSlide";
import { ScrubText } from "@/components/motion/ScrubText";
import { Logo } from "@/components/shared/Logo";
import { BRAND } from "@/lib/seo/site";
import { cn } from "@/lib/utils/cn";

/** The three movements come straight from the supplied hero description — nothing invented. */
const MOVEMENTS = [
  { verb: "Build", object: "Products" },
  { verb: "Create", object: "Possibilities" },
  { verb: "Shape", object: "Digital experiences" },
];

/**
 * Section 2 — introduction. A centred statement lights up word by word as you scroll,
 * then the three movements slide across the screen in opposite directions.
 */
export function Intro({ statement }: { statement: string }) {
  return (
    <Section id="intro" theme="dark" aria-labelledby="intro-title" className="overflow-hidden bg-void">
      <span
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[70vh] w-[90vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(255_106_0/0.22),transparent)]"
      />
      <div className="container-site text-center">
        <p className="mb-10 flex items-center justify-center gap-3 text-label-mono text-volt">
          <ScrambleText text="01" />
          <span aria-hidden className="h-px w-10 bg-volt/50" />
          Introducing Qtonz
        </p>
        <ScrubText
          as="h2"
          id="intro-title"
          className="mx-auto max-w-[20ch] font-display-normal text-[clamp(2.1rem,5.6vw,6rem)] leading-[1.02] font-semibold tracking-[-0.03em]"
        >
          {statement}
        </ScrubText>
      </div>

      <ol aria-label="What we do" className="mt-section-sm flex flex-col gap-2 md:gap-4">
        {MOVEMENTS.map((m, i) => (
          <li key={m.verb} className="overflow-hidden">
            <ScrollSlide from={i % 2 ? 4 : -14} to={i % 2 ? -14 : 4} className="w-max px-gutter">
              <span className="flex items-baseline gap-6 whitespace-nowrap md:gap-10">
                <span
                  className={cn(
                    "font-display-wide text-[clamp(4rem,15vw,15rem)] leading-[0.86] font-bold tracking-[-0.04em] uppercase",
                    i === 1 ? "text-volt" : "text-outline",
                  )}
                >
                  {m.verb}
                </span>
                <span className="text-lead text-muted md:text-heading">{m.object}</span>
                <span
                  aria-hidden
                  className="font-display-wide text-[clamp(4rem,15vw,15rem)] leading-[0.86] font-bold tracking-[-0.04em] text-fg/[0.06] uppercase"
                >
                  {m.verb}
                </span>
              </span>
            </ScrollSlide>
          </li>
        ))}
      </ol>

      <Reveal className="container-site mt-section-sm flex flex-col items-center gap-8 text-center">
        <Logo variant="mark" className="h-24 text-volt md:h-32" label="" />
        <p className="font-display-wide text-display-md font-semibold uppercase">{BRAND.tagline}</p>
      </Reveal>
    </Section>
  );
}
