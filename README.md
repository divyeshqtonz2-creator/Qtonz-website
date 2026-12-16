# Qtonz — The Living Ecosystem

The public website and the **Qtonz Control Center** CMS for Qtonz Infosoft Pvt. Ltd.
*Trust is Everything.*

> **Status:** Stage 1 (architecture and project foundation) complete. See [PROGRESS.md](PROGRESS.md).

## Docs
[Project brief](PROJECT_BRIEF.md) · [Implementation plan](IMPLEMENTATION_PLAN.md) · [Architecture](ARCHITECTURE.md) · [Design system](DESIGN_SYSTEM.md) · [Database design](DATABASE_DESIGN.md) · [Decisions](DECISIONS.md) · [Progress](PROGRESS.md)

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP/ScrollTrigger · Motion · Three.js / React Three Fiber · PostgreSQL · Prisma 7 · Zod · Tiptap

## Local development
Requirements: Node ≥ 20.9 (tested on 26.15 LTS) and PostgreSQL ≥ 15.

```powershell
npm install
```
```powershell
Copy-Item .env.example .env   # then fill in DATABASE_URL and AUTH_SECRET
```
```powershell
npx prisma migrate dev
```
```powershell
npm run db:seed
```
```powershell
npm run dev
```

Open http://localhost:3000. `GET /api/health` reports database connectivity.

### This machine
Node and PostgreSQL are portable installs (see DECISIONS D-001). Before working, start the database:
```powershell
& "$env:USERPROFILE\tools\pg18\pgsql\bin\pg_ctl.exe" -D "$env:USERPROFILE\tools\pgdata-qtonz" -l "$env:USERPROFILE\tools\pgdata-qtonz\server.log" -o "-p 5433" start
```
and put Node on the PATH for the session:
```powershell
$env:Path = "$env:USERPROFILE\tools\node-v26.15.0-win-x64;$env:Path"
```

## Scripts
| Script | Purpose |
|---|---|
| `dev` / `build` / `start` | Next.js |
| `lint` / `typecheck` / `test` | ESLint · tsc · Vitest |
| `test:e2e` | Playwright against a production build (run `build` first) |
| `format` / `format:check` | Prettier |
| `check` | typecheck + lint + format check + unit tests |
| `db:migrate` / `db:deploy` / `db:seed` / `db:studio` | Prisma |
| `admin:create` / `admin:reset-mfa` | Admin CLI (added in Stage 5) |

## GitHub Pages (static site)

The public site can be published as plain files:

- `npm run build:pages` writes the static site to `out/`. Set `NEXT_PUBLIC_BASE_PATH` (for example `/Qtonz-website`) and `NEXT_PUBLIC_SITE_URL` when it is served from a sub-path.
- `.github/workflows/pages.yml` runs that build and deploys it on every push to `main`. One-time setup: repository Settings → Pages → Source: **GitHub Actions**.
- Placeholder content is always off in this build. The preview flag is read at build time, so a server build that should show placeholders must be built with `SHOW_PLACEHOLDER_CONTENT=true`.
- Not available on the static site: the Control Center, the database, API routes, sending the inquiry form, and insights filters. See D-053 in `DECISIONS.md`.

## Brand assets
The official logo is in `public/brand/`. Use the `<Logo>` component; see DESIGN_SYSTEM.md → Logo.

## Content rules
Only Qtonz-owned products, verified partners, approved infrastructure info, real events and approved leadership profiles may be published. Missing information stays in **draft** or shows an empty state. Never commit secrets: `.env` is gitignored.

## Placeholder preview
Until real content is published, the homepage can show clearly labelled sample records for design review. `SHOW_PLACEHOLDER_CONTENT` controls this: it defaults to on in development and **off in production**, where sections show empty states instead. Keep it off on the live site.

Sample detail pages (for example `/products/sample-product-a`) exist only while preview is on; with it off they return 404.

Links to pages that are not built yet show an "in build" message. Add a route to `src/config/routes.ts` when its page ships. All public pages are built as of Stage 4.

## Products
The product list is `Product urls.txt` (one Google Play link per line under a "Games" or "Android" heading). After changing it run `node scripts/fetch-products.mjs`; it needs internet access and rewrites `src/lib/content/products-data.json` and the icons in `public/images/products/`.

Company milestones, branches and the partner list are in `src/lib/content/company.ts`. After changing a leader portrait run `node scripts/crop-headshots.mjs`.

## Culture and leadership photographs
Originals go in `Photos/Culture Photos/` and `Photos/Owners Photo/` (gitignored). Map each file to an event or leader in `scripts/optimize-photos.mjs`, run `node scripts/optimize-photos.mjs`, and the photo appears in the culture gallery (leaders also need an entry in `src/lib/content/leaders.ts`). The group names in the script only keep photos of one occasion together; they are not shown on the site. Convert HEIC files to JPG into `Photos/Culture Photos/_converted/` first.

## Office photographs
Originals go in `Photos/Office Photo/` (gitignored). Run `node scripts/optimize-office-photos.mjs` to write web-sized copies to `public/images/office/`, then reference them in `src/lib/content/office.ts`. Check each photo for names, screens or documents before using it.
