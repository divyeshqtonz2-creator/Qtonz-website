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
  getCulturePhotos,
  getInfrastructure,
  getLeader,
  getLocations,
  getMilestones,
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
    expect(await getArticles()).toHaveLength(0);
    // contact details are real, so they are published
    const channels = await getContactChannels();
    expect(channels.map((c) => c.label)).toEqual(["Email", "Phone", "Address"]);
    expect(channels.every((c) => !c.isPlaceholder)).toBe(true);
    expect(channels[0]).toMatchObject({ value: "hr@qtonz.com", href: "mailto:hr@qtonz.com" });
    expect(await getProduct("sample-product-a")).toBeNull();
    expect(await getCultureEvent("sample-moment-01")).toBeNull();
    expect(await getLeader("leader-placeholder-01")).toBeNull();
    expect(await getArticle("sample-article-01")).toBeNull();
    expect(await getLegal("privacy")).toBeNull();
  });

  it("keeps only supplied facts on the about page", async () => {
    preview(false);
    const about = await getAbout();
    expect(about.storyIsPlaceholder).toBe(false);
    expect(about.story.join(" ")).toMatch(/2012.*Piyush Kasundra.*mobile applications and games.*Rajkot.*Vietnam/);
    expect(about.achievements).toHaveLength(0);
    expect(about.philosophy).toEqual([{ title: BRAND.tagline, text: "The official Qtonz tagline." }]);
    expect(about.facts.map((f) => f.value)).toEqual([BRAND.legalName, BRAND.tagline]);
  });
});

describe("supplied products, partner, timeline and branches (both modes)", () => {
  it("lists 60 real products in two sections, each with an icon and a store link", async () => {
    for (const on of [true, false]) {
      preview(on);
      const products = await getProducts();
      expect(products).toHaveLength(60);
      expect(new Set(products.map((p) => p.slug)).size).toBe(60);
      expect(products.filter((p) => p.category === "Mobile Applications")).toHaveLength(53);
      expect(products.filter((p) => p.category === "Games")).toHaveLength(7);
      for (const p of products) {
        expect(p.isPlaceholder).toBeUndefined();
        expect(p.name.length).toBeGreaterThan(0);
        expect(p.officialUrl).toMatch(/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+$/);
        expect(p.logo?.type === "image" && fs.existsSync(path.join("public", p.logo.src))).toBe(true);
      }
    }
  });

  it("has Google as the only partner, ten milestones and two branches", async () => {
    for (const on of [true, false]) {
      preview(on);
      expect((await getPartners()).map((p) => p.name)).toEqual(["Google"]);
      const milestones = await getMilestones();
      expect(milestones.map((m) => m.period)).toEqual([
        "2012",
        "2013",
        "2014",
        "2015",
        "2016",
        "2017",
        "2018",
        "2019",
        "2020",
        "2021",
      ]);
      expect(milestones.every((m) => !m.isPlaceholder && m.title && m.text)).toBe(true);
      const locations = await getLocations();
      expect(locations.map(({ name, detail, company }) => ({ name, detail, company }))).toEqual([
        {
          name: "Rajkot, India",
          detail: "Headquarters · Qtonz Infosoft Pvt. Ltd.",
          company: "Qtonz Infosoft Pvt. Ltd.",
        },
        { name: "Hanoi, Vietnam", detail: "Qtonz Technology Global", company: "Qtonz Technology Global" },
      ]);
      // every office has a point on the globe
      expect(locations.every((l) => l.coordinates && Math.abs(l.coordinates.lat) <= 90)).toBe(true);
    }
  });
});

describe("content repository with preview on", () => {
  it("flags every sample record", async () => {
    preview(true);
    const lists = await Promise.all([getArticles()]);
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

describe("supplied culture events and leadership", () => {
  it("culture is one gallery of real photographs with no names, dates or events", async () => {
    for (const on of [true, false]) {
      preview(on);
      const photos = await getCulturePhotos();
      expect(photos).toHaveLength(48);
      expect(new Set(photos.map((p) => (p.type === "image" ? p.src : ""))).size).toBe(48);
      for (const m of photos) {
        expect(m.type === "image" && fs.existsSync(path.join("public", m.src))).toBe(true);
        expect(m.caption).toBeUndefined();
        expect(m.alt).toMatch(/^Life at Qtonz, photograph \d+ of 48$/);
      }
      expect(await getCultureEvents()).toEqual([]);
      expect(await getCultureEvent("christmas-2022")).toBeNull();
    }
  });

  it("leaders carry only the supplied name, title and portrait", async () => {
    preview(false);
    const leaders = await getLeaders();
    expect(leaders.map((l) => [l.name, l.role])).toEqual([
      ["Piyush Kasundra", "Founder & CEO"],
      ["Jignesh Boricha", "COO"],
      ["Rajesh Sanandiya", "CTO"],
      ["Chirag Akabari", "Chief Product Officer"],
    ]);
    for (const l of leaders) {
      expect(l.bio).toHaveLength(0);
      expect(l.focus).toHaveLength(0);
      expect(l.portrait.type === "image" && fs.existsSync(path.join("public", l.portrait.src))).toBe(true);
    }
    expect((await getLeader("piyush-kasundra"))?.role).toBe("Founder & CEO");
  });
});

describe("infrastructure", () => {
  it("lists the three photographed areas and never includes sample media", async () => {
    for (const on of [true, false]) {
      preview(on);
      const areas = await getInfrastructure();
      expect(areas.map((a) => a.slug)).toEqual(["workstations", "office", "collaboration"]);
      expect(areas.every((a) => !a.pending && a.media.length > 0)).toBe(true);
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
