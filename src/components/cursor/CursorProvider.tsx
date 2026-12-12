"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useFinePointer, useReducedMotion } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/motion/gsap";

/**
 * Optional desktop cursor companion. The native cursor is NEVER hidden — this ring
 * trails it and morphs into a label pill over elements with `data-cursor="Label"`
 * (e.g. "View product", "Explore", "Open"). Links/buttons without a label get a
 * subtle focus ring. Active only for fine pointers without reduced motion, and can be
 * switched off by the visitor (persisted in localStorage).
 */
const STORAGE_KEY = "qtonz:cursor";
const CursorContext = createContext<{ available: boolean; enabled: boolean; setEnabled: (v: boolean) => void }>({
  available: false,
  enabled: false,
  setEnabled: () => {},
});

export const useCursor = () => useContext(CursorContext);

const listeners = new Set<() => void>();
const readPref = () => (typeof window === "undefined" ? true : localStorage.getItem(STORAGE_KEY) !== "off");
function usePreference() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    readPref,
    () => true,
  );
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const pref = usePreference();
  const available = fine && !reduced;
  const enabled = available && pref;

  const setEnabled = useCallback((v: boolean) => {
    localStorage.setItem(STORAGE_KEY, v ? "on" : "off");
    listeners.forEach((l) => l());
  }, []);

  return (
    <CursorContext.Provider value={{ available, enabled, setEnabled }}>
      {children}
      {enabled ? <CursorFollower /> : null}
    </CursorContext.Provider>
  );
}

function CursorFollower() {
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [mode, setMode] = useState<"idle" | "link" | "label" | "hidden">("hidden");

  useEffect(() => {
    const el = ring.current;
    if (!el) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    let first = true;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (first) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        first = false;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      setMode((m) => (m === "hidden" ? "idle" : m));
    };
    const over = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled?.dataset.cursor) {
        setLabel(labelled.dataset.cursor);
        setMode("label");
      } else if (target?.closest("a, button, [role='button'], input, textarea, select, summary, label")) {
        setLabel(null);
        setMode("link");
      } else {
        setLabel(null);
        setMode("idle");
      }
    };
    const leaveWindow = () => setMode("hidden");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leaveWindow);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leaveWindow);
    };
  }, []);

  return (
    <div
      ref={ring}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[9999]"
      style={{ transform: "translate3d(-100px,-100px,0)" }}
    >
      <div
        data-mode={mode}
        className="-translate-x-1/2 -translate-y-1/2 transition-[width,height,opacity,background-color,border-color,border-radius] duration-500 ease-expo data-[mode=hidden]:opacity-0 data-[mode=idle]:size-9 data-[mode=idle]:rounded-full data-[mode=idle]:border data-[mode=idle]:border-bone/40 data-[mode=label]:h-24 data-[mode=label]:w-24 data-[mode=label]:rounded-full data-[mode=label]:bg-volt data-[mode=link]:size-14 data-[mode=link]:rounded-full data-[mode=link]:border data-[mode=link]:border-volt data-[mode=link]:bg-volt/10"
      >
        <span
          className="absolute inset-0 grid place-items-center px-2 text-center text-label-mono text-[0.6rem] font-medium text-ink transition-opacity duration-300 data-[on=false]:opacity-0"
          data-on={mode === "label"}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
