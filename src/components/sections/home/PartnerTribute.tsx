import { ScrollSlide } from "@/components/motion/ScrollSlide";
import { ScrubText } from "@/components/motion/ScrubText";
import { Reveal } from "@/components/motion/Reveal";
import { RouteButton } from "@/components/navigation/RouteLink";
import { Logo } from "@/components/shared/Logo";

/**
 * Official partner, when there is exactly one: a thank-you rather than a list. Qtonz and
 * the partner are joined by a live line, and the message lights up word by word on scroll.
 * The partner is shown by name only (no third-party logo without an approved asset).
 */
export function PartnerTribute({
  name,
  eyebrow = "03 - Official partner",
  showLink = true,
}: {
  name: string;
  eyebrow?: string;
  /** The link to the partners page (off on that page itself). */
  showLink?: boolean;
}) {
  return (
    <section
      id="partners"
      aria-labelledby="partners-title"
      className="theme-dark relative isolate overflow-hidden bg-void py-section text-center"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[120vmin] -translate-1/2 bg-[radial-gradient(closest-side,rgb(255_106_0/0.26),transparent)]"
      />
      {/* giant ghost words drifting behind */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none">
        {[0, 1].map((r) => (
          <ScrollSlide key={r} from={r ? -30 : 0} to={r ? 0 : -30} className="w-max">
            <span className="block font-display-wide text-[22vw] leading-[0.9] font-bold whitespace-nowrap text-fg/[0.04] uppercase">
              Thank you · Thank you · Thank you ·
            </span>
          </ScrollSlide>
        ))}
      </div>

      <div className="container-site flex flex-col items-center">
        <p className="flex items-center gap-3 text-label-mono text-volt">
          <span aria-hidden className="size-1.5 rotate-45 bg-volt" />
          {eyebrow}
        </p>

        <Reveal className="mt-12 flex w-full max-w-2xl items-center gap-4 md:gap-6">
          <span className="grid size-20 shrink-0 place-items-center rounded-full border border-line bg-raised text-fg md:size-28">
            <Logo variant="mark" className="h-1/2" label="Qtonz" />
          </span>
          <span
            aria-hidden
            className="relative h-px flex-1 bg-[linear-gradient(to_right,transparent,var(--color-volt),transparent)]"
          >
            <span className="partner-spark absolute top-1/2 size-2.5 -translate-1/2 rounded-full bg-volt shadow-glow-volt" />
          </span>
          <span
            data-partner-name
            className="grid size-20 shrink-0 place-items-center rounded-full border border-volt/60 bg-raised font-display-normal text-lg font-semibold shadow-glow-volt md:size-28 md:text-2xl"
          >
            {name}
          </span>
        </Reveal>

        <ScrubText
          as="h2"
          id="partners-title"
          className="mt-14 max-w-[12ch] font-display-wide text-[clamp(2.6rem,8vw,9rem)] leading-[0.9] font-semibold tracking-[-0.04em] uppercase"
        >
          {`Thanks, ${name}, for everything.`}
        </ScrubText>

        <Reveal className="mt-10 flex flex-col items-center gap-8">
          <p className="max-w-md text-lead text-muted">{name} is the official partner of Qtonz.</p>
          {showLink ? (
            <RouteButton href="/partners" label="The partners page" variant="secondary" arrow magnetic>
              Our partner
            </RouteButton>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
