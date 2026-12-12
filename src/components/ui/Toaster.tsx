"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Close, Diamond } from "@/components/ui/icons";
import { dismiss, getToasts, subscribeToasts, type Toast } from "@/lib/ui/toast";

const EMPTY: Toast[] = [];

function ToastItem({ toast }: { toast: Toast }) {
  useEffect(() => {
    const t = setTimeout(() => dismiss(toast.id), 5000);
    return () => clearTimeout(t);
  }, [toast.id]);
  return (
    <li className="pointer-events-auto flex items-center gap-3 rounded-full py-2 pr-2 pl-4 text-sm text-bone shadow-deep surface-glass transition-[opacity,translate] duration-500 ease-expo starting:translate-y-4 starting:opacity-0">
      <Diamond className="size-3 shrink-0 text-volt" />
      <span>{toast.message}</span>
      <button
        type="button"
        onClick={() => dismiss(toast.id)}
        aria-label="Dismiss message"
        className="grid size-8 shrink-0 place-items-center rounded-full text-mist transition-colors hover:bg-bone/10 hover:text-bone"
      >
        <Close className="size-4" />
      </button>
    </li>
  );
}

/** Polite status messages (e.g. "Products is in build"). Mounted once in the root layout. */
export function Toaster() {
  const toasts = useSyncExternalStore(subscribeToasts, getToasts, () => EMPTY);
  return (
    <ul
      role="status"
      aria-live="polite"
      className="theme-dark pointer-events-none fixed inset-x-4 bottom-6 z-[70] flex flex-col items-center gap-2"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </ul>
  );
}
