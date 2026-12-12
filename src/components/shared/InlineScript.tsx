"use client";

/**
 * Inline script that runs during HTML parsing on full page loads (pattern from the
 * Next.js "Preventing flash before hydration" guide). type flips to text/plain on the
 * client so React doesn't warn or re-run it.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
