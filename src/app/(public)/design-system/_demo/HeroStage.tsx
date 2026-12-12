"use client";

import { useCallback, useState } from "react";
import { Scene3D } from "@/components/three/Scene3D";
import type { RenderTier } from "@/components/three/capabilities";
import { MARK_NODES } from "@/components/three/markGeometry";

/** 3D test stage with live diagnostics (tier, FPS, hovered node). */
export function HeroStage() {
  const [fps, setFps] = useState<number | null>(null);
  const [tier, setTier] = useState<RenderTier | null>(null);
  const [node, setNode] = useState<number | null>(null);
  const onTier = useCallback((t: RenderTier) => setTier(t), []);

  return (
    <div className="relative size-full">
      <Scene3D className="absolute inset-0" onFps={setFps} onHover={setNode} onTier={onTier} />
      <dl
        className="absolute right-gutter bottom-6 hidden grid-cols-[auto_auto] gap-x-4 gap-y-1 rounded-md px-4 py-3 text-label-mono text-[0.6rem] text-fog surface-glass md:grid"
        aria-live="off"
      >
        <dt className="text-mist">Tier</dt>
        <dd data-testid="tier">{tier ?? "…"}</dd>
        <dt className="text-mist">FPS</dt>
        <dd data-testid="fps" className="tabular-nums">
          {fps ?? "—"}
        </dd>
        <dt className="text-mist">Node</dt>
        <dd>{node === null ? "hover a node" : `${MARK_NODES[node]?.role} ${node + 1}`}</dd>
      </dl>
    </div>
  );
}
