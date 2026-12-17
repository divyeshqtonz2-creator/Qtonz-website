"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  Float32BufferAttribute,
  type Group,
  type InstancedMesh,
  type LineSegments,
  type Mesh,
  Object3D,
  type PointLight,
  ShaderMaterial,
  Vector3,
} from "three";
import { MARK_NODES, markRingPath } from "@/components/three/markGeometry";

/**
 * The Qtonz identity object: the official mark as a living 3D form — a metallic
 * rounded-diamond ring, seven diamond nodes (three in the cluster, four flowing out as
 * the trail), filaments and a diamond-particle field.
 *  - intro: nodes fly in and the ring draws itself
 *  - pointer: smoothed parallax, a light that follows the pointer, hover + click per node
 *  - scroll (`progress` 0→1): the object turns, recedes and the trail extends
 * Not used by any page at the moment (kept for a future 3D scene).
 */
export interface SceneMotion {
  /** 0 → 1 eased intro value (1 when the intro is disabled). */
  intro: number;
  /** 0 → 1 scroll progress of the host section. */
  scroll: number;
}
const smooth = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4);
const VOLT = new Color("#ff6a00");

/** Seeded PRNG — keeps renders pure and the particle layout stable between mounts. */
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const BONE = new Color("#e9e8e2");

function MarkNodes({
  onHover,
  onSelect,
  motion,
}: {
  onHover: (i: number | null) => void;
  onSelect?: (i: number) => void;
  motion: { current: SceneMotion };
}) {
  const scatter = useMemo(() => {
    const r = seeded(77);
    return MARK_NODES.map(() => [(r() - 0.5) * 7, (r() - 0.5) * 5, -2 - r() * 4] as const);
  }, []);
  const mesh = useRef<InstancedMesh>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const dummy = useMemo(() => new Object3D(), []);
  const scales = useRef(MARK_NODES.map(() => 1));
  const tmp = useMemo(() => new Color(), []);

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    const { intro, scroll } = motion.current;
    let trail = 0;
    MARK_NODES.forEach((n, i) => {
      const k = n.role === "trail" ? ++trail : 0;
      // each node arrives slightly after the previous one
      const e = smooth(intro * 1.6 - i * 0.085);
      const sc = scatter[i]!;
      // scroll: cluster spreads, trail flows further out of the ring
      const hx = n.x * (1 + scroll * 0.9);
      const hy = n.y + (k ? -scroll * k * 0.32 : scroll * 0.12);
      // a volt pulse travelling down the trail
      const pulse = k ? Math.max(0, 1 - Math.abs(((t * 1.1) % 7) - k)) : 0;
      const target = hovered === i ? 1.35 : 1;
      scales.current[i]! += (target - scales.current[i]!) * 0.12;
      const breathe = 1 + Math.sin(t * 1.4 + i * 0.7) * 0.04;
      dummy.position.set(
        sc[0] + (hx - sc[0]) * e,
        sc[1] + (hy + Math.sin(t * 0.9 + i) * 0.015 - sc[1]) * e,
        sc[2] + (Math.sin(t * 0.6 + i * 1.3) * 0.05 - sc[2]) * e,
      );
      dummy.rotation.set((1 - e) * 3, t * 0.25 + i * 0.4 + (1 - e) * 5, Math.PI / 4);
      dummy.scale.setScalar(n.size * 0.72 * scales.current[i]! * breathe * (0.2 + 0.8 * e) * (1 + pulse * 0.12));
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      m.setColorAt(
        i,
        tmp.copy(BONE).lerp(VOLT, hovered === i ? 1 : Math.max(pulse * 0.9, i === MARK_NODES.length - 1 ? 0.85 : 0)),
      );
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, MARK_NODES.length]}
      onPointerMove={(e) => {
        e.stopPropagation();
        const id = e.instanceId ?? null;
        if (id !== hovered) {
          setHovered(id);
          onHover(id);
        }
      }}
      onPointerOut={() => {
        setHovered(null);
        onHover(null);
        document.body.style.cursor = "";
      }}
      onPointerOver={() => {
        if (onSelect) document.body.style.cursor = "pointer";
      }}
      onClick={(e) => {
        if (!onSelect || e.instanceId === undefined) return;
        e.stopPropagation();
        document.body.style.cursor = "";
        onSelect(e.instanceId);
      }}
    >
      {/* octahedron = 3D diamond node */}
      <octahedronGeometry args={[1, 0]} />
      <meshPhysicalMaterial
        metalness={0.85}
        roughness={0.18}
        clearcoat={1}
        clearcoatRoughness={0.1}
        envMapIntensity={1.4}
      />
    </instancedMesh>
  );
}

