import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  ARTICLES_PER_PAGE,
  getAbout,
  getArticle,
  getArticles,
  getContactChannels,
  getCultureEvent,
  getCultureEvents,
  getInfrastructure,
  getLeader,
  getLeaders,
  getLegal,
  getPartners,
  getProduct,
  getProducts,
  queryArticles,
} from "@/lib/content";
import { OFFICE } from "@/lib/content/office";
import { BRAND } from "@/lib/seo/site";
import { inquirySchema } from "@/lib/validations/inquiry";

const preview = (on: boolean) => vi.stubEnv("SHOW_PLACEHOLDER_CONTENT", on ? "true" : "false");
afterEach(() => vi.unstubAllEnvs());

describe("content repository with preview off (what production publishes)", () => {
  it("returns no sample records and no sample detail pages", async () => {
    preview(false);
    for (const list of await Promise.all([
      getProducts(),
      getPartners(),
      getCultureEvents(),
      getLeaders(),
      getArticles(),
      getContactChannels(),
    ]))
      expect(list).toHaveLength(0);
    expect(await getProduct("sample-product-a")).toBeNull();
    expect(await getCultureEvent("sample-moment-01")).toBeNull();
    expect(await getLeader("leader-placeholder-01")).toBeNull();
    expect(await getArticle("sample-article-01")).toBeNull();
    expect(await getLegal("privacy")).toBeNull();
  });

  it("keeps only verified brand facts on the about page", async () => {
    preview(false);
    const about = await getAbout();
    expect(about.story).toHaveLength(0);
    expect(about.achievements).toHaveLength(0);
    expect(about.philosophy).toEqual([{ title: BRAND.tagline, text: "The official Qtonz tagline." }]);
    expect(about.facts.map((f) => f.value)).toEqual([BRAND.legalName, BRAND.tagline]);
  });
});

describe("content repository with preview on", () => {
  it("flags every sample record", async () => {
    preview(true);
    const lists = await Promise.all([getProducts(), getPartners(), getCultureEvents(), getLeaders(), getArticles()]);
    for (const list of lists) {
      expect(list.length).toBeGreaterThan(0);
      expect(list.every((r) => r.isPlaceholder === true)).toBe(true);
      expect(new Set(list.map((r) => r.slug)).size).toBe(list.length);
    }
    expect((await getLegal("terms"))?.isPlaceholder).toBe(true);
  });

  it("shows only board and senior leadership groups", async () => {
    preview(true);
    expect((await getLeaders()).every((l) => l.group === "board" || l.group === "senior")).toBe(true);
  });

  it("filters, searches and paginates articles", async () => {
    preview(true);
    const all = await queryArticles({});
    expect(all.total).toBe(14);
    expect(all.pages).toBe(Math.ceil(14 / ARTICLES_PER_PAGE));
    expect(all.items).toHaveLength(ARTICLES_PER_PAGE);
    expect((await queryArticles({ page: 3 })).items).toHaveLength(2);
    expect((await queryArticles({ page: 99 })).page).toBe(3);
    expect((await queryArticles({ page: -4 })).page).toBe(1);
    const cat = await queryArticles({ category: "Engineering" });
    expect(cat.total).toBeGreaterThan(0);
    expect(cat.items.every((a) => a.category === "Engineering")).toBe(true);
    expect((await queryArticles({ q: "TITLE 07" })).items.map((a) => a.slug)).toEqual(["sample-article-07"]);
    expect((await queryArticles({ q: "no such thing" })).total).toBe(0);
  });
});

describe("infrastructure", () => {
  it("covers the six areas and never includes sample media", async () => {
    for (const on of [true, false]) {
      preview(on);
      const areas = await getInfrastructure();
      expect(areas.map((a) => a.slug)).toEqual([
        "server-network",
        "development",
        "workstations",
        "office",
        "technical-operations",
        "collaboration",
      ]);
      for (const a of areas) {
        expect(a.media.every((m) => m.type === "image")).toBe(true);
        expect(Boolean(a.pending)).toBe(a.media.length === 0);
      }
    }
  });
});

describe("office photographs", () => {
  it("every referenced file exists and has alt text", () => {
    for (const m of Object.values(OFFICE)) {
      expect(m.alt.length).toBeGreaterThan(5);
      expect(m.type === "image" && fs.existsSync(path.join("public", m.src))).toBe(true);
    }
  });
  it("leaves out the photo that shows visitors’ names", () => {
    expect(Object.values(OFFICE).some((m) => m.type === "image" && m.src.includes("interior-24"))).toBe(false);
    expect(fs.existsSync("public/images/office/interior-24.jpg")).toBe(false);
  });
});

describe("inquiry validation", () => {
  const valid = {
    name: "Test Person",
    email: "person@example.com",
    topic: "General",
    message: "A message that is long enough to pass.",
    consent: true,
  };
  it("accepts a complete inquiry", () => {
    expect(inquirySchema.safeParse(valid).success).toBe(true);
  });
  it("rejects bad input field by field", () => {
    const bad = (patch: object) => {
      const r = inquirySchema.safeParse({ ...valid, ...patch });
      return r.success ? [] : r.error.issues.map((i) => i.path[0]);
    };
    expect(bad({ name: " " })).toEqual(["name"]);
    expect(bad({ email: "nope" })).toEqual(["email"]);
    expect(bad({ topic: "Other" })).toEqual(["topic"]);
    expect(bad({ message: "short" })).toEqual(["message"]);
    expect(bad({ consent: false })).toEqual(["consent"]);
  });
});
