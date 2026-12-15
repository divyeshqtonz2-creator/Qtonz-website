import { KineticText } from "@/components/motion/KineticText";
import { Magnetic } from "@/components/motion/Magnetic";
import { Marquee } from "@/components/motion/Marquee";
import { RouteLink } from "@/components/navigation/RouteLink";
import { ArrowUpRight, Diamond } from "@/components/ui/icons";

/**
 * Closing block shared by the homepage and the inner pages: a black field with an orange
 * horizon rising from the bottom edge, an outlined band of drifting words, one kinetic
 * line and one round action. Orange is light here, never the surface.
 */
export function ClosingCTA({
  id,
  titleId = "closing-title",
  eyebrow = "Contact",
  title = "Let’s create what’s next.",
  action = "Start a conversation",
  href = "/contact",
  band = "Let’s talk",
}: {
  id?: string;
  titleId?: string;
  eyebrow?: string;
  title?: string;
  action?: string;
  href?: string;
  /** Words drifting behind the block. */
  band?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      data-closing
      className="theme-dark relative isolate overflow-hidden bg-black pt-section pb-[calc(var(--spacing-section,8rem)+6rem)] text-bone"
    >
      {/* hairline that separates the block from the page above */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-volt/50 to-transparent"
      />
      {/* horizon: the lit edge of a huge disc, with its glow spilling upwards */}
      <div
        aria-hidden
        data-closing-horizon
        className="pointer-events-none absolute top-full left-1/2 -z-20 aspect-square w-[220vw] -translate-x-1/2 -translate-y-[7rem] rounded-full border-t border-volt/70 bg-[radial-gradient(ellipse_at_top,rgb(255_106_0/0.22),transparent_38%)] shadow-[0_-30px_120px_rgb(255_106_0/0.28),inset_0_40px_90px_rgb(255_106_0/0.12)] md:w-[150vw] md:-translate-y-[11rem]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-20 h-2/3 bg-[radial-gradient(60%_70%_at_50%_100%,rgb(255_106_0/0.16),transparent_70%)]"
      />
      <Marquee duration={45} className="pointer-events-none absolute inset-x-0 bottom-6 -z-10 md:bottom-10">
        <span
          aria-hidden
          className="flex items-center gap-10 pr-10 font-display-wide text-display-xl font-bold text-transparent uppercase [-webkit-text-stroke:1px_rgb(255_138_42/0.32)]"
        >
          {band} <Diamond className="size-8 text-volt/40" /> {band} <Diamond className="size-8 text-volt/40" />
        </span>
      </Marquee>
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="mb-8 flex items-center gap-3 text-label-mono text-volt">
            <span aria-hidden className="size-1.5 rotate-45 bg-volt" />
            {eyebrow}
          </p>
          <KineticText
            as="h2"
            id={titleId}
            splitBy="words"
            className="max-w-[12ch] font-display-wide text-display-xl font-semibold uppercase"
          >
            {title}
          </KineticText>
        </div>
        <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:items-end">
          <Magnetic strength={0.25}>
            <RouteLink
              href={href}
              label={action}
              cursor={eyebrow}
              className="group relative grid size-44 place-items-center rounded-full border border-volt/60 bg-black/60 text-volt shadow-[0_0_60px_rgb(255_106_0/0.25),inset_0_0_40px_rgb(255_106_0/0.12)] backdrop-blur-sm transition-[transform,background-color,color,box-shadow] duration-700 ease-expo hover:scale-105 hover:bg-volt hover:text-black hover:shadow-[0_0_90px_rgb(255_106_0/0.45)] md:size-56"
            >
              <span
                aria-hidden
                className="absolute -inset-3 rounded-full border border-dashed border-volt/25 motion-safe:animate-[spin_40s_linear_infinite]"
              />
              <span className="flex flex-col items-center gap-3 px-6 text-center text-label-mono">
                <ArrowUpRight className="size-8 transition-transform duration-500 ease-expo group-hover:translate-x-1 group-hover:-translate-y-1" />
                {action}
              </span>
            </RouteLink>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
