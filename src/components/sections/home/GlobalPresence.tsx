"use client";

import { useRef } from "react";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { LocationPreview } from "@/lib/content/home";
import { GLOBE_LAND } from "@/lib/design/globe-land";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { cn } from "@/lib/utils/cn";

const RAD = Math.PI / 180;
/** Airliner silhouette supplied by Qtonz, nose pointing right, in a 512 × 512 box. */
const PLANE_PATH =
  "M495 255c0 23-37 42-85 42H330L205 458a14 14 0 0 1-13 8h-34a14 14 0 0 1-13-19l65-150h-98l-37 44a22 22 0 0 1-17 8H30a14 14 0 0 1-13-18l21-76-21-76a14 14 0 0 1 13-18h28a22 22 0 0 1 17 8l37 44h98L145 65a14 14 0 0 1 13-19h34a14 14 0 0 1 13 8l125 159h80c48 0 85 19 85 42Z";

/**
 * Section 10 — global presence. A scroll scene on a dotted globe: the view zooms in on
 * the first office and a pin drops; it zooms out and a flight line is drawn to the next
 * office, where a second pin drops and the view zooms in again; it ends zoomed out with
 * every pin and name plate showing. Pinned and scrubbed on desktop; on phones it plays
 * once when it scrolls into view; with reduced motion it is a still globe showing every
 * pin. The list beside the globe is the accessible version of the same information.
 */
