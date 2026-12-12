import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/Button";
import { PRIMARY_NAV } from "@/config/navigation";

export const metadata = { title: "Page not found", robots: { index: false, follow: false } };

/** Custom 404: oversized outlined numerals with the diamond as the zero, plus ways back in. */
export default function NotFound() {
  return (
    <SiteShell>
      <section
        aria-labelledby="nf-title"
        className="theme-dark relative isolate overflow-hidden pt-[calc(var(--spacing-header)+3rem)] pb-section bg-aurora"
      >
        <div className="container-site">
          <p className="text-label-mono text-volt">Error 404 · Node not found</p>
          <p
            aria-hidden
            className="mt-8 flex items-center gap-[0.06em] font-display-condensed text-[clamp(8rem,34vw,30rem)] leading-[0.8] font-bold text-outline select-none"
          >
            4
            <span className="mx-[0.08em] inline-block size-[0.52em] rotate-45 animate-float rounded-[12%] border-[0.035em] border-volt motion-reduce:animate-none" />
            4
          </p>
          <h1 id="nf-title" className="mt-10 font-display-wide text-display-lg font-semibold uppercase">
            Lost in the ecosystem.
          </h1>
          <p className="mt-6 max-w-lg text-lead text-muted">The page you’re looking for doesn’t exist or has moved.</p>
          <div className="mt-10">
            <Button href="/" arrow magnetic size="lg">
              Back to home
            </Button>
          </div>
          <nav aria-label="Other pages" className="mt-section-sm border-t border-line pt-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {PRIMARY_NAV.filter((n) => n.href !== "/").map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-label-mono text-muted transition-colors hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </SiteShell>
  );
}
