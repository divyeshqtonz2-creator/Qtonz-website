import { describe, expect, it } from "vitest";
import { isRouteBuilt } from "@/config/routes";
import { getHomeContent } from "@/lib/content/home";
import { placeholderPreviewEnabled } from "@/lib/env";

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
  it("publishes nothing when preview is off", async () => {
    const c = await getHomeContent(false);
    expect(c.preview).toBe(false);
    for (const list of [c.products, c.partners, c.infrastructure, c.leaders, c.articles, c.milestones, c.locations])
      expect(list).toHaveLength(0);
    expect(c.culture.events).toHaveLength(0);
    expect(c.socials).toHaveLength(0);
  });

  it("flags every preview record as a placeholder", async () => {
    const c = await getHomeContent(true);
    const flagged = [...c.products, ...c.partners, ...c.leaders, ...c.articles, ...c.milestones, ...c.locations];
    expect(flagged.length).toBeGreaterThan(0);
    expect(flagged.every((r) => r.isPlaceholder === true)).toBe(true);
    expect(c.socials.every((s) => s.isPlaceholder && !s.href)).toBe(true);
    const media = [
      ...c.infrastructure,
      ...c.culture.events.map((e) => e.media),
      ...c.leaders.map((l) => l.portrait),
      ...c.products.map((p) => p.media),
    ];
    expect(media.every((m) => m.type === "placeholder")).toBe(true);
  });
});

describe("route registry", () => {
  it("knows which routes exist", () => {
    expect(isRouteBuilt("/")).toBe(true);
    expect(isRouteBuilt("/design-system")).toBe(true);
    expect(isRouteBuilt("#products")).toBe(true);
    expect(isRouteBuilt("/products")).toBe(false);
    expect(isRouteBuilt("/products/sample-product-a")).toBe(false);
    expect(isRouteBuilt("/contact?x=1")).toBe(false);
  });
});