export function GlobalPresence({ locations }: { locations: LocationPreview[] }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = locations.filter((l) => l.coordinates && !l.isPlaceholder);
  const pinKey = pins.map((p) => `${p.coordinates?.lat},${p.coordinates?.lon}`).join("|");

  useGSAP(
    () => {
      const cv = canvas.current;
      const ctx = cv?.getContext("2d");
      const scope = root.current;
      if (!cv || !ctx || !scope) return;
      const coords = pinKey
        ? pinKey.split("|").map((s) => {
            const [lat = 0, lon = 0] = s.split(",").map(Number);
            return { lat, lon };
          })
        : [];
      const markers = gsap.utils.toArray<HTMLElement>("[data-globe-marker]", scope);
      const rows = gsap.utils.toArray<HTMLElement>("[data-location-pinned]", scope);

      const PLANE = new Path2D(PLANE_PATH);
      // land dots, precomputed once
      const count = GLOBE_LAND.length / 2;
      const land = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const lat = (GLOBE_LAND[i * 2] ?? 0) * RAD;
        land[i * 3] = Math.sin(lat);
        land[i * 3 + 1] = Math.cos(lat);
        land[i * 3 + 2] = (GLOBE_LAND[i * 2 + 1] ?? 0) * RAD;
      }

      // resting view: pulled back between the offices so every pin is visible
      const rest = {
        lon: coords.length ? coords.reduce((a, c) => a + c.lon, 0) / coords.length : 80,
        lat: coords.length ? coords.reduce((a, c) => a + c.lat, 0) / coords.length : 18,
        zoom: coords.length > 1 ? 1.2 : 1,
        /** How much of the flight line is drawn: 0 to (number of offices - 1). */
        path: Math.max(0, coords.length - 1),
      };
      const view = { ...rest };

      const unit = (p: { lat: number; lon: number }) => {
        const la = p.lat * RAD;
        const lo = p.lon * RAD;
        return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)] as const;
      };
      /** A point a fraction of the way along the great circle between two offices. */
      const along = (a: { lat: number; lon: number }, b: { lat: number; lon: number }, f: number) => {
        const u = unit(a);
        const v = unit(b);
        const angle = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1] + u[2] * v[2])));
        if (angle < 1e-6) return a;
        const k0 = Math.sin((1 - f) * angle) / Math.sin(angle);
        const k1 = Math.sin(f * angle) / Math.sin(angle);
        const x = u[0] * k0 + v[0] * k1;
        const y = u[1] * k0 + v[1] * k1;
        const z = u[2] * k0 + v[2] * k1;
        return { lat: Math.asin(z) / RAD, lon: Math.atan2(y, x) / RAD };
      };

      const draw = () => {
        const size = cv.clientWidth;
        if (!size) return;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (cv.width !== Math.round(size * dpr)) cv.width = cv.height = Math.round(size * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, size, size);
        const c = size / 2;
        const r = size * 0.38 * view.zoom;
        const s0 = Math.sin(view.lat * RAD);
        const c0 = Math.cos(view.lat * RAD);
        const l0 = view.lon * RAD;
        /** Screen position of a point on the globe; `lift` raises it off the surface. */
        const project = (p: { lat: number; lon: number }, lift = 1) => {
          const dl = p.lon * RAD - l0;
          const sin = Math.sin(p.lat * RAD);
          const cos = Math.cos(p.lat * RAD);
          return {
            x: c + cos * Math.sin(dl) * r * lift,
            y: c - (c0 * sin - s0 * cos * Math.cos(dl)) * r * lift,
            z: s0 * sin + c0 * cos * Math.cos(dl),
          };
        };

        const glow = ctx.createRadialGradient(c, c, r * 0.9, c, c, r * 1.24);
        glow.addColorStop(0, "rgb(255 106 0 / 0.3)");
        glow.addColorStop(1, "rgb(255 106 0 / 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, size, size);

        const body = ctx.createRadialGradient(c - r * 0.4, c - r * 0.45, r * 0.05, c, c, r);
        body.addColorStop(0, "#2b1505");
        body.addColorStop(0.55, "#0d0703");
        body.addColorStop(1, "#030303");
        ctx.beginPath();
        ctx.arc(c, c, r, 0, Math.PI * 2);
        ctx.fillStyle = body;
        ctx.fill();
        ctx.strokeStyle = "rgb(255 138 42 / 0.4)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = "#ffa45c";
        const dot = (size / 560) * Math.sqrt(view.zoom);
        for (let i = 0; i < count; i++) {
          const sin = land[i * 3] ?? 0;
          const cos = land[i * 3 + 1] ?? 0;
          const dl = (land[i * 3 + 2] ?? 0) - l0;
          const cdl = Math.cos(dl);
          const z = s0 * sin + c0 * cos * cdl;
          if (z <= 0.02) continue;
          const x = c + cos * Math.sin(dl) * r;
          const y = c - (c0 * sin - s0 * cos * cdl) * r;
          if (x < -4 || y < -4 || x > size + 4 || y > size + 4) continue;
          const d = (0.5 + z * 0.8) * dot;
          ctx.globalAlpha = 0.18 + z * 0.72;
          ctx.fillRect(x - d, y - d, d * 2, d * 2);
        }
        ctx.globalAlpha = 1;

        // flight line between consecutive offices, with a plane at its head while it is being drawn
        for (let leg = 0; leg < coords.length - 1; leg++) {
          const from = coords[leg];
          const to = coords[leg + 1];
          const done = Math.max(0, Math.min(1, view.path - leg));
          if (!from || !to || done <= 0) continue;
          const steps = 72;
          const last = Math.max(1, Math.round(steps * done));
          // the line arches over the map like a flight route: a half-round bow between the two pins
          const a = project(from);
          const b = project(to);
          const span = Math.hypot(b.x - a.x, b.y - a.y) || 1;
          const up = (b.x - a.x) / span >= 0 ? 1 : -1;
          const nx = ((b.y - a.y) / span) * up;
          const ny = (-(b.x - a.x) / span) * up;
          const lifted = (f: number) => {
            const q = project(along(from, to, f));
            const bow = span * 0.42 * Math.sin(Math.PI * f);
            return { x: q.x + nx * bow, y: q.y + ny * bow };
          };
          ctx.save();
          ctx.setLineDash([size / 90, size / 110]);
          ctx.lineWidth = Math.max(1.25, size / 380);
          ctx.strokeStyle = "#ffd9b8";
          ctx.shadowColor = "rgb(255 106 0 / 0.9)";
          ctx.shadowBlur = 10;
          ctx.beginPath();
          for (let k = 0; k <= last; k++) {
            const q = lifted((k / steps) * (done / (last / steps)));
            if (k === 0) ctx.moveTo(q.x, q.y);
            else ctx.lineTo(q.x, q.y);
          }
          ctx.stroke();
          ctx.restore();
          if (done < 1) {
            const head = lifted(done);
            const back = lifted(Math.max(0, done - 0.02));
            const s = Math.max(30, size / 17) / 512;
            ctx.save();
            ctx.translate(head.x, head.y);
            ctx.rotate(Math.atan2(head.y - back.y, head.x - back.x));
            ctx.scale(s, s);
            ctx.translate(-256, -255);
            ctx.fillStyle = "#ffffff";
            ctx.shadowColor = "rgb(255 106 0 / 1)";
            ctx.shadowBlur = 16;
            ctx.fill(PLANE);
            ctx.restore();
          }
        }

        markers.forEach((el, i) => {
          const p = coords[i];
          if (!p) return;
          const q = project(p);
          // pins fade out at the edge of the lens and on the far side of the globe
          const edge = (size * 0.47 - Math.hypot(q.x - c, q.y - c)) / (size * 0.05);
          el.style.transform = `translate3d(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px, 0)`;
          el.style.opacity = String(Math.max(0, Math.min(1, q.z * 5, edge)));
        });
      };

      draw();
      const ro = new ResizeObserver(draw);
      ro.observe(cv);

      const first = coords[0];
      const CLOSE = 2.5;
      const build = (scrub: boolean) => {
        if (!first || !stage.current) return;
        Object.assign(view, { lon: first.lon, lat: first.lat, zoom: 1, path: 0 });
        draw();
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: draw,
          scrollTrigger: scrub
            ? { trigger: stage.current, start: "top top", end: "+=360%", pin: true, scrub: 0.6 }
            : { trigger: stage.current, start: "top 60%", once: true },
        });
        const parts = markers.map((m) => ({
          pin: m.querySelector("[data-pin]"),
          ground: m.querySelector("[data-pin-ground]"),
          label: m.querySelector("[data-pin-label]"),
        }));
        const dropPin = (i: number, at: number) =>
          tl
            .fromTo(
              parts[i]?.pin ?? null,
              { y: -160, opacity: 0 },
              { y: 0, opacity: 1, duration: 1, ease: "bounce.out" },
              at,
            )
            .fromTo(
              parts[i]?.ground ?? null,
              { opacity: 0, scale: 0.2 },
              { opacity: 1, scale: 1, duration: 0.4 },
              at + 0.35,
            );
        const showPlate = (i: number, at: number) => {
          tl.fromTo(
            parts[i]?.label ?? null,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
            at,
          );
          if (rows[i]) tl.fromTo(rows[i] ?? null, { opacity: 0.25 }, { opacity: 1, duration: 0.6 }, at);
        };
        let t = 0.2;
        coords.forEach((p, i) => {
          if (i === 0) {
            // zoom in on the first office, then the pin drops
            tl.to(view, { zoom: CLOSE, duration: 1.4, ease: "power2.inOut" }, t);
            t += 1.2;
            dropPin(i, t);
            showPlate(i, t + 0.8);
            t += 2.4;
            return;
          }
          // zoom out, fly the line across to the next office
          tl.to(parts[i - 1]?.label ?? null, { opacity: 0, duration: 0.4 }, t)
            .to(view, { zoom: 1.05, duration: 1.2, ease: "power2.inOut" }, t)
            .to(view, { path: i, duration: 2.4, ease: "sine.inOut" }, t + 0.9)
            .to(view, { lon: p.lon, lat: p.lat, duration: 2.4, ease: "sine.inOut" }, t + 0.9);
          t += 3.3;
          // the pin drops where the line lands, then the view zooms in on the city
          dropPin(i, t);
          tl.to(view, { zoom: CLOSE, duration: 1.3, ease: "power2.inOut" }, t + 0.8);
          showPlate(i, t + 1.9);
          t += 3.6;
        });
        if (coords.length > 1) {
          // zoom out to show every office together
          tl.to(parts[coords.length - 1]?.label ?? null, { opacity: 0, duration: 0.3 }, t)
            .to(view, { ...rest, duration: 1.5, ease: "power2.inOut" }, t)
            .to(
              parts.map((x) => x.label),
              { opacity: 1, duration: 0.5 },
              t + 1.3,
            );
          t += 1.8;
        }
        tl.to({}, { duration: 0.7 }, t);
        if (!scrub) tl.timeScale(1.5);
        return () => {
          Object.assign(view, rest);
          draw();
        };
      };

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => build(true));
      mm.add("(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)", () => build(false));
      return () => ro.disconnect();
    },
    { scope: root, dependencies: [pinKey] },
  );

  return (
    <section
      ref={root}
      id="presence"
      aria-labelledby="presence-title"
      className="theme-dark relative overflow-hidden bg-void"
    >
      <div
        ref={stage}
        className="container-site grid min-h-svh items-center gap-10 py-section-sm lg:grid-cols-12 lg:gap-8 lg:py-24"
      >
        <div className="relative lg:col-span-7">
          <div data-globe className="relative mx-auto aspect-square w-full max-w-[min(44rem,82svh)]">
            <canvas
              ref={canvas}
              aria-hidden
              className="absolute inset-0 size-full [mask-image:radial-gradient(circle_closest-side,black_88%,transparent_100%)]"
            />
            {pins.map((l, i) => (
              <div
                key={l.name}
                data-globe-marker
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 size-0 will-change-transform"
              >
                <span data-pin-ground className="absolute top-0 left-0">
                  <span className="absolute -top-3 -left-3 size-6 rounded-full border border-volt motion-safe:animate-ping" />
                  <span className="absolute -top-1 -left-1 size-2 rounded-full bg-volt shadow-[0_0_12px_2px_rgb(255_106_0/0.9)]" />
                </span>
                <span data-pin className="absolute bottom-0 left-0 block -translate-x-1/2">
                  <svg
                    width="30"
                    height="40"
                    viewBox="0 0 30 40"
                    className="block drop-shadow-[0_0_14px_rgb(255_106_0/0.75)] md:h-[52px] md:w-[39px]"
                  >
                    <path d="M15 39S2 24 2 14a13 13 0 1 1 26 0c0 10-13 25-13 25Z" fill="#ff6a00" />
                    <circle cx="15" cy="14" r="5" fill="#050505" />
                  </svg>
                </span>
                <span
                  data-pin-label
                  className={cn(
                    "absolute left-0 block -translate-x-1/2",
                    i % 2 === 0 ? "bottom-14 md:bottom-[4.5rem]" : "top-4 md:top-5",
                  )}
                >
                  <span className="flex items-stretch overflow-hidden rounded-xl border border-white/15 bg-black/85 text-left shadow-[0_12px_40px_-8px_rgb(0_0_0/0.9)] backdrop-blur-md">
                    <span className="flex items-center bg-volt px-2.5 font-mono text-xs font-bold text-black md:px-3 md:text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="block px-3.5 py-2.5 md:px-4 md:py-3">
                      <span className="block font-display-wide text-[11px] font-semibold tracking-wide whitespace-nowrap text-bone uppercase md:text-[13px]">
                        {l.company ?? l.detail}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-[11px] whitespace-nowrap text-fog md:text-xs">
                        <span className="size-1 rotate-45 bg-volt" />
                        {l.name}
                      </span>
                    </span>
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <SectionHeading index="09" eyebrow="Global presence" id="presence-title" title="Where we are." size="lg" />
          {locations.length ? (
            <ul className="mt-10">
              {locations.map((l) => (
                <li
                  key={l.name}
                  data-location-pinned={l.coordinates && !l.isPlaceholder ? "" : undefined}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line py-6 last:border-b"
                >
                  <span className="flex items-center gap-4">
                    <span aria-hidden className="size-2.5 rotate-45 rounded-[1px] bg-pulse" />
                    <span className="font-display-normal text-heading font-semibold">{l.name}</span>
                  </span>
                  {l.isPlaceholder ? (
                    <Badge tone="placeholder">{l.detail}</Badge>
                  ) : (
                    <span className="text-muted">{l.detail}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Locations are being verified." className="mt-12">
              Each office appears here once its details are confirmed.
            </EmptyState>
          )}
          <p className="mt-8 max-w-sm text-sm text-muted">
            Only verified locations are listed. Addresses are shown after approval.
          </p>
        </div>
      </div>
    </section>
  );
}
