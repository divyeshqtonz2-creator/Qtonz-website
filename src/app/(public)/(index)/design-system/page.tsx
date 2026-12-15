import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Col, Grid } from "@/components/layout/Grid";
import { Section } from "@/components/layout/Section";
import { Gallery } from "@/components/media/Gallery";
import { MediaFrame } from "@/components/media/MediaFrame";
import type { MediaItem } from "@/components/media/types";
import { KineticHover } from "@/components/motion/KineticHover";
import { KineticText } from "@/components/motion/KineticText";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Marquee } from "@/components/motion/Marquee";
import { PageTransition } from "@/components/motion/PageTransition";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { ScrambleText } from "@/components/motion/ScrambleText";
import { ProductPreview, type ProductPreviewData } from "@/components/products/ProductPreview";
import { Badge } from "@/components/ui/Badge";
import { Button, TextLink } from "@/components/ui/Button";
import { Diamond } from "@/components/ui/icons";
import { NodeLoader, Skeleton, Spinner } from "@/components/ui/Loader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tooltip } from "@/components/ui/Tooltip";
import { PALETTE, RADII, SHADOWS, TYPE_SCALE } from "@/lib/design/tokens";
import { contrastRatio, wcagLevel } from "@/lib/utils/contrast";
import { HeroStage } from "./_demo/HeroStage";
import { CursorDemo, ModalDemo, ScrollButton } from "./_demo/InteractiveDemos";
import { WidthAxis } from "./_demo/WidthAxis";

export const metadata: Metadata = {
  title: "Design system",
  description: "The Living Ecosystem — Qtonz visual design system, components and motion.",
  robots: { index: false, follow: false },
};

/** Demo-only sample data — clearly flagged, never real Qtonz products or imagery. */
const SAMPLE_PRODUCTS: ProductPreviewData[] = [
  {
    name: "Sample Product A",
    tagline: "Demonstration entry showing how a Qtonz product will be presented.",
    category: "Category",
    platforms: ["Android"],
    status: "LIVE",
    accent: "#ff6a00",
    media: { type: "placeholder", seed: 3, alt: "Sample product visual" },
    isPlaceholder: true,
  },
  {
    name: "Sample Product B",
    tagline: "Each product carries its own CMS-editable accent colour.",
    category: "Category",
    platforms: ["iOS", "Android"],
    status: "BETA",
    accent: "#ff8a2a",
    media: { type: "placeholder", seed: 4, alt: "Sample product visual" },
    isPlaceholder: true,
  },
  {
    name: "Sample Product C",
    tagline: "Status badges mirror the ProductStatus enum in the database.",
    category: "Category",
    platforms: ["Web"],
    status: "IN_DEVELOPMENT",
    accent: "#ffd166",
    media: { type: "placeholder", seed: 5, alt: "Sample product visual" },
    isPlaceholder: true,
  },
];

const SAMPLE_GALLERY: MediaItem[] = Array.from({ length: 8 }, (_, i) => ({
  type: "placeholder" as const,
  seed: 10 + i,
  alt: `Placeholder image ${i + 1}`,
  caption: `Placeholder caption ${i + 1} — real event photography arrives via the CMS.`,
}));

/** Literal class names so Tailwind can detect them. */
const TYPE_CLASS: Record<(typeof TYPE_SCALE)[number]["token"], string> = {
  "display-2xl": "font-display-wide font-semibold uppercase text-display-2xl",
  "display-xl": "font-display-wide font-semibold uppercase text-display-xl",
  "display-lg": "font-display-wide font-semibold uppercase text-display-lg",
  "display-md": "font-display-wide font-semibold uppercase text-display-md",
  heading: "font-display-normal font-semibold text-heading",
  subheading: "font-display-normal font-semibold text-subheading",
  lead: "text-lead",
  body: "text-body",
  label: "text-label-mono",
};

