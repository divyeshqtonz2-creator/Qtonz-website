import { cn } from "@/lib/utils/cn";

/** Fluid site container with responsive gutters (max 120rem). */
export function Container({
  as: Tag = "div",
  className,
  children,
}: {
  as?: "div" | "section" | "header" | "footer" | "main";
  className?: string;
  children: React.ReactNode;
}) {
  return <Tag className={cn("container-site", className)}>{children}</Tag>;
}
