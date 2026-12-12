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
