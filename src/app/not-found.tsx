import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Container } from "@/components/layout/Container";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <Container className="flex min-h-[calc(100dvh-12rem)] flex-col justify-center py-20">
        <p className="font-mono text-xs tracking-[0.3em] text-volt uppercase">Error 404 · Node not found</p>
        <h1 className="mt-6 font-display-wide text-display-lg font-semibold uppercase">Lost in the ecosystem.</h1>
        <p className="mt-6 max-w-lg text-lg text-mist">The page you’re looking for doesn’t exist or has moved.</p>
        <Link
          href="/"
          className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-volt px-7 py-4 font-mono text-xs tracking-[0.2em] text-ink uppercase transition-transform duration-300 ease-expo hover:scale-[1.03]"
        >
          Back to home <span aria-hidden>→</span>
        </Link>
      </Container>
    </SiteShell>
  );
}
