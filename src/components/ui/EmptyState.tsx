import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/** Honest empty state for sections whose verified content has not been published yet. */
export function EmptyState({
  title,
  children,
  className,
}: {
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-empty-state=""
      className={cn(
        "flex flex-col items-start gap-5 border-t border-line py-12 md:flex-row md:items-center",
        className,
      )}
    >
      <span
        aria-hidden
        className="grid size-14 shrink-0 rotate-45 place-items-center rounded-md border border-dashed border-line"
      >
        <span className="size-2 rounded-[1px] bg-accent light:bg-fg" />
      </span>
      <div>
        <p className="font-display-normal text-subheading font-semibold">{title}</p>
        {children ? <p className="mt-1 max-w-xl text-muted">{children}</p> : null}
      </div>
    </div>
  );
}
