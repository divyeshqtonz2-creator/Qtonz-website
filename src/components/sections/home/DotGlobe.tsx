"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";

/**
 * Abstract dotted globe (2D canvas, no map data): it carries no geography, so it can
 * never imply a location that has not been verified. Rotates slowly while on screen;
 * a single static frame under reduced motion.
 */
export function DotGlobe({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const points: Array<[number, number]> = [];
    for (let lat = -80; lat <= 80; lat += 10) {
      const n = Math.max(6, Math.round(44 * Math.cos((lat * Math.PI) / 180)));
      for (let i = 0; i < n; i++) points.push([(lat * Math.PI) / 180, (i / n) * Math.PI * 2]);
    }
    let raf = 0;
    let visible = true;
    let rotation = 0.6;
    const draw = () => {
      const size = canvas.clientWidth;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== Math.round(size * dpr)) canvas.width = canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const r = size * 0.46;
      const tilt = 0.35;
      for (const [lat, lon] of points) {
        const x = Math.cos(lat) * Math.sin(lon + rotation);
        const y0 = Math.sin(lat);
        const z0 = Math.cos(lat) * Math.cos(lon + rotation);
        const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
        const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
        const front = z > 0;
        ctx.globalAlpha = front ? 0.25 + z * 0.75 : 0.08;
        ctx.fillStyle = "#0a0b0d";
        const s = front ? 1.1 + z * 1.4 : 1;
        // diamond dots, like the nodes of the mark
        ctx.save();
        ctx.translate(size / 2 + x * r, size / 2 - y * r);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-s, -s, s * 2, s * 2);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };
    const loop = () => {
      if (visible) {
        rotation += 0.0022;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
    });
    io.observe(canvas);
    if (!reduced) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
