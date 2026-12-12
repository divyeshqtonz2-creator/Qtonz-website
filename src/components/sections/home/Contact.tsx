import { KineticText } from "@/components/motion/KineticText";
import { Magnetic } from "@/components/motion/Magnetic";
import { Marquee } from "@/components/motion/Marquee";
import { RouteLink } from "@/components/navigation/RouteLink";
import { ArrowUpRight, Diamond } from "@/components/ui/icons";

/** Section 11 — closing statement on a full volt field with one unmistakable action. */
export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="theme-light relative isolate overflow-hidden bg-volt py-section text-ink"
    >
      <Marquee duration={45} className="pointer-events-none absolute inset-x-0 bottom-6 -z-10 opacity-15">
        <span
          aria-hidden
          className="flex items-center gap-10 pr-10 font-display-wide text-display-xl font-bold uppercase"
        >
          Let’s talk <Diamond className="size-10" /> Let’s talk <Diamond className="size-10" />
        </span>
      </Marquee>
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="mb-8 flex items-center gap-3 text-label-mono">
            <span aria-hidden className="size-1.5 rotate-45 bg-ink" />
            10 — Contact
          </p>
          <KineticText
            as="h2"
            id="contact-title"
            splitBy="words"
            className="max-w-[12ch] font-display-wide text-display-xl font-semibold uppercase"
          >
            Let’s create what’s next.
          </KineticText>
        </div>
        <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:items-end">
          <Magnetic strength={0.25}>
            <RouteLink
              href="/contact"
              label="The contact page"
              cursor="Contact"
              className="group grid size-44 place-items-center rounded-full bg-ink text-volt transition-transform duration-700 ease-expo hover:scale-105 md:size-56"
            >
              <span className="flex flex-col items-center gap-3 text-center text-label-mono">
                <ArrowUpRight className="size-8 transition-transform duration-500 ease-expo group-hover:translate-x-1 group-hover:-translate-y-1" />
                Start a conversation
              </span>
            </RouteLink>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
