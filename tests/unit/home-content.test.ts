import { afterEach, describe, expect, it, vi } from "vitest";
import { isRouteBuilt, isUnderRoute } from "@/config/routes";
import { PRIMARY_NAV } from "@/config/navigation";
import { getHomeContent } from "@/lib/content/home";
import { placeholderPreviewEnabled } from "@/lib/env";

const preview = (on: boolean) => vi.stubEnv("SHOW_PLACEHOLDER_CONTENT", on ? "true" : "false");
afterEach(() => vi.unstubAllEnvs());

describe("placeholder preview flag", () => {
  it("is off by default in production and on in development", () => {
    expect(placeholderPreviewEnabled({ NODE_ENV: "production" })).toBe(false);
    expect(placeholderPreviewEnabled({ NODE_ENV: "development" })).toBe(true);
  });
  it("can be set explicitly", () => {
    expect(placeholderPreviewEnabled({ NODE_ENV: "production", SHOW_PLACEHOLDER_CONTENT: "true" })).toBe(true);
    expect(placeholderPreviewEnabled({ NODE_ENV: "development", SHOW_PLACEHOLDER_CONTENT: "false" })).toBe(false);
  });
});

describe("home content", () => {
  it("publishes no sample records when preview is off", async () => {
    preview(false);
    const c = await getHomeContent();
    expect(c.preview).toBe(false);
    expect(c.articles).toHaveLength(0);
  });

  it("flags every preview record as a placeholder", async () => {
    preview(true);
    const c = await getHomeContent();
    expect(c.articles.length).toBeGreaterThan(0);
    expect(c.articles.every((r) => r.isPlaceholder === true)).toBe(true);
  });

  it("lists the three official social channels in both modes", async () => {
    for (const on of [true, false]) {
      preview(on);
      const c = await getHomeContent();
      expect(c.socials.map((s) => s.label)).toEqual(["Instagram", "LinkedIn", "Facebook"]);
      expect(c.socials.every((s) => !s.isPlaceholder && s.href?.startsWith("https://www."))).toBe(true);
    }
  });

  it("shows the two product areas, Google, the timeline and the branches in both modes", async () => {
    for (const on of [true, false]) {
      preview(on);
      const c = await getHomeContent();
      expect(c.productSections.map((s) => [s.name, s.count])).toEqual([
        ["Mobile Applications", 53],
        ["Games", 7],
      ]);
      expect(c.productSections.every((s) => s.items.length <= 24 && s.items.every((i) => i.icon))).toBe(true);
      expect(c.productsIntro).toContain("two major areas: mobile applications and games");
      expect(c.partners.map((p) => p.name)).toEqual(["Google"]);
      expect(c.milestones).toHaveLength(10);
      expect(c.locations.map((l) => l.name)).toEqual(["Rajkot, India", "Hanoi, Vietnam"]);
    }
  });

  it("uses the supplied culture photographs and leadership portraits in both modes", async () => {
    for (const on of [true, false]) {
      preview(on);
      const c = await getHomeContent();
      expect(c.culture.photos).toHaveLength(6);
      expect(c.culture.total).toBe(48);
      expect(c.culture.photos.every((m) => m.type === "image" && !m.caption)).toBe(true);
      expect(c.leaders.map((l) => l.name)).toEqual([
        "Piyush Kasundra",
        "Jignesh Boricha",
        "Rajesh Sanandiya",
        "Chirag Akabari",
      ]);
      expect(c.leaders.every((l) => !l.isPlaceholder && l.portrait.type === "image")).toBe(true);
    }
  });

  it("uses the supplied office photographs for infrastructure in both modes", async () => {
    for (const on of [true, false]) {
      preview(on);
      const { infrastructure } = await getHomeContent();
      expect(infrastructure).toHaveLength(3);
      expect(infrastructure.every((m) => m.type === "image" && m.src.startsWith("/images/office/"))).toBe(true);
    }
  });
});

describe("route registry", () => {
  it("knows which routes exist", () => {
    for (const href of ["/", "#products", "/products", "/products/sample-product-a", "/contact?x=1"])
      expect(isRouteBuilt(href)).toBe(true);
    expect(isRouteBuilt("/legal/privacy")).toBe(true);
    expect(isRouteBuilt("/careers")).toBe(false);
    expect(isRouteBuilt("/design-system")).toBe(false);
    expect(isRouteBuilt("/legal")).toBe(false);
    expect(isRouteBuilt("/productsx")).toBe(false);
  });
  it("marks every primary navigation item as available", () => {
    expect(PRIMARY_NAV).toHaveLength(9);
    expect(PRIMARY_NAV.every((n) => n.available)).toBe(true);
  });
  it("matches a section and the pages beneath it", () => {
    expect(isUnderRoute("/products/x", "/products")).toBe(true);
    expect(isUnderRoute("/productsx", "/products")).toBe(false);
    expect(isUnderRoute("/products", "/")).toBe(false);
    expect(isUnderRoute("/", "/")).toBe(true);
  });
});
