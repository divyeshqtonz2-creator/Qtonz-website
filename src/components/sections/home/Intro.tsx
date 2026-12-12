import { Section } from "@/components/layout/Section";
import { KineticHover } from "@/components/motion/KineticHover";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { ScrubText } from "@/components/motion/ScrubText";
import { Logo } from "@/components/shared/Logo";
import { BRAND } from "@/lib/seo/site";

/** The three movements come straight from the supplied hero description — nothing invented. */
const MOVEMENTS = [
  { verb: "Build", object: "Products" },
  { verb: "Create", object: "Possibilities" },
  { verb: "Shape", object: "Digital experiences" },
];

/** Section 2 — storytelling introduction: scroll-lit statement, tagline, three movements. */
export function Intro() {
  return (
    <Section id="intro" theme="light" aria-labelledby="intro-title" className="overflow-hidden">
      <div className="container-site">
        <p className="mb-10 flex items-center gap-3 text-label-mono text-muted">
          <ScrambleText text="01" className="text-fg" />
          <span aria-hidden className="h-px w-10 bg-line" />
          Introducing Qtonz
        </p>
        <ScrubText
          as="h2"
          id="intro-title"
          className="max-w-[22ch] font-display-normal text-[clamp(2rem,5.2vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.03em]"
        >
          Qtonz is a product-led technology company. We build products, create possibilities and shape digital
          experiences.
        </ScrubText>

        <div className="mt-section-sm grid gap-14 lg:grid-cols-12 lg:items-end">
          <div className="relative lg:col-span-5">
            <Parallax speed={0.15}>
              <Logo variant="mark" className="h-40 text-fg md:h-56" label="" />
            </Parallax>
            <p className="mt-10 font-display-wide text-display-md font-semibold uppercase">{BRAND.tagline}</p>
          </div>

          <Reveal as="ol" stagger className="lg:col-span-6 lg:col-start-7">
            {MOVEMENTS.map((m, i) => (
              <li
                key={m.verb}
                data-reveal-item
                className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-t border-line py-7 last:border-b md:grid-cols-[4rem_1fr_auto]"
              >
                <span className="text-label-mono text-muted">0{i + 1}</span>
                <span className="font-display-wide text-display-md font-semibold uppercase">
                  <KineticHover text={m.verb} />
                </span>
                <span className="col-start-2 text-lead text-muted md:col-start-3 md:text-right">{m.object}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