function Swatch({ token, hex, role }: { token: string; hex: string; role: string }) {
  const onInk = contrastRatio(hex, "#0a0b0d");
  const onBone = contrastRatio(hex, "#f3f2ed");
  return (
    <li className="flex flex-col gap-3">
      <span className="block aspect-[4/3] rounded-md border border-line" style={{ background: hex }} />
      <span className="flex items-baseline justify-between gap-2">
        <span className="font-medium">{token}</span>
        <code className="text-label-mono text-muted">{hex}</code>
      </span>
      <span className="text-sm text-muted">{role}</span>
      <span className="text-label-mono text-[0.6rem] text-muted">
        vs ink {onInk} · {wcagLevel(onInk)} &nbsp;|&nbsp; vs bone {onBone} · {wcagLevel(onBone)}
      </span>
    </li>
  );
}

export default function DesignSystemPage() {
  return (
    <PageTransition>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <Section spacing="none" className="relative min-h-dvh overflow-hidden bg-void" aria-labelledby="ds-title">
        <div className="absolute inset-0">
          <HeroStage />
        </div>
        <Container className="pointer-events-none relative flex min-h-dvh flex-col justify-end pt-32 pb-28">
          <p className="mb-6 text-label-mono text-volt">
            <ScrambleText text="Qtonz · Design system v1" replayOnHover={false} />
          </p>
          <KineticText
            as="h1"
            id="ds-title"
            splitBy="chars"
            trigger="mount"
            delay={0.9}
            className="max-w-[12ch] font-display-wide text-display-xl font-semibold uppercase"
          >
            The Living Ecosystem
          </KineticText>
          <div className="pointer-events-auto mt-10 flex flex-wrap items-center gap-6">
            <ScrollButton target="#colour">Explore the system</ScrollButton>
            <span className="text-label-mono text-mist">3D test scene · move your pointer, hover the nodes</span>
          </div>
        </Container>
      </Section>

      {/* ── 01 COLOUR ───────────────────────────────────────── */}
      <Section id="colour" theme="light" aria-labelledby="colour-title">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            id="colour-title"
            index="01"
            eyebrow="Visual identity"
            title="Colour, used with intent."
            layout="split"
            intro="A near-black and bone foundation lets one signature accent carry energy. Volt means alive and active; pulse means data and infrastructure. One accent per viewport moment."
          />
          {(["primary", "secondary", "accent"] as const).map((group) => (
            <div key={group} className="grid gap-6 lg:grid-cols-12">
              <h3 className="text-label-mono text-muted lg:col-span-2">{group}</h3>
              <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-10 lg:grid-cols-5">
                {PALETTE[group].map((c) => (
                  <Swatch key={c.token} {...c} />
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </Section>

      {/* ── 02 TYPOGRAPHY ───────────────────────────────────── */}
      <Section aria-labelledby="type-title" className="bg-aurora">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            id="type-title"
            index="02"
            eyebrow="Typography"
            title="Type that moves."
            intro="Archivo’s variable width axis gives headlines a physical, kinetic quality. Inter carries long-form reading; JetBrains Mono labels the system."
            layout="split"
          />
          <WidthAxis />
          <ul className="flex flex-col divide-y divide-line border-y border-line">
            {TYPE_SCALE.map((t) => (
              <li key={t.token} className="grid items-baseline gap-4 py-6 lg:grid-cols-12">
                <span className="text-label-mono text-muted lg:col-span-2">{t.token}</span>
                <span className={`${TYPE_CLASS[t.token]} lg:col-span-8`}>{t.sample}</span>
                <span className="text-sm text-muted lg:col-span-2 lg:text-right">{t.note}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* ── 03 SPACE / RADIUS / SHADOW ──────────────────────── */}
      <Section theme="light" aria-labelledby="space-title">
        <Container className="flex flex-col gap-16">
          <SectionHeading id="space-title" index="03" eyebrow="Structure" title="Space, edges, depth." size="md" />
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="flex flex-col gap-4">
              <h3 className="text-label-mono text-muted">Spacing · 4px base</h3>
              {[1, 2, 4, 6, 8, 12, 16, 24].map((s) => (
                <div key={s} className="flex items-center gap-4">
                  <code className="w-10 text-label-mono text-muted">{s * 4}</code>
                  <span className="h-3 rounded-xs bg-ink" style={{ width: `${s * 4}px` }} />
                </div>
              ))}
              <p className="text-sm text-muted">Layout rhythm: gutter clamp(20–56px) · section clamp(96–224px)</p>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-label-mono text-muted">Radius</h3>
              <div className="grid grid-cols-3 gap-4">
                {RADII.map((r) => (
                  <div key={r} className="flex flex-col items-center gap-2">
                    <span
                      className="block size-16 border border-ink bg-paper"
                      style={{ borderRadius: `var(--radius-${r})` }}
                    />
                    <code className="text-label-mono text-muted">{r}</code>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-label-mono text-muted">Elevation</h3>
              <div className="grid grid-cols-3 gap-5">
                {SHADOWS.map((s) => (
                  <div key={s} className="flex flex-col items-center gap-2">
                    <span
                      className={`block size-16 rounded-md ${s.startsWith("glow") ? "bg-ink" : "bg-paper"}`}
                      style={{ boxShadow: `var(--shadow-${s})` }}
                    />
                    <code className="text-center text-label-mono text-muted">{s}</code>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ── 04 GRADIENTS & SURFACES ─────────────────────────── */}
      <Section aria-labelledby="surface-title">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            id="surface-title"
            index="04"
            eyebrow="Atmosphere"
            title="Light, glass and metal."
            size="md"
            layout="split"
            intro="Gradients stay atmospheric — light falling on matter, never rainbow. Glass is reserved for floating UI over imagery."
          />
          <div className="grid gap-5 md:grid-cols-4">
            {[
              ["bg-aurora", "aurora"],
              ["bg-horizon", "horizon"],
              ["bg-volt-sheen", "volt sheen"],
              ["bg-grid-lines", "grid lines"],
            ].map(([cls, name]) => (
              <div key={name} className={`${cls} flex aspect-square items-end rounded-lg border border-line p-5`}>
                <code className={`text-label-mono ${name === "volt sheen" ? "text-ink" : "text-fog"}`}>{name}</code>
              </div>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-xl p-6 bg-horizon md:p-12">
            <div
              aria-hidden
              className="absolute -top-20 -right-20 size-80 animate-float rounded-full bg-pulse/50 blur-3xl"
            />
            <div aria-hidden className="absolute -bottom-24 left-10 size-64 rounded-full bg-volt/30 blur-3xl" />
            <div className="relative grid gap-5 md:grid-cols-3">
              {[
                ["surface-glass", "Glass", "Floating panels, menus, readouts"],
                ["surface-metal", "Metal", "Hardware, infrastructure accents"],
                ["surface-raised", "Raised", "Default containers"],
              ].map(([cls, name, use]) => (
                <div key={name} className={`${cls} rounded-lg p-6`}>
                  <p className="font-display-normal text-subheading font-semibold">{name}</p>
                  <p className="mt-2 text-sm text-fog">{use}</p>
                  <code className="mt-6 block text-label-mono text-mist">.{cls}</code>
                </div>
              ))}
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-noise opacity-[0.07] mix-blend-overlay"
            />
          </div>
        </Container>
      </Section>

      {/* ── 05 COMPONENTS ───────────────────────────────────── */}
      <Section theme="light" aria-labelledby="comp-title">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            id="comp-title"
            index="05"
            eyebrow="Components"
            title="Built to be reused."
            layout="split"
            intro="Every interactive element is real: buttons act, tooltips work with keyboard focus, the modal traps focus and restores it."
          />
          <Grid>
            <Col span={{ base: 4, md: 8, lg: 7 }} className="flex flex-col gap-10">
              <div className="flex flex-col gap-4">
                <h3 className="text-label-mono text-muted">Buttons</h3>
                <div className="flex flex-wrap items-center gap-3">
                  <Button arrow>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="inverse" magnetic>
                    Magnetic
                  </Button>
                  <Button disabled>Disabled</Button>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg" arrow>
                    Large
                  </Button>
                  <TextLink href="/">Text link to home</TextLink>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-label-mono text-muted">Badges</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge tone="live">Live</Badge>
                  <Badge tone="beta">Beta</Badge>
                  <Badge tone="dev">In development</Badge>
                  <Badge tone="sunset">Sunset</Badge>
                  <Badge tone="accent">Featured</Badge>
                  <Badge tone="outline">Category</Badge>
                  <Badge tone="neutral">Android</Badge>
                  <Badge tone="placeholder">Placeholder</Badge>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="text-label-mono text-muted">Tooltip · Modal</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <Tooltip content="Tooltips show on hover and keyboard focus, and hide on Escape.">
                    <Button variant="secondary">Hover or focus me</Button>
                  </Tooltip>
                  <ModalDemo />
                </div>
              </div>
            </Col>
            <Col span={{ base: 4, md: 8, lg: 4 }} start={{ lg: 9 }} className="flex flex-col gap-10">
              <div className="flex flex-col gap-8 rounded-lg p-8 surface-raised">
                <h3 className="text-label-mono text-muted">Loading</h3>
                <div className="flex items-end gap-10">
                  <NodeLoader size="sm" />
                  <NodeLoader />
                  <NodeLoader size="lg" className="text-volt-deep" />
                  <Spinner />
                </div>
                <div className="flex flex-col gap-3">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              </div>
            </Col>
          </Grid>
        </Container>
      </Section>

      {/* ── 06 MOTION ───────────────────────────────────────── */}
      <Section aria-labelledby="motion-title" className="overflow-hidden">
        <Container className="flex flex-col gap-20">
          <SectionHeading
            id="motion-title"
            index="06"
            eyebrow="Motion system"
            title="Everything breathes. Nothing shouts."
            layout="split"
            intro="Entrances, scroll reveals, masks, parallax and kinetic type — GSAP + ScrollTrigger, cleaned up on unmount, disabled for reduced motion."
          />

          <div className="grid gap-5 md:grid-cols-4">
            {(["rise", "fade", "blur", "scale"] as const).map((effect, i) => (
              <Reveal
                key={effect}
                effect={effect}
                delay={i * 0.08}
                className="flex aspect-[4/5] flex-col justify-between rounded-lg p-6 surface-raised"
              >
                <Diamond className="size-5 text-volt" />
                <span>
                  <span className="text-label-mono text-muted">Reveal</span>
                  <span className="mt-2 block font-display-wide text-heading font-semibold uppercase">{effect}</span>
                </span>
              </Reveal>
            ))}
          </div>

          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="flex flex-col gap-6">
              <h3 className="text-label-mono text-muted">Stagger</h3>
              <Reveal stagger as="ul" className="flex flex-col gap-3">
                {["Products", "Partners", "Infrastructure", "Culture", "Leadership"].map((w) => (
                  <li key={w} className="flex items-center gap-4 border-b border-line pb-3 text-subheading">
                    <Diamond className="size-3 text-pulse" /> {w}
                  </li>
                ))}
              </Reveal>
            </div>
            <div className="relative h-[28rem]">
              <h3 className="absolute top-0 left-0 z-10 text-label-mono text-muted">Parallax layers</h3>
              <Parallax speed={-0.3} className="absolute top-10 left-0 w-1/2">
                <MediaFrame media={{ type: "placeholder", seed: 21, alt: "Parallax layer" }} ratio="3 / 4" />
              </Parallax>
              <Parallax speed={0.4} className="absolute right-0 bottom-0 w-[55%]">
                <MediaFrame media={{ type: "placeholder", seed: 22, alt: "Parallax layer" }} ratio="4 / 3" />
              </Parallax>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h3 className="text-label-mono text-muted">Image masking</h3>
            <div className="grid grid-cols-2 gap-5 md:grid-cols-5">
              {(["up", "down", "left", "right", "diamond"] as const).map((d, i) => (
                <div key={d} className="flex flex-col gap-2">
                  <MaskReveal direction={d} className="aspect-[3/4] rounded-md">
                    <div className="size-full">
                      <MediaFrame
                        media={{ type: "placeholder", seed: 30 + i, alt: `Mask ${d}` }}
                        ratio="3 / 4"
                        zoom={false}
                      />
                    </div>
                  </MaskReveal>
                  <code className="text-label-mono text-muted">{d}</code>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h3 className="text-label-mono text-muted">Kinetic hover — move over the word</h3>
              <p className="font-display-normal text-display-md font-semibold uppercase">
                <KineticHover text="Believers" />
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-label-mono text-muted">Scramble — hover to replay</h3>
              <p className="text-label-mono text-subheading text-pulse-soft">
                <ScrambleText text="SYSTEM ONLINE · 01 / ECOSYSTEM" />
              </p>
            </div>
          </div>
        </Container>
        <Marquee duration={26} className="mt-20 border-y border-line py-5">
          {["Creators", "Thinkers", "Builders", "Believers"].map((w) => (
            <span key={w} className="flex items-center gap-8 pr-8">
              <span className="font-display-condensed text-display-md font-semibold uppercase">{w}</span>
              <Diamond className="size-5 text-volt" />
            </span>
          ))}
        </Marquee>
      </Section>

      {/* ── 07 PRODUCT PREVIEW ──────────────────────────────── */}
      <Section theme="light" aria-labelledby="product-title">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            id="product-title"
            index="07"
            eyebrow="Product presentation"
            title="Ideas become products."
            layout="split"
            intro={
              <p>
                Two compositions: an editorial index row and a feature showcase.{" "}
                <strong>All entries below are labelled sample data</strong> — real products come only from the CMS.
              </p>
            }
          />
          <div>
            {SAMPLE_PRODUCTS.map((p, i) => (
              <ProductPreview key={p.name} product={p} index={i} />
            ))}
          </div>
          <ProductPreview product={SAMPLE_PRODUCTS[1]!} index={1} variant="feature" />
        </Container>
      </Section>

      {/* ── 08 GALLERY ──────────────────────────────────────── */}
      <Section aria-labelledby="gallery-title">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            id="gallery-title"
            index="08"
            eyebrow="Galleries"
            title="Moments, framed."
            layout="split"
            intro="Mosaic and reel compositions with a full-screen lightbox: arrow keys, swipe, captions, Escape to close. Generative placeholders stand in for real photography."
          />
          <Gallery items={SAMPLE_GALLERY.slice(0, 6)} layout="mosaic" label="Mosaic demo" />
          <div className="flex flex-col gap-4">
            <h3 className="text-label-mono text-muted">Reel — scroll horizontally</h3>
            <Gallery items={SAMPLE_GALLERY} layout="reel" label="Reel demo" />
          </div>
        </Container>
      </Section>

      {/* ── 09 GRID ─────────────────────────────────────────── */}
      <Section theme="light" spacing="sm" aria-labelledby="grid-title">
        <Container className="flex flex-col gap-10">
          <SectionHeading
            id="grid-title"
            index="09"
            eyebrow="Layout"
            title="Asymmetry on a grid."
            size="md"
            intro="4 / 8 / 12 columns. Offsets and uneven spans create editorial tension without losing order."
          />
          <Grid className="gap-y-4">
            {[
              { span: { base: 4, md: 5, lg: 7 } },
              { span: { base: 4, md: 3, lg: 3 }, start: { lg: 10 } },
              { span: { base: 2, md: 3, lg: 3 }, start: { lg: 2 } },
              { span: { base: 2, md: 5, lg: 6 }, start: { lg: 6 } },
            ].map((c, i) => (
              <Col
                key={i}
                {...c}
                className="flex h-24 items-end rounded-md border border-dashed border-ink/30 bg-ink/5 p-3"
              >
                <code className="text-label-mono text-muted">
                  lg {c.span.lg}
                  {c.start ? ` @${c.start.lg}` : ""}
                </code>
              </Col>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* ── 10 NAVIGATION & CURSOR ──────────────────────────── */}
      <Section aria-labelledby="nav-title">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            id="nav-title"
            index="10"
            eyebrow="Interaction"
            title="Navigate the ecosystem."
            layout="split"
            intro="Open the Menu (top right) for the full-screen navigation: diamond reveal, kinetic links, live ecosystem map, Escape to close. Unbuilt pages are shown as “In build” — never dead links."
          />
          <CursorDemo />
        </Container>
      </Section>
    </PageTransition>
  );
}
