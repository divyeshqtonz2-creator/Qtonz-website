import { Badge } from "@/components/ui/Badge";

/** Marks a detail page that shows a sample record (placeholder preview only). */
export function SampleNote({ children = "Sample record · shown for design review only" }: { children?: string }) {
  return (
    <Badge tone="placeholder" className="h-auto min-h-7 max-w-full py-1.5 leading-relaxed !whitespace-normal">
      {children}
    </Badge>
  );
}
