import { expect, test } from "@playwright/test";

test.describe("site menu", () => {
  test("full-screen menu: open, focus, Escape, focus return, scroll lock", async ({ page }) => {
    await page.goto("/about");
    const trigger = page.getByRole("button", { name: "Menu", exact: true });
    await trigger.click();
    const dialog = page.locator("#site-menu");
    await expect(dialog).toHaveJSProperty("open", true);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("html")).toHaveClass(/scroll-locked/);
    // every primary page is built, so every item is a link
    await expect(dialog.getByRole("navigation", { name: "Primary" }).getByRole("link")).toHaveCount(9);
    await expect(dialog.locator("[aria-disabled=true]")).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveJSProperty("open", false);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toBeFocused();
    await expect(page.locator("html")).not.toHaveClass(/scroll-locked/);
  });

  test("menu Home link navigates and closes the menu", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page
      .locator("#site-menu")
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: /Home/ })
      .click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#site-menu")).toHaveJSProperty("open", false);
    await expect(page.locator("html")).not.toHaveClass(/scroll-locked/);
  });

  test("the design-system page is gone", async ({ page }) => {
    const res = await page.goto("/design-system");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("contentinfo").getByRole("link", { name: "Design system" })).toHaveCount(0);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no cursor follower, no intro, content visible", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator(".intro-loader")).toBeHidden();
    // reveal targets are visible immediately (no hidden pre-state)
    const reveal = page.locator("[data-reveal]").nth(2);
    await reveal.scrollIntoViewIfNeeded();
    expect(Number(await reveal.evaluate((el) => getComputedStyle(el).opacity))).toBe(1);
    expect(await page.evaluate(() => document.querySelectorAll("[data-mode]").length)).toBe(0);
  });
});

test.describe("cursor", () => {
  test("desktop shows contextual labels; native cursor stays", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop-only feature");
    await page.goto("/products");
    const target = page.locator('main [data-cursor="View product"]').first();
    await target.scrollIntoViewIfNeeded();
    await page.mouse.move(10, 10);
    await target.hover();
    await expect(page.locator("[data-mode]")).toHaveAttribute("data-mode", "label");
    await expect(page.locator("[data-mode] span")).toHaveText("View product");
    expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).not.toBe("none");
  });
});
