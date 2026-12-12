# Implementation Plan

Stages are executed **only when the client assigns them**. Numbering follows the client's stage instructions. Each stage ends with tests and a `PROGRESS.md` update. The scopes after Stage 1 are proposals, and the client's stage brief is authoritative.

| # | Stage | Proposed scope | Status |
|---|---|---|---|
| 1 | **Architecture and project foundation** | Stack setup, structure, env, Prisma + migration, root layout, fonts, theme tokens, error/404/loading, basic responsive shell, ESLint/Prettier/Vitest/Playwright, official logo integration | ✅ Complete |
| 2 | Design foundation | Design components: buttons, cards, modal/lightbox, full-screen nav, footer, cursor, loader, page transitions, GSAP/Lenis utilities, reduced-motion layer | Proposed next |
| 3 | Public website | Homepage (hero 3D object derived from the logo mark + static fallback, 11 sections), all listing/detail routes, legal, empty states, SEO | — |
| 4 | Backend core | Auth (argon2id, DB sessions, TOTP MFA), `proxy.ts`, rate limiting, per-type Zod schemas, storage drivers, upload pipeline, contact + SMTP, audit helper, admin CLI | — |
| 5 | Control Center | Dashboard + all 14 admin modules incl. Tiptap blog with scheduling/preview | — |
| 6 | Content wiring | Published-only reads, homepage toggles, draft import of `Product urls.txt` | — |
| 7 | Testing and hardening | Full Vitest/Playwright coverage, a11y, responsive, performance | — |
| 8 | Delivery docs | Setup, deploy, admin creation, backup and media storage guides | — |