function MarkRing({ motion }: { motion: { current: SceneMotion } }) {
  const mesh = useRef<Mesh>(null);
  useFrame(() => {
    const m = mesh.current;
    if (!m) return;
    const e = smooth(motion.current.intro * 1.25);
    const total = m.geometry.index?.count ?? 0;
    // the ring draws itself along its path
    m.geometry.setDrawRange(0, Math.floor((total * e) / 3) * 3);
  });
  const curve = useMemo(
    () =>
      new CatmullRomCurve3(
        markRingPath(10).map(([x, y]) => new Vector3(x, y, 0)),
        false,
        "catmullrom",
        0.05,
      ),
    [],
  );
  return (
    <mesh ref={mesh}>
      <tubeGeometry args={[curve, 220, 0.075, 18, false]} />
      <meshPhysicalMaterial color="#e0894a" metalness={1} roughness={0.22} clearcoat={0.6} envMapIntensity={1.2} />
    </mesh>
  );
}

/** Thin glowing filaments linking cluster → trail → particles (the "ecosystem"). */
function Filaments({ count = 70 }) {
  const ref = useRef<LineSegments>(null);
  const geom = useMemo(() => {
    const pos: number[] = [];
    const rand = (s: number) => Math.sin(s * 127.1) * 43758.5453 - Math.floor(Math.sin(s * 127.1) * 43758.5453);
    for (let i = 0; i < count; i++) {
      const n = MARK_NODES[i % MARK_NODES.length]!;
      const r = 1.6 + rand(i + 1) * 2.4;
      const a = rand(i + 7) * Math.PI * 2;
      const b = (rand(i + 13) - 0.5) * Math.PI;
      pos.push(n.x, n.y, 0, Math.cos(a) * Math.cos(b) * r, Math.sin(b) * r * 0.8, Math.sin(a) * Math.cos(b) * r);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    return g;
  }, [count]);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.04;
  });
  return (
    <lineSegments ref={ref} geometry={geom}>
      <lineBasicMaterial color="#ff8a2a" transparent opacity={0.16} blending={AdditiveBlending} depthWrite={false} />
    </lineSegments>
  );
}

/** Diamond-shaped point sprites drifting in a shell around the mark (GPU-animated). */
function ParticleField({ count = 1400, lite = false }: { count?: number; lite?: boolean }) {
  const n = lite ? Math.round(count / 3) : count;
  const geom = useMemo(() => {
    const pos = new Float32Array(n * 3);
    const seed = new Float32Array(n);
    const random = seeded(2026);
    for (let i = 0; i < n; i++) {
      const r = 2.2 + random() * 4.5;
      const th = random() * Math.PI * 2;
      const ph = Math.acos(2 * random() - 1);
      pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.7, r * Math.sin(ph) * Math.sin(th) - 1.5], i * 3);
      seed[i] = random();
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new Float32BufferAttribute(seed, 1));
    return g;
  }, [n]);
  const matRef = useRef<ShaderMaterial>(null);
  const params = useMemo(
    () =>
      ({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 } },
        vertexShader: /* glsl */ `
          attribute float aSeed;
          uniform float uTime;
          uniform float uPixelRatio;
          varying float vSeed;
          void main() {
            vec3 p = position;
            p.y += sin(uTime * 0.35 + aSeed * 40.0) * 0.18;
            p.x += cos(uTime * 0.25 + aSeed * 30.0) * 0.12;
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = (1.5 + aSeed * 4.5) * uPixelRatio * (9.0 / -mv.z);
            vSeed = aSeed;
          }`,
        fragmentShader: /* glsl */ `
          varying float vSeed;
          void main() {
            vec2 uv = gl_PointCoord - 0.5;
            float d = abs(uv.x) + abs(uv.y);           // diamond, like the mark's nodes
            if (d > 0.5) discard;
            vec3 blue = vec3(1.0, 0.54, 0.16);
            vec3 volt = vec3(1.0, 0.416, 0.0);
            vec3 col = mix(blue, volt, step(0.93, vSeed));
            gl_FragColor = vec4(col, (1.0 - d * 2.0) * (0.35 + vSeed * 0.5));
          }`,
      }) satisfies ConstructorParameters<typeof ShaderMaterial>[0],
    [],
  );
  useFrame(({ clock, gl }) => {
    const m = matRef.current;
    if (!m) return;
    m.uniforms.uTime!.value = clock.elapsedTime;
    m.uniforms.uPixelRatio!.value = gl.getPixelRatio();
  });
  return (
    <points geometry={geom}>
      <shaderMaterial ref={matRef} args={[params]} />
    </points>
  );
}

