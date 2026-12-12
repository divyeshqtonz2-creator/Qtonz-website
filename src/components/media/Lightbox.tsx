"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { PlaceholderArt } from "@/components/media/PlaceholderArt";
import { isPlaceholderMedia, type MediaItem } from "@/components/media/types";
import { Badge } from "@/components/ui/Badge";
import { ChevronLeft, ChevronRight } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";

/**
 * Full-screen media viewer: ←/→ keys, on-screen prev/next, swipe on touch, captions,
 * counter, native video controls. Escape / close button / backdrop close it, and focus
 * returns to the thumbnail that opened it (native <dialog> behaviour).
 */
export function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
  label = "Gallery",
}: {
  items: MediaItem[];
  index: number | null;
  onIndexChange: (i: number) => void;
  onClose: () => void;
  label?: string;
}) {
  const open = index !== null;
  const current = open ? items[index] : undefined;
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null || items.length < 2) return;
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  return (
    <Modal open={open} onClose={onClose} title={label} hideTitle size="full" className="bg-void">
      {current ? (
        <div
          className="grid h-dvh grid-rows-[1fr_auto] gap-4 px-4 pt-20 pb-6 md:px-24 md:pt-24"
          onTouchStart={(e) => (touchX.current = e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="relative min-h-0" aria-live="polite">
            {current.type === "image" ? (
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            ) : current.type === "video" ? (
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                controls
                playsInline
                className="size-full object-contain"
                aria-label={current.alt}
              />
            ) : (
              <div className="absolute inset-0 m-auto aspect-[4/3] max-h-full max-w-full overflow-hidden rounded-md">
                <PlaceholderArt seed={current.seed} label={current.alt} />
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="text-label-mono text-mist tabular-nums">
                {String(index! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              {isPlaceholderMedia(current) ? <Badge tone="placeholder">Placeholder</Badge> : null}
              {current.caption ? <p className="text-sm text-fog">{current.caption}</p> : null}
            </div>
            {items.length > 1 ? (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="grid size-12 place-items-center rounded-full surface-glass hover:bg-bone/10"
                  aria-label="Previous item"
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="grid size-12 place-items-center rounded-full surface-glass hover:bg-bone/10"
                  aria-label="Next item"
                >
                  <ChevronRight />
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
