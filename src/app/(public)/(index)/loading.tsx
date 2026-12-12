import { Skeleton } from "@/components/ui/Loader";

/**
 * Loading state for public pages: a skeleton of the page opening (eyebrow, headline,
 * intro, visual) inside the site chrome, so navigation never flashes a blank screen.
 */
export default function PublicLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="theme-dark min-h-dvh bg-bg pt-[calc(var(--spacing-header)+clamp(2.5rem,7vw,6rem))] pb-section"
    >
      <span className="sr-only">Loading…</span>
      <div className="container-site" aria-hidden>
        <Skeleton className="h-3 w-40" />
        <Skeleton className="mt-8 h-[clamp(3rem,9vw,8rem)] w-4/5" />
        <Skeleton className="mt-4 h-[clamp(3rem,9vw,8rem)] w-1/2" />
        <Skeleton className="mt-12 h-5 w-full max-w-xl" />
        <Skeleton className="mt-3 h-5 w-full max-w-md" />
        <Skeleton className="mt-16 aspect-[21/9] w-full rounded-xl" />
      </div>
    </div>
  );
}
