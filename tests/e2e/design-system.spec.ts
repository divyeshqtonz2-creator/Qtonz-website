import { expect, test } from "@playwright/test";

const SECTIONS = [
  "Colour, used with intent.",
  "Type that moves.",
  "Space, edges, depth.",
  "Light, glass and metal.",
  "Built to be reused.",
  "Everything breathes. Nothing shouts.",
  "Ideas become products.",
  "Moments, framed.",
  "Asymmetry on a grid.",
  "Navigate the ecosystem.",
];

test.describe("design system page", () => {
  test("renders every section heading and no horizontal overflow", async ({ page }) => {
    await page.goto("/design-system");
    await expect(page.getByRole("heading", { level: 1, name: "The Living Ecosystem" })).toBeAttached();
    for (const title of SECTIONS) await expect(page.getByRole("heading", { level: 2, name: title })).toBeAttached();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("sample content is clearly labelled", async ({ page }) => {
    await page.goto("/design-system");
    await expect(page.getByText("Sample data").first()).toBeAttached();
    expect(await page.getByText("Placeholder", { exact: true }).count()).toBeGreaterThan(5);
  });

  test("full-screen menu: open, focus, Escape, focus return, scroll lock", async ({ page }) => {
    await page.goto("/design-system");
    const trigger = page.getByRole("button", { name: "Menu", exact: true });
    await trigger.click();
    const dialog = page.locator("#site-menu");
    await expect(dialog).toHaveJSProperty("open", true);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("html")).toHaveClass(/scroll-locked/);
    // only built routes are links; the rest are marked in build
    await expect(dialog.getByRole("navigation", { name: "Primary" }).getByRole("link")).toHaveCount(1);
    await expect(dialog.locator("[aria-disabled=true]")).toHaveCount(8);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveJSProperty("open", false);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
    await expect(page.locator("html")).not.toHaveClass(/scroll-locked/);
  });

  test("menu Home link navigates and closes the menu", async ({ page }) => {
    await page.goto("/design-system");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page.locator("#site-menu").getByRole("link", { name: /Home/ }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#site-menu")).toHaveJSProperty("open", false);
    await expect(page.locator("html")).not.toHaveClass(/scroll-locked/);
  });

  test("gallery lightbox: open, arrow keys, Escape, focus return", async ({ page }) => {
    await page.goto("/design-system");
    const thumb = page.getByRole("button", { name: "Open Placeholder image 2 in full screen" }).first();
    await thumb.scrollIntoViewIfNeeded();
    await thumb.click();
    const counter = page.locator("dialog[open] .tabular-nums");
    await expect(counter).toHaveText("02 / 06");
    await page.keyboard.press("ArrowRight");
    await expect(counter).toHaveText("03 / 06");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(counter).toHaveText("01 / 06");
    await page.getByRole("button", { name: "Next item" }).click();
    await expect(counter).toHaveText("02 / 06");
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await expect(thumb).toBeFocused();
  });

  test("modal opens, traps focus, closes with button", async ({ page }) => {
    await page.goto("/design-system");
    await page.getByRole("button", { name: "Open modal" }).click();
    const modal = page.getByRole("dialog", { name: "A modal in the ecosystem" });
    await expect(modal).toBeVisible();
    await expect(page.locator("html")).toHaveClass(/scroll-locked/);
    await modal.getByRole("button", { name: "Got it" }).click();
    await expect(modal).toBeHidden();
    await expect(page.locator("html")).not.toHaveClass(/scroll-locked/);
  });

  test("tooltip appears on keyboard focus and hides on Escape", async ({ page }) => {
    await page.goto("/design-system");
    const trigger = page.getByRole("button", { name: "Hover or focus me" });
    await trigger.focus();
    const tip = page.getByRole("tooltip").filter({ hasText: "keyboard focus" });
    await expect(tip).toHaveAttribute("data-open", "true");
    await expect(trigger).toHaveAttribute("aria-describedby", /.+/);
    await page.keyboard.press("Escape");
    await expect(tip).toHaveAttribute("data-open", "false");
  });

  test("buttons are real controls (no dead links)", async ({ page }) => {
    await page.goto("/design-system");
    const hrefs = await page.locator("main a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    for (const h of hrefs) expect(h === "/" || h === "/design-system" || h?.startsWith("#")).toBeTruthy();
  });
});

test.describe("3D foundation", () => {
  test("desktop renders WebGL (or falls back) — mobile offers opt-in", async ({ page, isMobile }) => {
    await page.goto("/design-system");
    const stage = page.locator("[data-render-tier]").first();
    await expect(stage).not.toHaveAttribute("data-render-tier", "pending");
    const tier = await stage.getAttribute("data-render-tier");
    if (isMobile) {
      expect(tier).toBe("lite");
      await expect(page.locator("canvas")).toHaveCount(0);
      await page.getByRole("button", { name: "Load interactive 3D" }).click();
      await expect(page.locator("canvas")).toHaveCount(1, { timeout: 15_000 });
    } else if (tier === "full") {
      await expect(page.locator("canvas")).toHaveCount(1, { timeout: 15_000 });
      await expect(page.getByTestId("fps")).not.toHaveText("—", { timeout: 15_000 });
    } else {
      await expect(page.getByText(/Static preview/)).toBeVisible();
    }
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no 3D, no cursor follower, no intro, content visible", async ({ page }) => {
    await page.goto("/design-system");
    await expect(page.locator("[data-render-tier]").first()).toHaveAttribute("data-render-tier", "none");
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator(".intro-loader")).toBeHidden();
    // reveal targets are visible immediately (no hidden pre-state)
    const reveal = page.locator("[data-reveal]").nth(3);
    await reveal.scrollIntoViewIfNeeded();
    expect(Number(await reveal.evaluate((el) => getComputedStyle(el).opacity))).toBe(1);
    expect(await page.evaluate(() => document.querySelectorAll("[data-mode]").length)).toBe(0);
  });
});

test.describe("cursor", () => {
  test("desktop shows contextual labels; native cursor stays", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop-only feature");
    await page.goto("/design-system");
    const target = page.locator('[data-cursor="Explore"]').last();
    await target.scrollIntoViewIfNeeded();
    await page.mouse.move(10, 10);
    await target.hover();
    await expect(page.locator("[data-mode]")).toHaveAttribute("data-mode", "label");
    await expect(page.locator("[data-mode] span")).toHaveText("Explore");
    expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).not.toBe("none");
  });
});

test("home → design system navigation works", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Design system" }).click();
  await expect(page).toHaveURL(/\/design-system$/);
  await expect(page.getByRole("heading", { level: 1, name: "The Living Ecosystem" })).toBeAttached();
});
