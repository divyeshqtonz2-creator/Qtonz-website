import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/shared/Logo";

/** Temporary foundation page — replaced by the Living Ecosystem homepage in the public-website stage. */
export default function FoundationPage() {
  return (
    <Container className="grid min-h-[calc(100dvh-12rem)] items-center gap-12 py-16 md:grid-cols-[auto_1fr]">
      <Logo variant="mark" className="h-28 text-volt md:h-44" label="Qtonz mark" />
      <div className="max-w-3xl">
        <p className="font-mono text-xs tracking-[0.3em] text-volt uppercase">Stage 1 · Foundation</p>
        <h1 className="mt-5 font-display-wide text-display-md font-semibold uppercase">The Living Ecosystem</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
          The technical foundation for the new Qtonz digital platform is in place. The public experience and the Qtonz
          Control Center are built in the next stages.
        </p>
      </div>
    </Container>
  );
}
