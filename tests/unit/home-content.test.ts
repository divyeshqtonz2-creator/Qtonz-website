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
    for (const list of [c.products, c.partners, c.leaders, c.articles, c.milestones, c.locations])
      expect(list).toHaveLength(0);
    expect(c.culture.events).toHaveLength(0);
    expect(c.socials).toHaveLength(0);
  });

  it("flags every preview record as a placeholder", async () => {
    preview(true);
    const c = await getHomeContent();
    const flagged = [...c.products, ...c.partners, ...c.leaders, ...c.articles, ...c.milestones, ...c.locations];
    expect(flagged.length).toBeGreaterThan(0);
    expect(flagged.every((r) => r.isPlaceholder === true)).toBe(true);
    expect(c.socials.every((s) => s.isPlaceholder && !s.href)).toBe(true);
    const media = [
      ...c.culture.events.map((e) => e.media),
      ...c.leaders.map((l) => l.portrait),
      ...c.products.map((p) => p.media),
    ];
    expect(media.every((m) => m.type === "placeholder")).toBe(true);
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
    for (const href of ["/", "/design-system", "#products", "/products", "/products/sample-product-a", "/contact?x=1"])
      expect(isRouteBuilt(href)).toBe(true);
    expect(isRouteBuilt("/legal/privacy")).toBe(true);
    expect(isRouteBuilt("/careers")).toBe(false);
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
