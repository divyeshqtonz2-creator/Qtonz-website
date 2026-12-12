import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

export interface PagerLink {
  href: string;
  label: string;
}

/** Previous / next navigation between sibling records (products, events, profiles, articles). */
export function PrevNext({
  label,
  prev,
  next,
  all,
}: {
  /** e.g. "Product navigation" */
  label: string;
  prev?: PagerLink | null;
  next?: PagerLink | null;
  all: PagerLink;
}) {
  const item = (link: PagerLink | null | undefined, dir: "prev" | "next") =>
    link ? (
      <Link
        href={link.href}
        rel={dir}
        data-cursor={dir === "prev" ? "Previous" : "Next"}
        className={cn("group flex flex-col gap-3 py-10", dir === "next" && "md:items-end md:text-right")}
      >
        <span className="flex items-center gap-3 text-label-mono text-muted">
          {dir === "prev" ? <ArrowRight className="size-4 rotate-180" /> : null}
          {dir === "prev" ? "Previous" : "Next"}
          {dir === "next" ? <ArrowRight className="size-4" /> : null}
        </span>
        <span className="font-display-wide text-display-md font-semibold uppercase transition-colors duration-300 group-hover:text-accent light:group-hover:text-pulse-deep">
          {link.label}
        </span>
      </Link>
    ) : (
      <span />
    );
  return (
    <nav aria-label={label} className="border-t border-line">
      <div className="container-site grid md:grid-cols-2 md:divide-x md:divide-line">
        {item(prev, "prev")}
        <div className="md:pl-10">{item(next, "next")}</div>
      </div>
      <div className="container-site border-t border-line py-6">
        <Link href={all.href} className="text-label-mono text-muted transition-colors hover:text-fg">
          ← {all.label}
        </Link>
      </div>
    </nav>
  );
}

/** Neighbours of `slug` in an ordered list (no wrap-around). */
export function neighbours<T extends { slug: string }>(items: T[], slug: string) {
  const i = items.findIndex((x) => x.slug === slug);
  return { prev: i > 0 ? items[i - 1]! : null, next: i >= 0 && i < items.length - 1 ? items[i + 1]! : null };
}
