import { previewEnabled } from "@/lib/content";

/** Small fixed chip shown on every public page while placeholder preview is on. */
export function PreviewNotice() {
  if (!previewEnabled()) return null;
  return (
    <p
      data-testid="preview-notice"
      className="pointer-events-none fixed bottom-4 left-16 z-40 hidden rounded-full border border-dashed border-signal/70 bg-ink/80 px-3 py-1.5 text-label-mono text-[0.55rem] text-signal backdrop-blur md:block"
    >
      Preview · placeholder content is labelled and never published
    </p>
  );
}
