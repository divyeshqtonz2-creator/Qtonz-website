# Design System — The Living Ecosystem

> Implemented in Stage 2. The `/design-system` demo page was removed at Qtonz's request (2026-12-17); the live site is the reference. Tokens live in `src/styles/globals.css`. The demo manifest `src/lib/design/tokens.ts` is test-locked to it.

> **Theme update, 2026-12-14 (D-047): black and orange.** The colour values below this note are superseded. Current values: `void` #000000, `ink` #050505, `charcoal` #111112, `graphite` #1C1C1E; accent `volt` #FF6A00 (signature orange), `volt-deep` #C24E00, `pulse` #FF8A2A, `pulse-soft` #FFB680, `signal` #FFD166. Token names are unchanged. `.theme-light` is now a lifted black (#0B0B0C), so every section is dark. The source of truth is `src/styles/globals.css` and `src/lib/design/tokens.ts`.

## 1. Idea
Qtonz is presented as a living network. Products, people, partners, infrastructure and culture are **nodes**, linked by **filaments**. Every visual element comes from the official mark, a rounded diamond with a trail of diamond nodes flowing out of it:
- **Diamond nodes**: bullets, loaders, particles, the cursor's world, menu map
- **Filaments**: grid lines, menu map links, 3D lines
- **The open diamond**: menu reveal, image masks, the 3D object

The site alternates **dark immersive** environments (hero, motion, infrastructure, leadership) with **light editorial** ones (intro, products, insights).

## 2. Logo
- **Original:** `public/brand/qtonz-logo-original.svg`, unmodified, white (`#fff`).
- **Corrected copies** (viewBox only): `qtonz-logo.svg` (lockup), `qtonz-mark.svg`, `qtonz-wordmark.svg`.
- **Usage:** `<Logo variant="lockup|mark|wordmark" className="h-8" />` renders as a `currentColor` mask: white on dark, ink on light. Pass `label=""` inside an already-labelled link.
- **Rules:** never stretch, add gradients, rebuild as text or alter shapes. Clear space is one node height.
- **3D:** `src/components/three/markGeometry.ts` holds the mark measured into 3D coordinates.

## 3. Colour
| Group | Token | Hex | Role |
|---|---|---|---|
| Primary | `void` | #050607 | Deepest background, overlays, menu |
| | `ink` | #0A0B0D | Base dark environment |
| | `charcoal` | #15171B | Raised dark surfaces |
| | `graphite` | #24272D | Dividers, quiet fills |
| | `steel` | #3A3F47 | Strong lines on dark |
| Secondary | `mist` | #8B9099 | Secondary text on dark (AA, 6.4:1) |
| | `fog` | #C9CCD1 | Soft text on dark |
| | `stone` | #E4E2DA | Light dividers |
| | `bone` | #F3F2ED | Light editorial environment |
| | `paper` | #FAFAF7 | Raised light surfaces |
| Accent | `volt` | #C8F43A | Signature: active, alive, primary CTA (ink on volt is AAA) |
| | `volt-deep` | #8FB514 | Volt marks on light |
| | `pulse` | #2F6BFF | Electric blue: data, infrastructure, links |
| | `pulse-deep` / `pulse-soft` | #1838A8 / #8FB0FF | Blue text on light / on dark |
| | `signal` | #FFB547 | Beta, pending, **placeholder** |
| | `danger` | #FF5A4F | Errors, destructive actions |

**Semantic, theme-aware tokens:** `bg`, `fg`, `muted`, `line`, `raised`, `accent`, `accent-fg`. Switch them for a whole subtree with `.theme-dark` or `.theme-light` (`<Section theme="light">`). In light sections the accent inverts (ink with volt text), so volt never sits on bone as text.
**Rules:** one accent per viewport moment. Glow only on the 3D object and focus states. Body text contrast is at least 4.5:1, and core pairings are unit-tested (`tests/unit/design-tokens.test.ts`).
Accents are provisional until Qtonz confirms brand colours. The logo is monochrome.

## 4. Typography
| Role | Font | Notes |
|---|---|---|
| Display | **Archivo** variable, width axis 62–125 | `font-display-wide` (125, or 100 on phones so long words never break), `font-display-normal`, `font-display-condensed` |
| Text | **Inter** variable | Body and UI |
| Mono | **JetBrains Mono** | `text-label-mono`: indices, meta, buttons |

