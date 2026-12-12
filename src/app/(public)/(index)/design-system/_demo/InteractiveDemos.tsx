"use client";

import { useState } from "react";
import { useCursor } from "@/components/cursor/CursorProvider";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { scrollToTarget } from "@/lib/motion/scroll";

export function ModalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="inverse" onClick={() => setOpen(true)} arrow>
        Open modal
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title="A modal in the ecosystem" theme="light">
        <p className="text-muted">
          Built on the native <code>&lt;dialog&gt;</code>: focus is trapped and restored, the page behind is inert,
          Escape or a backdrop click closes it, and page scroll is locked.
        </p>
        <div className="mt-8 flex gap-3">
          <Button onClick={() => setOpen(false)}>Got it</Button>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
        </div>
      </Modal>
    </>
  );
}

export function ScrollButton({ target, children }: { target: string; children: React.ReactNode }) {
  return (
    <Button magnetic arrow cursor="Scroll" onClick={() => scrollToTarget(target)}>
      {children}
    </Button>
  );
}

export function CursorDemo() {
  const { available, enabled, setEnabled } = useCursor();
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-4">
        {available ? (
          <Button variant="secondary" onClick={() => setEnabled(!enabled)} aria-pressed={enabled}>
            Interactive cursor: {enabled ? "On" : "Off"}
          </Button>
        ) : (
          <p className="text-muted">
            The interactive cursor is only active on devices with a mouse/trackpad and without reduced motion. Your
            current device uses the standard cursor.
          </p>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {["View product", "Explore", "Open"].map((label) => (
          <div
            key={label}
            data-cursor={label}
            className="grid h-40 place-items-center rounded-lg text-center surface-raised"
          >
            <span className="text-label-mono text-muted">Hover · “{label}”</span>
          </div>
        ))}
      </div>
    </div>
  );
}