function FpsProbe({ onFps }: { onFps?: (fps: number) => void }) {
  const acc = useRef({ frames: 0, time: 0 });
  useFrame((_, delta) => {
    acc.current.frames += 1;
    acc.current.time += delta;
    if (acc.current.time >= 0.5) {
      onFps?.(Math.round(acc.current.frames / acc.current.time));
      acc.current = { frames: 0, time: 0 };
    }
  });
  return null;
}

export default function EcosystemScene({
  lite = false,
  intro = false,
  progress,
  onFps,
  onHover,
  onSelect,
}: {
  lite?: boolean;
  /** Play the assembly animation on mount. */
  intro?: boolean;
  /** Mutable scroll progress (0 → 1) written by the host section. */
  progress?: { current: number };
  onFps?: (fps: number) => void;
  onHover?: (i: number | null) => void;
  onSelect?: (i: number) => void;
}) {
  const group = useRef<Group>(null);
  const light = useRef<PointLight>(null);
  const motion = useRef<SceneMotion>({ intro: intro ? 0 : 1, scroll: 0 });
  const started = useRef<number | null>(null);

  useFrame(({ pointer, viewport, clock }) => {
    const g = group.current;
    if (!g) return;
    started.current ??= clock.elapsedTime;
    const m = motion.current;
    m.intro = intro ? Math.min(1, (clock.elapsedTime - started.current) / 2.6) : 1;
    m.scroll += ((progress?.current ?? 0) - m.scroll) * 0.12;
    const e = smooth(m.intro);

    // wide screens: sit right of the headline; narrow: centred
    const targetX = viewport.aspect > 1.2 ? viewport.width * 0.26 : 0;
    // portrait: shrink to fit and lift above the headline
    const stacked = viewport.aspect <= 1.2;
    const targetY = (stacked ? viewport.height * 0.2 : 0.15) + m.scroll * 0.5;
    // stacked layouts keep the object in the upper part of the stage, clear of the copy
    const fit = stacked ? Math.min(viewport.width / 3.6, (viewport.height * 0.4) / 2.3) : 0.92;
    const targetScale = Math.min(1, fit) * (0.9 + 0.1 * e);
    g.position.x += (targetX - g.position.x) * 0.08;
    g.position.y += (targetY - g.position.y) * 0.08;
    g.position.z += (-m.scroll * 1.6 - g.position.z) * 0.08;
    g.scale.setScalar(g.scale.x + (targetScale - g.scale.x) * 0.08);
    // pointer parallax (smoothed) + scroll turn + intro spin-in
    g.rotation.y += (pointer.x * 0.45 + m.scroll * 1.1 - (1 - e) * 1.4 - g.rotation.y) * 0.05;
    g.rotation.x += (-pointer.y * 0.25 + m.scroll * 0.25 - g.rotation.x) * 0.05;

    const l = light.current;
    if (l) {
      l.position.x += ((pointer.x * viewport.width) / 2 - l.position.x) * 0.1;
      l.position.y += ((pointer.y * viewport.height) / 2 - l.position.y) * 0.1;
    }
  });
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <pointLight position={[-3, -1, -2]} intensity={14} color="#ff8a2a" />
      <pointLight position={[2, -3, 2]} intensity={4} color="#ff6a00" />
      {/* follows the pointer so the metal reacts to the visitor */}
      <pointLight ref={light} position={[0, 0, 1.6]} intensity={5} distance={6} color="#ffe2c8" />
      <group ref={group} position={[0, 0.15, 0]}>
        <MarkRing motion={motion} />
        <MarkNodes onHover={(i) => onHover?.(i)} onSelect={onSelect} motion={motion} />
        {!lite ? <Filaments /> : null}
      </group>
      <ParticleField lite={lite} />
      <FpsProbe onFps={onFps} />
    </>
  );
}
