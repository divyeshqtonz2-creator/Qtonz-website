/**
 * Seeds ONLY structural, non-factual defaults:
 *  - the SiteSetting singleton (company name + official tagline from the brief)
 *  - navigation items
 *  - blog categories named in the brief
 *  - infrastructure categories from the brief, as unpublished DRAFTS
 * It never creates products, partners, people, events, milestones, offices or statistics.
 * Idempotent: safe to run repeatedly.
 */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

async function main() {
  await prisma.siteSetting.upsert({ where: { id: "site" }, update: {}, create: { id: "site" } });

  const header = [
    "Home:/",
    "Products:/products",
    "Partners:/partners",
    "Infrastructure:/infrastructure",
    "Culture:/culture",
    "Leadership:/leadership",
    "Insights:/insights",
    "About Qtonz:/about",
    "Contact:/contact",
  ];
  const legal = ["Privacy Policy:/legal/privacy", "Terms of Use:/legal/terms"];
  if ((await prisma.navigationItem.count()) === 0) {
    await prisma.navigationItem.createMany({
      data: [
        ...header.map((x, i) => ({
          label: x.split(":")[0],
          href: x.split(":")[1],
          location: "HEADER" as const,
          displayOrder: i,
        })),
        ...legal.map((x, i) => ({
          label: x.split(":")[0],
          href: x.split(":")[1],
          location: "LEGAL" as const,
          displayOrder: i,
        })),
      ],
    });
  }

  const blogCategories = [
    "Technology",
    "Product Innovation",
    "AI and Emerging Technology",
    "Engineering",
    "Company News",
    "Culture and Events",
    "Industry Insights",
  ];
  for (const [i, name] of blogCategories.entries()) {
    await prisma.blogCategory.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name), displayOrder: i },
    });
  }

  const infra = [
    "Server and Network Infrastructure",
    "Development Environment",
    "Office Infrastructure",
    "Technical Operations",
    "Workstations and Hardware",
    "Collaboration Spaces",
  ];
  for (const [i, name] of infra.entries()) {
    await prisma.infrastructureCategory.upsert({
      where: { slug: slugify(name) },
      update: {},
      create: { name, slug: slugify(name), displayOrder: i, status: "DRAFT" },
    });
  }
  console.log("Seed complete (structural defaults only).");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
