# Decisions Log

| ID | Date | Decision | Why |
|---|---|---|---|
| D-001 | 2026-12-12 | Portable Node 26.15 LTS and PostgreSQL 18.2 installed under the user's `tools` folder (local DB on port **5433**) | Neither was installed and winget's sources were broken. Downloads came from nodejs.org (SHA-256 verified) and the official EDB binaries. Port 5433 avoids clashing with any future system Postgres |
| D-002 | 2026-12-12 | Next.js 16.5 / React 19.3 / Tailwind 4.3 / Prisma 7.10 | Latest stable releases with mutually compatible peer ranges. Prisma 8 is still an RC |
| D-003 | 2026-12-12 | TypeScript 5.9.3, not 7.x | `eslint-config-next@16.5.1` supports TS `<6.1` |
| D-004 | 2026-12-12 | Auth built on maintained primitives (argon2id, opaque hashed DB sessions, RFC 6238 TOTP, jose) instead of a full auth framework | We need only email/password + MFA for a small admin team with a custom role model. This keeps the security boundary small, auditable and free of framework churn. All crypto comes from maintained libraries or `node:crypto` |
| D-005 | 2026-12-12 | Roles as a DB enum; capability matrix in code + per-user grants | Permissions are reviewed with code and unit-tested. Grants cover cases like "editor who may manage inquiries" |
| D-006 | 2026-12-12 | Public pages rendered per request (`force-dynamic`) | Publishing and scheduled posts go live instantly, and builds don't require DB access. Can be moved to tag-based caching later if traffic needs it |
| D-007 | 2026-12-12 | npm `overrides`: `effect@^3.22.1` | Patches a ReDoS advisory (GHSA-7589-6fvf-x4pw) in a transitive dependency of the Prisma CLI's config loader. `npm audit` now reports 0 vulnerabilities |
| D-008 | 2026-12-12 | npm `allowScripts` approves esbuild, prisma and @prisma/engines | npm 11 gates install scripts. These three are required (engine/binary downloads) |
| D-009 | 2026-12-12 | No SVG uploads | SVG can carry script (XSS). Logos are uploaded as PNG/WebP. The official logo SVG, once supplied, ships in `public/brand/` through code review |
| D-010 | 2026-12-12 | `Product urls.txt` listings will be imported as **DRAFT** products, not published | Content rule: ownership and descriptions must be verified by Qtonz before publishing |
| D-011 | 2026-12-12 | Corrected logo copies with a fixed viewBox (artwork bounds measured in-browser with `getBBox`). The original file is kept unmodified | The supplied SVG draws at negative coordinates outside its 0 0 1296 1296 viewBox and renders empty. Shapes and colours are unchanged |
| D-012 | 2026-12-12 | `<Logo>` renders the SVG as a CSS mask filled with `currentColor` | One source file serves dark and light sections and stays a cacheable static asset |
| D-013 | 2026-12-12 | Fonts: Archivo (width axis), Inter, JetBrains Mono via `next/font/google` (self-hosted at build) | Expressive kinetic display type, no layout shift, no runtime requests to Google |
| D-014 | 2026-12-12 | Playwright uses the installed Google Chrome (`channel: "chrome"`) locally, with desktop and Pixel 7 projects | No browser download needed. CI sets `PW_CHANNEL=""` and installs Chromium |
| D-015 | 2026-12-12 | Prettier 3 + tailwind plugin, `eslint-config-prettier`, `@/` import alias enforced by ESLint | Consistent formatting and imports with no lint/format conflicts |
| D-016 | 2026-12-12 | Analytics env vars are documented but nothing is wired yet | Optional per the brief. A provider (Plausible, or GA4 with consent) will be added only when chosen |
| D-017 | 2026-12-12 | Keep the `AGENTS.md` that `next dev` generates | Written by Next.js 16.5 itself (verified in `node_modules/next/dist/server/lib/generate-agent-files.js`). It's re-created if removed |
| D-018 | 2026-12-12 | Page transitions use React 19.3 `<ViewTransition>` on each page, with the header anchored by `view-transition-name` | Native browser feature recommended by the installed Next docs. No JS animation library is needed, and unsupported browsers just navigate instantly |
| D-019 | 2026-12-12 | Reveal pre-state hidden only under `@media (scripting: enabled) and (prefers-reduced-motion: no-preference)` | No flash before hydration, and content stays visible with JS off or reduced motion |
| D-020 | 2026-12-12 | Modal, Lightbox and menu are native `<dialog>` elements, cleaned up in the native `close` event | Built-in focus trap, inert background and Escape. A single cleanup path also covers Chrome force-closing on repeated Escape |
| D-021 | 2026-12-12 | Custom cursor is an add-on: never hides the native cursor, fine pointer only, off for reduced motion, toggle saved to localStorage | Brief: "optional… must not disable the standard cursor" |
| D-022 | 2026-12-12 | 3D render tiers: full / lite (opt-in) / none (poster). three.js only loads through `next/dynamic` with ssr disabled | Keeps phones and low-power devices fast and the initial bundle small. Verified that no three.js is in the initial JS |
| D-023 | 2026-12-12 | Unbuilt routes appear in the menu as `aria-disabled` "In build" items, not links | Rule: no links that go nowhere |
| D-024 | 2026-12-12 | Missing imagery uses deterministic generative `PlaceholderArt` with a visible "Placeholder" badge. Demo products are badged "Sample data" | Rules: no stock photos of "employees", and no fictional content presented as fact |
| D-025 | 2026-12-12 | `font-display-wide` uses width 100 below 768px and 125 above | Width 125 breaks long words such as "ECOSYSTEM" on 375px screens |
| D-026 | 2026-12-12 | Homepage content comes from one layer (`lib/content/home.ts`). Placeholder records appear only when `SHOW_PLACEHOLDER_CONTENT` allows it: default on in development, off in production | Lets the design be reviewed with labelled samples while making it impossible to publish fictional content by default |
| D-027 | 2026-12-12 | Links to pages that are not built use `RouteLink` / `RouteButton`: a real button that announces "in build". `config/routes.ts` is the registry | Brief: working navigation or clearly defined development behaviour. No dead links, no 404s, and no call-site changes when pages ship |
| D-028 | 2026-12-12 | Reveal components do not use ScrollTrigger `once: true` | A `once` trigger removes itself during GSAP's refresh loop, which throws when a page mounts while the window is still scrolled far down |
| D-029 | 2026-12-12 | The hero object is the Stage 2 mark scene promoted to `EcosystemScene`; its seven nodes map to seven site areas | The mark is the Qtonz identity. One scene serves the hero and the design-system demo |
| D-030 | 2026-12-12 | Global presence uses an abstract dotted globe with no map data and no pins | A map with pins would imply locations that are not verified yet |
| D-031 | 2026-12-12 | Public layout is `force-dynamic` | The preview flag and (later) published content are read per request, in line with D-006 |
| D-032 | 2026-12-12 | Playwright `expect` timeout raised to 12s | Headless Chrome renders WebGL in software, so navigations around the 3D homepage are slow under parallel load |
| D-033 | 2026-12-12 | All public content is read through `lib/content/index.ts` using typed models in `lib/content/types.ts`. Sample records come from `placeholders.ts` only when preview is on; with preview off lists are empty and detail lookups return null (404) | One swap point for the database stage, and sample records cannot be published by accident |
| D-034 | 2026-12-12 | Supplied office photos are used as real content through a manifest (`lib/content/office.ts`) with web-sized copies in `public/images/office`. Originals in `Photos/` are gitignored. Photo 24 is excluded | Originals are 58 MB; the excluded photo shows visitors' names on a whiteboard |
| D-035 | 2026-12-12 | Listing and static pages live in the route group `(public)/(index)` with the loading state; detail routes sit outside it | A loading boundary above a page starts the response before `notFound()` runs, so missing records returned 200. Outside the boundary they return a real 404 |
| D-036 | 2026-12-12 | Playwright workers capped at 4 locally and 2 in CI | Headless Chrome renders the 3D pages in software; more parallel workers only cause timeouts |
| D-037 | 2026-12-12 | The inquiry form validates with the shared Zod schema but sends nothing until the backend stage, and says so in the UI | A form that appears to send but does not would mislead visitors |
| D-038 | 2026-12-12 | Insights filtering, search and pagination use URL query parameters and render on the server; filtered views are `noindex` | Shareable, works without JavaScript, and maps directly to database queries later |
| D-039 | 2026-12-12 | Infrastructure areas without approved material are shown as "Pending approval" rather than filled with sample art | The page mixes real photos with missing areas; sample art beside real photos could be read as real |
| D-040 | 2026-12-12 | Supplied culture and leadership photos are real content (`lib/content/culture.ts`, `leaders.ts`). When real records exist the sample records for that type are not shown at all | Real and sample records must never appear side by side |
| D-041 | 2026-12-12 | Leaders carry only the supplied name, title and portrait; biographies stay empty. Event dates come from photo capture dates; titles are marked as awaiting confirmation | Nothing about people or events is invented |
| D-042 | 2026-12-12 | Infrastructure shows three areas only (workstations, office, collaboration). Server and network, development environment and technical operations were removed; this supersedes the pending areas in D-039 | Requested by Qtonz |
| D-043 | 2026-12-12 | Culture is one photo gallery with no event names, dates or filters; no event pages are published. Supersedes the dated events in D-040 and D-041 | Requested by Qtonz |
| D-044 | 2026-12-12 | Products come from the supplied URL list; name, description and icon are read from each public store listing. Ratings, installs and publisher account names are not published | Ratings go stale; publisher names were not asked for |
| D-045 | 2026-12-12 | Google is listed as the only partner, by name only, without its logo | No approved partner logo or wording was supplied |
| D-046 | 2026-12-12 | Leadership uses arch cards with round portraits; the header uses the full logo lockup | Requested by Qtonz |
| D-047 | 2026-12-14 | Black and orange theme site-wide; token names `volt` and `pulse` are kept and now hold orange values; `.theme-light` is a lifted black. Supersedes the lime and blue accents (D-018 onward) | Requested by Qtonz; keeping the names avoids touching every component |
| D-048 | 2026-12-14 | Homepage uses pinned and scrubbed scroll scenes on desktop only; phones and reduced motion get the final state without pinning | Performance and accessibility |
| D-049 | 2026-12-14 | Homepage hero uses a moving runway of real product icons instead of the 3D logo; no logo in the hero. Supersedes the 3D-mark hero (D-026 onward) | Requested by Qtonz; shows the actual products and removes WebGL from the homepage |
| D-050 | 2026-12-14 | Single-partner state is a thank-you section; the partner is named in text, with no third-party logo until an approved asset is supplied | Requested by Qtonz; avoids misusing a partner's brand |
| D-051 | 2026-12-14 | The opening animation plays on every full page load (was once per session); it stays non-blocking and is skipped for reduced motion | Requested by Qtonz |

