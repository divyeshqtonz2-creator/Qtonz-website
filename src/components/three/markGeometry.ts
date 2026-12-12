/**
 * The official Qtonz mark translated to normalised 3D coordinates
 * (measured from public/brand/qtonz-mark.svg; ring centre = origin, half-diagonal = 1).
 * Used by 3D scenes so the hero object is unmistakably Qtonz — not a generic sphere.
 */
export interface MarkNode {
  x: number;
  y: number;
  size: number;
  role: "cluster" | "trail";
}

export const MARK_NODES: MarkNode[] = [
  { x: 0, y: 0.234, size: 0.28, role: "cluster" },
  { x: -0.248, y: 0.005, size: 0.28, role: "cluster" },
  { x: 0.248, y: 0.005, size: 0.28, role: "cluster" },
  { x: 0, y: -0.218, size: 0.12, role: "trail" },
  { x: 0, y: -0.478, size: 0.15, role: "trail" },
  { x: 0, y: -0.742, size: 0.21, role: "trail" },
  { x: 0, y: -1.1, size: 0.28, role: "trail" },
];

/** Rounded-diamond ring, open at the bottom where the trail exits (as in the logo). */
export function markRingPath(segments = 24): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  const stubX = 0.14;
  const stubBottom = -1.2;
  const r = 0.16; // corner rounding
  const corner = (cx: number, cy: number, ax: number, ay: number, bx: number, by: number) => {
    // quadratic bezier around a corner from A→B with control at the corner
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = (1 - t) ** 2 * ax + 2 * (1 - t) * t * cx + t * t * bx;
      const y = (1 - t) ** 2 * ay + 2 * (1 - t) * t * cy + t * t * by;
      pts.push([x, y]);
    }
  };
  const lerp = (a: [number, number], b: [number, number], t: number): [number, number] => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
  ];
  const L: [number, number] = [-1, 0];
  const T: [number, number] = [0, 1];
  const R: [number, number] = [1, 0];
  const lowerLeftEnd: [number, number] = [-stubX, -(1 - stubX)];
  const lowerRightEnd: [number, number] = [stubX, -(1 - stubX)];
  pts.push([-stubX, stubBottom], lowerLeftEnd);
  const k = r / Math.SQRT2;
  corner(L[0], L[1], ...lerp(L, lowerLeftEnd, k), ...lerp(L, T, k));
  corner(T[0], T[1], ...lerp(T, L, k), ...lerp(T, R, k));
  corner(R[0], R[1], ...lerp(R, T, k), ...lerp(R, lowerRightEnd, k));
  pts.push(lowerRightEnd, [stubX, stubBottom]);
  return pts;
}
