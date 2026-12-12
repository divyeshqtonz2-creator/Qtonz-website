# Implementation Plan

Stages are executed **only when the client assigns them**. Numbering follows the client's stage instructions. Each stage ends with tests and a `PROGRESS.md` update. The scopes after Stage 1 are proposals, and the client's stage brief is authoritative.

| # | Stage | Proposed scope | Status |
|---|---|---|---|
| 1 | **Architecture and project foundation** | Stack setup, structure, env, Prisma + migration, root layout, fonts, theme tokens, error/404/loading, basic responsive shell, ESLint/Prettier/Vitest/Playwright, official logo integration | ✅ Complete |
| 2 | **Qtonz creative design system** | Tokens, components, motion system, cursor, full-screen nav, R3F foundation and test scene, `/design-system` demo | ✅ Complete |
| 3 | **Homepage** | All 12 homepage sections, 3D hero, content layer with labelled placeholders, in-build link behaviour | ✅ Complete |
| 4 | **Public website pages** | Products list/detail, partners, infrastructure, culture, leadership, insights, about, contact, legal, empty states, SEO | ✅ Built, awaiting review |
| 5 | Backend core | Auth (argon2id, DB sessions, TOTP MFA), `proxy.ts`, rate limiting, per-type Zod schemas, storage drivers, upload pipeline, contact + SMTP, audit helper, admin CLI | — |
| 6 | Control Center | Dashboard + all 14 admin modules incl. Tiptap blog with scheduling/preview | — |
| 7 | Content wiring | Published-only reads, homepage toggles, draft import of `Product urls.txt` | — |
| 8 | Testing and hardening | Full Vitest/Playwright coverage, a11y, responsive, performance | — |
| 9 | Delivery docs | Setup, deploy, admin creation, backup and media storage guides | — |
