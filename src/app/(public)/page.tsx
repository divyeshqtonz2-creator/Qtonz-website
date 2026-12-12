import { Container } from "@/components/layout/Container";
import { KineticText } from "@/components/motion/KineticText";
import { PageTransition } from "@/components/motion/PageTransition";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/Button";

/** Temporary foundation page — replaced by the Living Ecosystem homepage in the public-website stage. */
export default function FoundationPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden bg-aurora">
        <div
          aria-hidden
          className="absolute inset-0 bg-grid-lines [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)] opacity-30"
        />
        <Container className="relative grid min-h-dvh items-center gap-12 pt-32 pb-20 md:grid-cols-[auto_1fr]">
          <Logo variant="mark" className="h-28 animate-float text-volt md:h-44" label="Qtonz mark" />
          <div className="max-w-3xl">
            <p className="text-label-mono text-volt">Stage 2 · Design system</p>
            <KineticText
              as="h1"
              trigger="mount"
              className="mt-5 font-display-wide text-display-md font-semibold uppercase"
            >
              The Living Ecosystem
            </KineticText>
            <p className="mt-6 max-w-xl text-lead text-muted">
              The foundation and visual system of the new Qtonz platform are in place. The public experience and the
              Qtonz Control Center are built in the next stages.
            </p>
            <div className="mt-10">
              <Button href="/design-system" arrow magnetic cursor="Explore">
                View the design system
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
