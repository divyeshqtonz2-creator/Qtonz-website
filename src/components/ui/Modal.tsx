"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Close } from "@/components/ui/icons";
import { lockScroll, unlockScroll } from "@/lib/motion/scroll";
import { cn } from "@/lib/utils/cn";

/**
 * Accessible modal built on the native <dialog> (top layer, focus trapping, inert
 * background, Escape, focus restoration — all handled by the browser). Entry/exit use
 * CSS @starting-style transitions; older browsers simply show/hide.
 */
export function Modal({
  open,
  onClose,
  title,
  hideTitle = false,
  size = "md",
  theme = "dark",
  className,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  hideTitle?: boolean;
  size?: "sm" | "md" | "lg" | "full";
  theme?: "dark" | "light";
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      lockScroll();
      return () => {
        unlockScroll();
      };
    }
    if (!open && d.open) d.close();
  }, [open]);

  const sizes = {
    sm: "w-[min(92vw,28rem)] rounded-lg",
    md: "w-[min(92vw,44rem)] rounded-xl",
    lg: "w-[min(94vw,72rem)] rounded-xl",
    full: "h-dvh max-h-none w-screen max-w-none rounded-none",
  } as const;

  return (
    <dialog
      ref={ref}
      aria-label={hideTitle ? title : undefined}
      aria-labelledby={hideTitle ? undefined : titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        // Fires on any close, including a browser force-close: keep React state in sync.
        if (open) onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        theme === "light" ? "theme-light" : "theme-dark",
        "m-auto max-h-[90dvh] overflow-auto p-0 shadow-deep backdrop:bg-void/70 backdrop:backdrop-blur-md",
        "opacity-0 transition-[opacity,transform,overlay,display] transition-discrete duration-500 ease-expo not-open:translate-y-6 open:translate-y-0 open:opacity-100 starting:open:translate-y-6 starting:open:opacity-0",
        sizes[size],
        className,
      )}
    >
      {open ? (
        <div className="relative">
          <div
            className={cn(
              "flex items-start justify-between gap-6",
              size === "full" ? "absolute inset-x-0 top-0 z-10 p-5 md:p-8" : "px-6 pt-6 md:px-10 md:pt-10",
            )}
          >
            {hideTitle ? (
              <span />
            ) : (
              <h2 id={titleId} className="font-display-normal text-heading font-semibold">
                {title}
              </h2>
            )}
            <button
              type="button"
              onClick={onClose}
              className="grid size-11 shrink-0 place-items-center rounded-full surface-glass transition-transform duration-300 hover:rotate-90"
              aria-label="Close dialog"
            >
              <Close />
            </button>
          </div>
          <div className={cn(size === "full" ? "" : "px-6 pt-6 pb-8 md:px-10 md:pb-10")}>{children}</div>
        </div>
      ) : null}
    </dialog>
  );
}
