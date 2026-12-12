# Architecture

## Stack (versions verified for compatibility on 2026-12-12)
| Layer | Choice |
|---|---|
| Framework | Next.js **16.5.1** (App Router, Turbopack, `proxy.ts`), React **19.3.1**, TypeScript **5.9.3** |
| Styling | Tailwind CSS **4.3** (CSS-first `@theme` tokens) |
| Motion | GSAP **3.15** + ScrollTrigger, `@gsap/react`, Motion **15**, Lenis (smooth scroll) |
| 3D | three **0.187** + @react-three/fiber **9.8**. Loaded dynamically on the homepage only, with a static fallback |
| Data | PostgreSQL **18**, Prisma **7.10** (`prisma-client` generator + `@prisma/adapter-pg`) |
| Validation | Zod **4** (shared between client and server) |
| Rich text | Tiptap **3.35** (JSON stored, sanitised HTML rendered) |
| Auth | Custom, built on maintained primitives: `@node-rs/argon2` (argon2id), opaque DB sessions, RFC 6238 TOTP via `node:crypto`, `jose` for short-lived signed tokens. See DECISIONS D-004 |
| Media | Storage interface → `local` driver (dev) or `s3` driver (any S3-compatible provider), `sharp` for metadata/variants |
| Email | Nodemailer over configurable SMTP (optional) |
| Tests | Vitest (unit), Playwright (e2e) |

> Prisma CLI 8 is still a release candidate on npm, so we pin the stable 7.10 line. TypeScript 7 (the native port) is outside `eslint-config-next`'s supported range, so we stay on 5.9.

## Folder structure
✅ = exists now · ⏳ = folder reserved, filled in a later stage
```
prisma/              schema.prisma · migrations/ · seed.ts                      ✅
prisma.config.ts     Prisma 7 config (datasource URL from env)                  ✅
scripts/             create-admin.ts · reset-mfa.ts                             ⏳
src/
  app/
    layout.tsx       root: fonts, metadata, viewport                            ✅
    error.tsx · global-error.tsx · not-found.tsx · loading.tsx                  ✅
    (public)/design-system  living design-system demo (noindex)                ✅
    (public)/        layout (SiteShell) + pages: products/[slug], partners,     ✅ shell · ⏳ pages
                     infrastructure, culture/[slug], leadership/[slug],
                     insights/[slug], about, contact, legal/*
    admin/           login + Control Center modules                             ⏳
    api/health       DB connectivity check                                      ✅
    api/…            media upload/serve, contact, preview                       ⏳
  components/
    layout/          Container, SkipLink, SiteShell, Section, Grid, SiteFooter  ✅
    shared/          Logo, IntroLoader, InlineScript                            ✅
    ui/              Button, Badge, Tooltip, Modal, SectionHeading, Loader      ✅
    motion/          Reveal, KineticText/Hover, Scramble, Mask, Parallax, …     ✅
    navigation/      SiteHeader, FullscreenMenu                                 ✅
    cursor/          CursorProvider (optional label cursor)                     ✅
    media/           MediaFrame, Gallery, Lightbox, PlaceholderArt              ✅
    products/        ProductPreview                                             ✅
    three/           capabilities, CanvasShell, Scene3D, MarkPoster, test scene ✅
    sections/home/   the 12 homepage sections                                   ✅
    forms/ admin/                                                               ⏳
  config/            navigation.ts · routes.ts (registry of built routes)       ✅
  hooks/             useMediaQuery / useReducedMotion / useFinePointer          ✅
  lib/
    env.ts           Zod-validated, lazily parsed server env + public env       ✅
    database/        prisma.ts → db() lazy singleton                            ✅
    permissions/     role → capability model                                    ✅
    validations/     common.ts (slug, http URL, status…) · per-type schemas     ✅ · ⏳
    seo/             site.ts (brand constants, absoluteUrl)                     ✅
    motion/          GSAP registration, motion tokens, Lenis + scroll lock      ✅
    design/          token manifest (test-locked to globals.css)                ✅
    content/         home.ts: homepage content source + placeholder preview     ✅
    ui/              toast store                                                ✅
    utils/           cn, slugify                                                ✅
    auth/ storage/                                                              ⏳
  generated/prisma   Prisma client output (gitignored, built on install)
  styles/globals.css Tailwind 4 @theme tokens                                   ✅
public/brand         official logo: original + corrected lockup/mark/wordmark   ✅
public/images · videos · models                                                 ⏳
tests/unit (Vitest) · tests/e2e (Playwright)                                    ✅
```

