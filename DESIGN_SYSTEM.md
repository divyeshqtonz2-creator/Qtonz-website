# Design System — The Living Ecosystem

> Stage 1 implemented the token layer (`src/styles/globals.css`), fonts and logo. The design-foundation stage builds the components.

## Idea
Qtonz is presented as a living network: products, people, partners, infrastructure and culture are **nodes**. Throughout the site, a recurring **node-and-filament** motif connects sections. The hero object is derived from the **official Qtonz mark**: a rounded diamond with a trail of diamond nodes flowing out of it. In 3D, the nodes become a living particle trail that assembles into the mark, breathes, reacts to the cursor and opens up on scroll.

## Logo (official, supplied 2026-12-12)
- Source: `Qtonz Logo.svg`, stored unmodified as `public/brand/qtonz-logo-original.svg`. White artwork (`#fff`).
- The original file's artwork sits outside its viewBox, so it renders blank. The corrected copies `qtonz-logo.svg` (stacked lockup), `qtonz-mark.svg` and `qtonz-wordmark.svg` change **only the viewBox**. Paths, proportions and colour are untouched.
- Use the `<Logo variant="lockup|mark|wordmark" />` component. It masks the SVG and fills it with `currentColor`: white (original) on dark sections, `ink` on light editorial sections. The accent colour is used only for decorative brand moments.
- Clear space: at least the height of one mark node around the logo. Never stretch, recolour with gradients, or rebuild it as text.

## Colour
| Token | Hex | Use |
|---|---|---|
| `ink` | `#0A0B0D` | Immersive sections, base background |
| `charcoal` | `#15171B` | Raised dark surfaces |
| `graphite` | `#24272D` | Lines, borders on dark |
| `mist` | `#8B9099` | Secondary text, meta |
| `bone` | `#F3F2ED` | Editorial light sections, primary text on dark |
| `volt` | `#C8F43A` | Signature accent (sparingly: active states, key words, the cursor) |
| `pulse` | `#2F6BFF` | Electric blue: links, data/infra highlights, 3D rim light |

Rules: at most **one accent per viewport moment**. Glow only on the hero object and focused states. Alternate **dark immersive** sections (hero, infrastructure, leadership) with **light editorial** ones (intro, products, insights). Text contrast is ≥ 4.5:1 for body and ≥ 3:1 for large display.
The official logo is monochrome white, so it doesn't constrain the palette. `volt` and `pulse` remain provisional until Qtonz confirms brand colours.

## Typography
- **Display:** Archivo, a variable font with a width axis (`wdth` 62–125, loaded via `next/font`). Utilities: `font-display-wide` and `font-display-condensed`. The width animates on reveal and hover.
- **Text:** Inter (variable), for highly legible body copy.
- **Mono:** JetBrains Mono, for section indices (`01 / PRODUCTS`), meta and labels.
- Fluid scale via `clamp()`: display runs from 3.5rem to 12rem, and body from 1rem to 1.125rem with a 1.6 line height.

## Layout & spacing
12-column fluid grid, 4px base unit, section rhythm `clamp(6rem, 14vw, 14rem)`. Asymmetric compositions are encouraged. Each section uses a **different composition** (no repeated card grids):
- Products: sticky split-screen showcase
- Partners: constellation
- Infrastructure: explorer with panel
- Culture: masonry + horizontal reel + year timeline
- Leadership: cinematic portrait strip
- Insights: editorial magazine grid

## Motion language
| Pattern | Where |
|---|---|
| Masked line reveals + width-axis morph | Section headlines |
| Scroll-scrubbed 3D transform | Hero → intro |
| Sticky pinned showcase | Products |
| Horizontal scroll reel | Culture |
| Node-link draw-on | Partners, journey timeline |
| Magnetic hover | Primary buttons, nav items |
| Contextual cursor label ("VIEW PRODUCT", "EXPLORE", "OPEN") | Desktop fine pointers only. The native cursor is never hidden |

Easing `cubic-bezier(.16,1,.3,1)`. Durations: 200ms for micro, 600–900ms for reveals, under 700ms for page transitions. **Reduced motion:** no scrubbing, parallax, 3D or cursor; content appears with simple fades.

## Components (Stage 3)
Button (primary / ghost / magnetic), Link, SectionHeader (index + kinetic title), MediaFrame (image/video with mask reveal + placeholder flag), Modal, Lightbox (keyboard, captions, video), FullscreenMenu, Footer, Loader, PageTransition, Cursor, EmptyState, Tag/Filter chips, Badge (product status).

## Admin UI
A separate, calm system: dark sidebar, light content canvas, the same type family, `volt` for primary actions, clear status badges (Draft / In review / Scheduled / Published / Archived).