Fluid scale (360 → 1600px): `display-2xl` 64→240px (short words only) · `display-xl` 52→176 · `display-lg` 42→120 · `display-md` 32→76 · `heading` 24→40 · `subheading` 19→26 · `lead` 18→22 · `body` 16→17 · `label` 11px mono, tracked 0.24em. Display sizes have tightened leading (0.84–0.98) and negative tracking. Utility `text-outline` gives outlined numerals.

## 5. Space, radius, depth
- **Spacing:** Tailwind's 4px scale, plus `gutter` clamp(20–56px), `section` clamp(96–224px), `section-sm`, and `header` 88px.
- **Grid:** `grid-site` / `<Grid><Col span={{base,md,lg}} start={{md,lg}}>`, 4 → 8 → 12 columns. Use asymmetric spans and offsets.
- **Radius:** `xs` 2 · `sm` 6 · `md` 12 · `lg` 20 · `xl` 32 · `2xl` 48 · pill. The logo's soft diamond corners justify mid radii. Editorial blocks stay sharp.
- **Shadows:** `e1`–`e3` (light elevation), `deep` (dark overlays), `glow-volt`, `glow-pulse` (focus/hover moments only).

## 6. Gradients and surfaces
`bg-aurora` (blue/volt light falling on matter) · `bg-horizon` (vertical dusk) · `bg-volt-sheen` · `bg-fade-ink` · `bg-grid-lines` · `bg-noise` (texture overlay) · `clip-diamond`.
Surfaces: `surface-glass` (floating UI over imagery only), `surface-metal` (hardware and infrastructure accents), `surface-raised` (default container). No glassmorphism everywhere and no rainbow gradients.