## D-052 — Products on a phone, offices on a globe (2026-12-14)

Requested by Qtonz. Products are shown on a phone that switches on and moves from mobile applications to games as the page scrolls; the areas are also tabs so the content never depends on scrolling. Global presence is a scroll scene on a dotted globe with a pin drop per office. Offices carry optional `company` and `coordinates` fields; an office without coordinates gets no pin. The globe uses hand-drawn outlines generated at build time rather than a map dataset.

## D-053 — Static export for GitHub Pages; public pages rendered at build time (2026-12-16)

- **Decision:** the public site can be built as plain files (`npm run build:pages` → `out/`) and is published to GitHub Pages by `.github/workflows/pages.yml`. To make that possible, public pages are now rendered at build time instead of per request (this replaces the per-request rendering of D-006 until the database integration stage).
- **Why:** GitHub Pages serves files only: no Node server, no database, no API routes. All public content currently comes from typed files in `src/lib/content`, so nothing is lost.
- **How:** `STATIC_EXPORT=true` switches `next.config.ts` to `output: "export"` with a base path and a pass-through image loader. Server-only routes are named `*.server.ts` (`api/health/route.server.ts`) so the export does not see them. Detail routes list their pages with `generateStaticParams`; raw asset URLs go through `withBasePath`.
- **Consequences:** the placeholder-preview flag (`SHOW_PLACEHOLDER_CONTENT`) is read when the site is built, not at request time. The static site always builds with it off. On the static site the insights listing ignores query-string filters, the inquiry form validates but cannot store or send messages, and security headers from `next.config.ts` do not apply. The Control Center (admin, database, uploads, email) cannot run on GitHub Pages and will need a Node host.

## D-054 - Scroll scenes run on every screen size (2026-12-17)

- **Decision:** the pinned, scroll-driven scenes (products phone, infrastructure photo, company timeline, globe) and the leadership roster now run on phones and tablets exactly as on desktop. Reduced motion still turns them all off.
- **Why:** Qtonz asked for the same animations on mobile as on desktop. This replaces the earlier choice (Stages 2 to 4, D-052) of simpler, unpinned versions on small screens.
- **How:** each scene's GSAP `matchMedia` condition is now `(prefers-reduced-motion: no-preference)` only, with phone layouts sized to fit one screen (smaller phone, compact tabs, smaller globe, a horizontal timeline at all sizes, the leadership portrait pinned above the names). `ScrollTrigger.config({ ignoreMobileResize: true })` stops scenes jumping when the phone's address bar slides in or out; pins use `anticipatePin`.
- **Trade-off:** on phones the page is longer (each pinned scene adds scroll distance), and the timeline scrolls sideways instead of being a vertical list.
