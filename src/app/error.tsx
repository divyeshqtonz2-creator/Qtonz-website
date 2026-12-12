"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Route-level error boundary. Never shows stack traces or internal messages to visitors. */
export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="container-site flex min-h-dvh flex-col justify-center py-20">
      <p className="font-mono text-xs tracking-[0.3em] text-volt uppercase">Something went wrong</p>
      <h1 className="mt-6 font-display-wide text-display-md font-semibold uppercase">A connection dropped.</h1>
      <p className="mt-6 max-w-lg text-lg text-mist">
        An unexpected error occurred. Please try again.
        {error.digest ? <span className="mt-2 block font-mono text-xs">Reference: {error.digest}</span> : null}
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-volt px-7 py-4 font-mono text-xs tracking-[0.2em] text-ink uppercase"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-graphite px-7 py-4 font-mono text-xs tracking-[0.2em] uppercase"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