## Code conventions
- Imports always use the `@/` alias. ESLint (`no-restricted-imports`) rejects `../` paths.
- Formatting: Prettier (120 columns, with the Tailwind class-sorting plugin). ESLint runs with `eslint-config-prettier`, so the two never conflict. `npm run check` runs typecheck, lint, format check and unit tests.
- Server-only modules import `server-only`. Env values come from `serverEnv()` and are never read from `process.env` directly. Validation errors name the variable but never echo its value.
- The database client is created lazily (`db()`), so builds and tooling don't need a database.

## Database workflow
Edit `prisma/schema.prisma`, run `npm run db:migrate -- --name <change>` (creates and applies SQL in `prisma/migrations/`), commit the migration, and deploy with `npm run db:deploy`. Run `npm run db:seed` for structural defaults (idempotent).

## Routing
Public: `/`, `/products`, `/products/[slug]`, `/partners`, `/infrastructure`, `/culture`, `/culture/[slug]`, `/leadership`, `/leadership/[slug]`, `/insights`, `/insights/[slug]`, `/about` (journey + presence), `/contact`, `/legal/privacy`, `/legal/terms`.
Supporting: `/sitemap.xml`, `/robots.txt`, custom 404 (`app/not-found.tsx`).
Listing and static pages sit in the route group `(public)/(index)` together with `loading.tsx`. Detail routes (`[slug]`) sit outside the group so `notFound()` returns a real 404 status (D-035). `src/config/routes.ts` is the registry of built routes; navigation availability derives from it.
Admin: `/admin/login`, `/admin` (dashboard), `/admin/{products,partners,infrastructure,culture,leadership,blog,media,journey,locations,inquiries,users,settings,audit,account}`.

## Rendering & data flow
- Public pages are server components that read **published** content through `lib/content/*` query functions. They render per request (`force-dynamic`) so publishing and scheduled posts take effect immediately and builds don't need a database.
- Visibility rules live in one place per type. Blog: `status ∈ {PUBLISHED, SCHEDULED} AND publishedAt ≤ now()`.
- Admin mutations are **server actions** that, in order: authenticate → check capabilities → validate with Zod → write in a transaction → append to the audit log → `revalidatePath`.
- Until the database stage, `lib/content/index.ts` returns supplied real content (brand constants, office photographs) plus labelled sample records when placeholder preview is on. Page components depend only on the function signatures and the types in `lib/content/types.ts`.
- Client components exist only where interaction needs them (3D, motion, galleries, editor, forms).

## Security model
- `proxy.ts` only does a cheap redirect for `/admin/*` when there's no session cookie. **Real checks run in every server action and route handler** (`requireUser()` + `assertCan()`).
- Sessions: 256-bit random token in an `HttpOnly; Secure; SameSite=Lax` cookie. Only its SHA-256 is stored. Sessions are rotated on login and revoked on password change or deactivation.
- MFA: TOTP secret encrypted with AES-256-GCM (key derived from `AUTH_SECRET`).
- Rate limits stored in the DB (`RateLimit` table) for login and contact.
- Uploads: magic-byte sniffing, allow-list (JPEG/PNG/WebP/AVIF/GIF, MP4/WebM, PDF), size caps from env, randomised storage keys, no SVG uploads (XSS vector).
- Rich text sanitised server-side with `sanitize-html` before storage.
- Security headers set in `next.config.ts`. Secrets come only from env (`.env` is gitignored, `.env.example` is documented).

## Performance strategy
Three.js is loaded with `next/dynamic` (`ssr:false`) only inside the hero, behind capability checks (WebGL, `prefers-reduced-motion`, `deviceMemory`/save-data), with a static poster fallback. `next/image` handles responsive media. Videos get posters + `preload="none"`. GSAP contexts are cleaned up on unmount. Fonts come through `next/font` (self-hosted, no CLS).
