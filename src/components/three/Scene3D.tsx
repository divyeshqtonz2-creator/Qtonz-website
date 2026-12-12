"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";
import { MarkPoster } from "@/components/three/MarkPoster";
import { detectRenderTier, type RenderTier } from "@/components/three/capabilities";
import { Button } from "@/components/ui/Button";

/** Lazily loaded canvas + scene — three.js and R3F are split into their own chunk. */
const LazyEcosystem = dynamic(
  async () => {
    const [{ default: CanvasShell }, { default: EcosystemScene }] = await Promise.all([
      import("@/components/three/CanvasShell"),
      import("@/components/three/EcosystemScene"),
    ]);
    function Ecosystem({ lite, ...scene }: { lite: boolean } & SceneProps) {
      return (
        <CanvasShell lite={lite} fallback={<MarkPoster />}>
          <EcosystemScene lite={lite} {...scene} />
        </CanvasShell>
      );
    }
    return Ecosystem;
  },
  { ssr: false, loading: () => <MarkPoster /> },
);

export interface SceneProps {
  /** Play the assembly animation when the scene mounts. */
  intro?: boolean;
  /** Mutable scroll progress (0 → 1) written by the host section. */
  progress?: { current: number };
  onFps?: (fps: number) => void;
  onHover?: (i: number | null) => void;
  /** A node was clicked (index into MARK_NODES). */
  onSelect?: (i: number) => void;
}

const subscribe = () => () => {};

/**
 * Tier-aware 3D stage: auto-plays on capable devices, offers an opt-in on low-power
 * devices, and shows the static poster for reduced motion / no WebGL.
 */
export function Scene3D({
  className,
  onTier,
  ...scene
}: SceneProps & {
  className?: string;
  onTier?: (t: RenderTier) => void;
}) {
  const tier = useSyncExternalStore<RenderTier | "pending">(subscribe, detectRenderTier, () => "pending");
  const [optIn, setOptIn] = useState(false);
  useEffect(() => {
    if (tier !== "pending") onTier?.(tier);
  }, [tier, onTier]);

  let content: React.ReactNode;
  if (tier === "pending") content = <MarkPoster />;
  else if (tier === "full" || (tier === "lite" && optIn)) content = <LazyEcosystem lite={tier === "lite"} {...scene} />;
  else
    content = (
      <MarkPoster>
        <div className="absolute inset-x-0 bottom-6 flex justify-center max-md:top-[calc(var(--spacing-header)+0.5rem)] max-md:bottom-auto">
          {tier === "lite" ? (
            <Button variant="secondary" size="sm" onClick={() => setOptIn(true)} className="bg-void/60 backdrop-blur">
              Load interactive 3D
            </Button>
          ) : (
            <span className="text-label-mono text-mist">Static preview · 3D off</span>
          )}
        </div>
      </MarkPoster>
    );

  return (
    <div className={className} data-render-tier={tier}>
      {content}
    </div>
  );
}
