"use client";

/** Minimal toast store (no dependency): `notify()` from anywhere, <Toaster /> renders. */
export interface Toast {
  id: number;
  message: string;
}

let toasts: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function notify(message: string) {
  // the same message again just restarts its timer instead of stacking
  toasts = [...toasts.filter((t) => t.message !== message), { id: nextId++, message }].slice(-3);
  emit();
}
export function dismiss(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}
export const subscribeToasts = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
export const getToasts = () => toasts;
