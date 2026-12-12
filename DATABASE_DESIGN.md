# Database Design

PostgreSQL 18 · Prisma 7.10 · schema in `prisma/schema.prisma` · migrations in `prisma/migrations/`.

## Principles
- **Typed relational columns**, not a giant JSON blob. JSON is used only for the Tiptap document (`BlogPost.contentJson`), product store links, and audit metadata.
- **Every public type has a publishing state**: `PublishStatus` (DRAFT/PUBLISHED/ARCHIVED) or, for blog posts, `PostStatus` (DRAFT/IN_REVIEW/SCHEDULED/PUBLISHED/ARCHIVED).
- Unique **slugs**, `createdAt`/`updatedAt` everywhere, `displayOrder` for admin reordering.
- **Media binaries never go in Postgres.** `MediaAsset` stores the storage key or external URL plus metadata (alt text, caption, dimensions, size, folder, `isPlaceholder`).
- **Safe deletes:** join tables cascade from their parent; a `MediaAsset` still used in a gallery is protected by `onDelete: Restrict`, while optional single references (logo, cover…) use `SetNull`. Categories with items are `Restrict`.
- **Verification flags** enforce the content rules at data level: `Partner.relationshipVerified` / `logoUsageApproved`, `OfficeLocation.addressApproved`, `Product.internalNote`, and `CompanyMilestone.sourceNote`.

## Models
| Group | Models |
|---|---|
| Auth | `AdminUser` (role + `extraPermissions[]`, encrypted MFA secret), `AdminSession` (hashed token), `RateLimit`, `AuditLog` |
| Media | `MediaAsset` (IMAGE / VIDEO / DOCUMENT / EXTERNAL_VIDEO) |
| Products | `Product`, `ProductFeature`, `ProductMedia` (ordered screenshots) |
| Partners | `Partner` |
| Infrastructure | `InfrastructureCategory` → `InfrastructureItem` → `InfrastructureMedia` |
| Culture | `CultureEvent` (enum category, denormalised `year`) → `EventMedia` |
| Leadership | `LeadershipMember` (portrait, optional video, optional `presentation3dUrl`) |
| Blog | `BlogPost`, `BlogCategory`, `BlogTag`, `BlogPostTag` (composite PK), `previewToken` |
| Company | `CompanyMilestone` (year required, month optional), `OfficeLocation` → `OfficeLocationMedia` |
| Inquiries | `ContactInquiry` (status, `emailDelivery`, hashed IP), `InquiryNote` |
| Site | `SiteSetting` (singleton `id="site"`, homepage section toggles, SEO defaults, legal HTML), `SocialLink`, `NavigationItem` |

## "Role and permissions"
Roles are a Postgres enum (`SUPER_ADMIN`, `EDITOR`, `AUTHOR`). Capabilities are defined in code (`src/lib/permissions`) so they're versioned, reviewable and unit-tested. Per-user grants (`INQUIRIES_MANAGE`, `MEDIA_MANAGE`, `BLOG_PUBLISH`) live in `AdminUser.extraPermissions`. See DECISIONS D-005.

## Key indexes
`(status, displayOrder)` on showcase types · `(status, publishedAt)` on posts · `(year, category)` on events · `(entityType, entityId)` and `createdAt` on audit · `tokenHash` unique and `expiresAt` on sessions.

## Seed (`npm run db:seed`)
Structural defaults only: settings singleton (company name + official tagline), navigation, the seven blog categories from the brief, and the six infrastructure categories as **drafts**. No company facts.

## Backups
Production: daily `pg_dump -Fc` with 30-day retention plus provider point-in-time recovery. Media bucket versioning is on. Restores are tested quarterly. Full details come with the Stage 9 docs.
