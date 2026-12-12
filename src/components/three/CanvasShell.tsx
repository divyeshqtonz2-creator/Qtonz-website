"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { PMREMGenerator } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/**
 * Reusable R3F canvas: responsive to its parent, DPR capped per tier, adaptive
 * performance, renders only while on screen, and falls back on errors or WebGL
 * context loss. Lives in a lazily loaded chunk — three.js never ships to pages without 3D.
 */
export interface CanvasShellProps {
  children: ReactNode;
  fallback: ReactNode;
  lite?: boolean;
  camera?: { position: [number, number, number]; fov?: number };
  className?: string;
}

class SceneErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("[3D] scene failed, showing fallback", error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Studio-style reflections for metallic/glass materials (no external HDR download). */
function StudioEnvironment() {
  const get = useThree((s) => s.get);
  useEffect(() => {
    const { gl, scene } = get();
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [get]);
  return null;
}

export default function CanvasShell({
  children,
  fallback,
  lite = false,
  camera = { position: [0, 0, 6], fov: 35 },
  className,
}: CanvasShellProps) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [lost, setLost] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (lost) return <>{fallback}</>;

  return (
    <div ref={host} className={className} style={{ position: "relative", width: "100%", height: "100%" }}>
      <SceneErrorBoundary fallback={fallback}>
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={lite ? [1, 1.25] : [1, 1.75]}
          performance={{ min: 0.5 }}
          camera={{ position: camera.position, fov: camera.fov ?? 35, near: 0.1, far: 100 }}
          gl={{ antialias: !lite, alpha: true, powerPreference: lite ? "low-power" : "high-performance" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
              setLost(true);
            });
          }}
          aria-hidden
        >
          <StudioEnvironment />
          {children}
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
