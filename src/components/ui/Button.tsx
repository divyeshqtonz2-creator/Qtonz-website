import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { ArrowRight } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-accent text-accent-fg hover:shadow-glow-volt",
  secondary: "border border-line text-fg hover:border-fg",
  ghost: "text-fg hover:bg-fg/5",
  inverse: "bg-fg text-bg",
};
const SIZES: Record<Size, string> = {
  sm: "h-10 gap-2 px-4 text-[0.65rem]",
  md: "h-13 gap-3 px-6 text-[0.7rem]",
  lg: "h-16 gap-4 px-8 text-xs",
};

interface Common {
  variant?: Variant;
  size?: Size;
  /** Trailing arrow that slides on hover. */
  arrow?: boolean;
  /** Pull toward the pointer (desktop only). */
  magnetic?: boolean;
  /** Custom cursor label, e.g. "Explore". */
  cursor?: string;
  className?: string;
  children: ReactNode;
}
type AsLink = Common & { href: string; external?: boolean } & Omit<
    ComponentProps<typeof Link>,
    "href" | "className" | "children"
  >;
type AsButton = Common & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

/**
 * Primary action element. Renders a Next <Link> when `href` is set, otherwise a <button>
 * (type="button" by default so it never submits forms by accident).
 */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", arrow = false, magnetic = false, cursor, className, children } = props;
  const classes = cn(
    "group/btn relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-mono font-medium tracking-[0.18em] whitespace-nowrap uppercase transition-[background-color,color,border-color,box-shadow,transform] duration-500 ease-expo select-none active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
  const inner = (
    <>
      <span className="relative">{children}</span>
      {arrow ? (
        <span className="relative -mr-1 inline-flex size-4 overflow-hidden" aria-hidden>
          <ArrowRight className="absolute transition-transform duration-500 ease-expo group-hover/btn:translate-x-5" />
          <ArrowRight className="absolute -translate-x-5 transition-transform duration-500 ease-expo group-hover/btn:translate-x-0" />
        </span>
      ) : null}
    </>
  );

  let el: ReactNode;
  if (props.href !== undefined) {
    const {
      href,
      external,
      variant: _v,
      size: _s,
      arrow: _a,
      magnetic: _m,
      cursor: _c,
      className: _cl,
      children: _ch,
      ...rest
    } = props;
    el = external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} data-cursor={cursor}>
        {inner}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    ) : (
      <Link href={href} className={classes} data-cursor={cursor} {...rest}>
        {inner}
      </Link>
    );
  } else {
    const {
      variant: _v,
      size: _s,
      arrow: _a,
      magnetic: _m,
      cursor: _c,
      className: _cl,
      children: _ch,
      href: _h,
      type = "button",
      ...rest
    } = props;
    el = (
      <button type={type} className={classes} data-cursor={cursor} {...rest}>
        {inner}
      </button>
    );
  }
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

/** Text link with an animated underline + optional arrow. */
export function TextLink({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const cls = cn(
    "group/link relative inline-flex items-center gap-2 font-medium text-fg after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-expo hover:after:origin-left hover:after:scale-x-100",
    className,
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
