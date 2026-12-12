import { Logo } from "@/components/shared/Logo";

/** Lightweight route-transition loading state (no blocking intro animation). */
export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="fixed inset-0 grid place-items-center bg-ink">
      <Logo variant="mark" className="h-14 animate-pulse text-bone" label="" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