## 7. Components (`src/components`)
| Component | Notes |
|---|---|
| `ui/Button`, `TextLink` | primary / secondary / ghost / inverse · sm / md / lg · sliding arrow · `magnetic` · `cursor` label · Link or button (type="button" default) · external links announce "opens in a new tab" |
| `ui/Badge` | status tones mirror `ProductStatus`. `placeholder` tone flags non-final content |
| `ui/Tooltip` | hover **and** focus, Escape, `aria-describedby` on the trigger |
| `ui/Modal` | native `<dialog>`: focus trap and restore, inert background, Escape, backdrop click, scroll lock, `@starting-style` animation. Also handles browser force-close |
| `ui/SectionHeading` | scrambling index + kinetic title + intro; `stack` / `split` layouts |
| `ui/Loader` | `NodeLoader` (the mark's trail pulsing), `Spinner`, `Skeleton` |
| `layout/Section`, `Container`, `Grid`/`Col`, `SiteFooter`, `SiteShell` | environments and responsive layout |
| `media/MediaFrame` | fixed aspect ratio (no CLS), next/image, video, mask reveal, hover zoom, automatic **Placeholder** badge |
| `media/PlaceholderArt` | deterministic generative node art, the **only** stand-in for missing imagery (never stock photos) |
| `media/Gallery` | `mosaic` (asymmetric 6-beat rhythm) / `masonry` / `reel` (horizontal snap). Tiles are real buttons |
| `media/Lightbox` | full screen, ←/→, swipe, prev/next, counter, captions, video controls, focus returns to the thumbnail |
| `products/ProductPreview` | `row` (editorial index line, accent flood, hover visual) / `feature` (split showcase). Each product has its own accent |
| `navigation/SiteHeader` | fixed, `mix-blend-difference`, hides on scroll down, anchored during page transitions |
| `navigation/FullscreenMenu` | see §9 |
| `shared/IntroLoader` | see §8 |
| `navigation/RouteLink`, `RouteButton` | link when the route exists, otherwise a real button that announces "in build" |
| `ui/Toaster` | polite status messages (`notify()` from `lib/ui/toast`) |
| `ui/EmptyState` | honest empty state for sections without published content |
| `sections/home/*` | the homepage sections (Stage 3) |

## 8. Motion system (`src/lib/motion`, `src/components/motion`)
GSAP 3.15 + ScrollTrigger + SplitText, all registered once in `lib/motion/gsap.ts`. `useGSAP` handles cleanup on unmount. Tokens are in `lib/motion/tokens.ts`: ease `expo.out` / `power4.inOut`, durations 0.2 / 0.6 / 0.9 / 1.4s.

| Need | Component |
|---|---|
| Smooth scroll | `SmoothScroll`: Lenis on the GSAP ticker, synced with ScrollTrigger, off for reduced motion |
| Entrance / scroll reveal / stagger | `Reveal` (`rise` / `fade` / `blur` / `scale`, `stagger`) |
| Kinetic typography | `KineticText` (SplitText masked lines/words/chars + width-axis morph, screen-reader safe), `KineticHover` (per-char width wave), `ScrambleText` (glyph decode), `Marquee` (CSS ticker) |
| Scroll-lit text | `ScrubText`: words light up as you scroll through a statement |
| Image masking | `MaskReveal` (`up` / `down` / `left` / `right` / `diamond`) |
| Parallax | `Parallax` (`speed` −1…1, scrubbed) |
| Magnetic | `Magnetic` (fine pointers only) |
| Page transitions | `PageTransition`: React 19.3 `<ViewTransition>` + browser View Transitions. The old page lifts and blurs out, the new page wipes up. Header anchored. Back/forward stay instant |
| Scroll lock | `lockScroll` / `unlockScroll` (ref-counted, Lenis-aware) |
| Intro | `IntroLoader`: CSS-only, about 1.4s, `pointer-events:none`, once per session, skipped for reduced motion |

**No flash before hydration:** reveal targets carry `data-reveal`. CSS hides them only under `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)` until the component marks them ready. Content stays visible with JS off.
**Reduced motion:** no smooth scroll, reveals, parallax, magnetic, cursor, 3D, intro, or view-transition animation. Content appears immediately. A global CSS net shortens any remaining animation.
**Restraint:** animate selected moments, not every element.

## 9. Navigation
A full-screen `<dialog>`. It opens with a **diamond clip-path expanding from the Menu button**, then staggered kinetic links and an **ecosystem map** (desktop) whose nodes light up per hovered item. Keyboard: focus moves in, Escape closes, focus returns to the trigger, background is inert, scroll locks. Routes that aren't built yet appear as `aria-disabled` "In build" items, never dead links (`src/config/navigation.ts` → `available`). The footer holds the interactive-cursor toggle. Mobile uses a stacked list sized to fit long labels.

## 10. Interactive cursor
`CursorProvider`: a trailing ring that morphs into a volt label pill over `data-cursor="View product | Explore | Open | …"` and a soft ring over links and buttons. **The native cursor is never hidden.** It's active only for `(hover:hover) and (pointer:fine)` without reduced motion. Visitors can turn it off (menu footer or demo page), and the preference persists in localStorage.

## 11. 3D foundation (`src/components/three`)
- `capabilities.ts`: **full** (auto), **lite** (phones, low memory/cores, Save-Data: poster + "Load interactive 3D" opt-in, DPR ≤ 1.25, a third of the particles) or **none** (no WebGL2 or reduced motion: static poster). Detected once and cached.
- `CanvasShell`: R3F canvas sized to its parent, DPR caps, adaptive performance, **renders only while on screen**, error boundary plus WebGL-context-loss fallback, studio reflections via `RoomEnvironment` (no HDR download).
- `Scene3D`: tier-aware wrapper. Three.js and R3F load as a **separate lazy chunk** (verified absent from initial JS).
- `MarkPoster`: zero-JS static fallback built from the official mark.
- `EcosystemScene`: the Qtonz identity object used by the homepage hero and this demo. Metallic ring + seven instanced diamond nodes, filaments and a GPU-animated diamond particle field. Intro (nodes fly in, ring draws), pointer parallax and a pointer-following light, hover and click per node, scroll response (`progress` 0→1) and an FPS probe.

## 12. Content honesty in the UI
Placeholder media always shows a **Placeholder** badge. Demo products show **Sample data**. Unbuilt routes show **In build**. Nothing fictional is presented as Qtonz fact.

## 12b. Inner page building blocks (`src/components/page`)
- **PageHero**: breadcrumb, mono eyebrow, kinetic H1, intro, plus `aside` and `children` slots so each page keeps its own composition. Dark or light.
- **Breadcrumbs**, **PrevNext** (sibling records), **FilterChips** (single-select toggle buttons with `aria-pressed`), **SampleNote** (marks a sample record), **LegalPage** (legal template).
- Each page has one signature composition: catalogue rhythm (products), editorial rows + lattice (partners), tabbed photo explorer (infrastructure), masonry archive with large year numerals (culture), alternating portrait rows (leadership), lead story + index (insights), sticky portrait (profile), reading column with progress bar (article).
- Real photographs never carry a Placeholder badge. Areas without approved material show a "Pending approval" badge and an empty state instead of sample art.

## 13. Admin UI (later stage)
A separate, calm system: dark sidebar, light canvas, the same type family, `volt` for primary actions, and status badges (Draft / In review / Scheduled / Published / Archived).
