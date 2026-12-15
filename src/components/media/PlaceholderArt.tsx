import { cn } from "@/lib/utils/cn";

/** Deterministic PRNG so server and client render identical art. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PALETTES = [
  { bg: "#0c0c0d", a: "#ff8a2a", b: "#ffb680" },
  { bg: "#140a02", a: "#ff6a00", b: "#ffb36b" },
  { bg: "#15171b", a: "#f3f2ed", b: "#8b9099" },
  { bg: "#1a0d02", a: "#ff8a2a", b: "#ff6a00" },
];

/**
 * Generative "node constellation" artwork used ONLY as a clearly labelled development
 * placeholder until real Qtonz imagery is supplied. Never presented as a real photo —
 * MediaFrame/Lightbox add a visible "Placeholder" badge; the SVG carries an accessible label.
 */
export function PlaceholderArt({
  seed = 1,
  label = "Placeholder",
  className,
}: {
  seed?: number;
  label?: string;
  className?: string;
}) {
  const r = rng(seed * 9973);
  const p = PALETTES[seed % PALETTES.length]!;
  const nodes = Array.from({ length: 22 }, () => ({ x: r() * 400, y: r() * 300, s: 3 + r() * 9 }));
  const links: Array<[number, number]> = [];
  nodes.forEach((n, i) =>
    nodes.forEach((m, j) => {
      if (j > i && Math.hypot(n.x - m.x, n.y - m.y) < 95) links.push([i, j]);
    }),
  );
  const gid = `ph-${seed}`;
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={cn("size-full", className)}
      role="img"
      aria-label={`${label} image`}
    >
      <defs>
        <radialGradient id={gid} cx={`${30 + r() * 40}%`} cy={`${30 + r() * 40}%`} r="75%">
          <stop offset="0" stopColor={p.a} stopOpacity="0.35" />
          <stop offset="1" stopColor={p.bg} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={p.bg} />
      <rect width="400" height="300" fill={`url(#${gid})`} />
      {links.map(([i, j], k) => (
        <line
          key={k}
          x1={nodes[i]!.x}
          y1={nodes[i]!.y}
          x2={nodes[j]!.x}
          y2={nodes[j]!.y}
          stroke={p.b}
          strokeOpacity="0.22"
          strokeWidth="0.6"
        />
      ))}
      {nodes.map((n, k) => (
        <rect
          key={k}
          x={n.x - n.s / 2}
          y={n.y - n.s / 2}
          width={n.s}
          height={n.s}
          rx={n.s * 0.18}
          fill={k % 4 === 0 ? p.a : p.b}
          fillOpacity={k % 4 === 0 ? 0.95 : 0.5}
          transform={`rotate(45 ${n.x} ${n.y})`}
        />
      ))}
    </svg>
  );
}
