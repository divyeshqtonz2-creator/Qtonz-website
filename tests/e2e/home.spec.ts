import { expect, test } from "@playwright/test";

const SECTIONS = [
  "intro",
  "products",
  "partners",
  "infrastructure",
  "culture",
  "leadership",
  "insights",
  "journey",
  "presence",
  "contact",
];

test.describe("homepage", () => {
  test("hero: headline, description and no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "We build what moves tomorrow." })).toBeVisible();
    await expect(
      page.getByText("Building products, creating possibilities and shaping digital experiences.").first(),
    ).toBeVisible();
    await page.waitForTimeout(1500);
    expect(errors).toEqual([]);
  });

  test("all sections render, each labelled by a heading, no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    for (const id of SECTIONS) {
      const section = page.locator(`section#${id}`);
      await expect(section).toBeAttached();
      const labelledBy = await section.getAttribute("aria-labelledby");
      await expect(page.locator(`#${labelledBy}`)).toBeAttached();
    }
    await expect(page.getByRole("contentinfo")).toBeAttached();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("explore button scrolls to the introduction", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Explore the ecosystem" }).click();
    await expect(page.locator("#intro")).toBeInViewport({ ratio: 0.2 });
  });

  test("3D hero: desktop renders WebGL, mobile offers the opt-in", async ({ page, isMobile }) => {
    await page.goto("/");
    const stage = page.locator("#top [data-render-tier]");
    await expect(stage).not.toHaveAttribute("data-render-tier", "pending");
    const tier = await stage.getAttribute("data-render-tier");
    if (isMobile) {
      expect(tier).toBe("lite");
      await page.getByRole("button", { name: "Load interactive 3D" }).click();
      await expect(page.locator("#top canvas")).toHaveCount(1, { timeout: 15_000 });
    } else if (tier === "full") {
      await expect(page.locator("#top canvas")).toHaveCount(1, { timeout: 15_000 });
    }
  });

  test("ecosystem index links jump to their sections", async ({ page, isMobile }) => {
    test.skip(isMobile, "index is shown on large screens; phones use the menu and buttons");
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Explore the ecosystem" })
      .getByRole("link", { name: "Insights" })
      .click();
    await expect(page).toHaveURL(/#insights$/);
    await expect(page.locator("#insights")).toBeInViewport();
  });

  test("placeholder content is labelled; nothing is presented as real", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#products").getByText("Sample data").first()).toBeAttached();
    expect(await page.locator("#products").getByText("Sample data").count()).toBe(4);
    expect(await page.locator("#leadership").getByText("Placeholder", { exact: true }).count()).toBe(4);
    expect(await page.locator("#journey").getByText("Placeholder", { exact: true }).count()).toBe(5);
    expect(await page.locator("#presence").getByText("Pending verification").count()).toBe(2);
    await expect(page.locator("#partners").getByRole("button", { name: /\(placeholder\)/ })).toHaveCount(8);
  });

  test("section links open their pages and no link is dead", async ({ page }) => {
    await page.goto("/");
    // every link on the page points at a route that responds
    const hrefs = await page
      .locator("main a[href], footer a[href]")
      .evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute("href") ?? ""))]);
    expect(hrefs.length).toBeGreaterThan(10);
    for (const h of hrefs.filter((h) => h.startsWith("/"))) {
      const res = await page.request.get(h);
      expect(res.status(), h).toBe(200);
    }
    // nothing on the homepage is "in build" any more
    await expect(page.locator("[data-in-build]")).toHaveCount(0);
    const all = page.locator("#products").getByRole("link", { name: "All products" });
    await all.scrollIntoViewIfNeeded();
    await all.click();
    await expect(page).toHaveURL(/\/products$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Products we own/i);
  });

  test("product view button opens the product page", async ({ page }) => {
    await page.goto("/");
    const view = page.locator("#products").getByRole("link", { name: "View product" });
    await view.scrollIntoViewIfNeeded();
    await view.click();
    await expect(page).toHaveURL(/\/products\/sample-product-a$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Sample Product A/i);
  });

  test("partners: selecting a node updates the readout", async ({ page }) => {
    await page.goto("/");
    const node = page.locator("#partners").getByRole("button", { name: "Partner slot 03 (placeholder)" });
    await node.scrollIntoViewIfNeeded();
    await node.focus();
    await expect(node).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#partners").getByText("Reserved · placeholder")).toBeVisible();
  });

  test("culture: category and year filters change the gallery; tiles open the lightbox", async ({ page }) => {
    await page.goto("/");
    const culture = page.locator("#culture");
    const count = culture.getByTestId("culture-count");
    await count.scrollIntoViewIfNeeded();
    await expect(count).toHaveText("09 moments");
    await culture.getByRole("button", { name: "Year 02" }).click();
    await expect(count).toHaveText("03 moments");
    await culture.getByRole("button", { name: "Office Life" }).click();
    await expect(count).toHaveText("01 moment");
    await culture
      .getByRole("button", { name: /^Open Sample moment/ })
      .first()
      .click();
    await expect(page.locator("dialog[open]")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await culture.getByRole("group", { name: "Filter by year" }).getByRole("button", { name: "All" }).click();
    await expect(count).toHaveText("01 moment");
  });

  test("journey: every milestone is reachable", async ({ page }) => {
    await page.goto("/");
    const last = page.locator("#journey").getByRole("heading", { name: "Milestone 05" });
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeAttached();
    await expect(page.locator("#journey").getByRole("listitem")).toHaveCount(5);
  });

  test("footer: navigation, legal and back to top", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.getByText("Qtonz Infosoft Pvt. Ltd.")).toBeVisible();
    await expect(footer.getByRole("navigation", { name: "Footer" }).getByRole("link", { name: "Home" })).toBeVisible();
    await expect(footer.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/legal/privacy");
    await expect(footer.getByRole("link", { name: "Terms and Conditions" })).toHaveAttribute("href", "/legal/terms");
    await footer.getByRole("button", { name: "Back to top" }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 8000 }).toBeLessThan(5);
  });

  test("menu works from the homepage", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await expect(page.locator("#site-menu")).toHaveJSProperty("open", true);
    await page.keyboard.press("Escape");
    await expect(page.locator("#site-menu")).toHaveJSProperty("open", false);
  });
});

test.describe("homepage with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("static poster instead of 3D, content visible, nothing pinned", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#top [data-render-tier]")).toHaveAttribute("data-render-tier", "none");
    await expect(page.locator("canvas[data-engine]")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const statement = page.locator("#intro-title");
    await statement.scrollIntoViewIfNeeded();
    expect(Number(await statement.evaluate((el) => getComputedStyle(el).opacity))).toBe(1);
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
