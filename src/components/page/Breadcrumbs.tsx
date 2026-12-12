import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-label-mono text-[0.62rem] text-muted">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-3">
            {i > 0 ? <span aria-hidden className="size-1 rotate-45 bg-current opacity-60" /> : null}
            {c.href ? (
              <Link href={c.href} className={cn("transition-colors hover:text-fg")}>
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-fg">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
