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
    await page.getByRole("button", { name: "Explore our work" }).click();
    await expect(page.locator("#intro")).toBeInViewport({ ratio: 0.2 });
  });

  test("hero: product runway instead of the logo, no 3D canvas", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#top");
    const runway = hero.locator("[data-hero-runway]");
    await expect(runway).toHaveAttribute("aria-hidden", "true");
    await expect.poll(() => runway.locator("img").count()).toBeGreaterThan(20);
    await expect(hero.locator("canvas")).toHaveCount(0);
    await expect(hero.locator("[data-render-tier]")).toHaveCount(0);
    await expect(hero.getByRole("button", { name: "Our products" })).toBeVisible();
  });

  test("ecosystem index links jump to their sections", async ({ page, isMobile }) => {
    test.skip(isMobile, "index is shown on large screens; phones use the menu and buttons");
    await page.goto("/");
    await page.getByRole("navigation", { name: "Explore our work" }).getByRole("link", { name: "Insights" }).click();
    await expect(page).toHaveURL(/#insights$/);
    await expect(page.locator("#insights")).toBeInViewport();
  });

  test("real content is shown as real; only pending content is labelled", async ({ page }) => {
    await page.goto("/");
    for (const id of ["#products", "#partners", "#leadership", "#journey", "#presence"]) {
      expect(
        await page
          .locator(id)
          .getByText(/Placeholder|Sample data|Pending/)
          .count(),
        id,
      ).toBe(0);
    }
    const products = page.locator("#products");
    await expect(products.getByText(/two major areas: mobile applications and games/)).toBeAttached();
    await expect(products.locator("[data-product-area]")).toHaveCount(2);
    await expect(products.getByText(/Area 0\d/)).toHaveCount(0);
    await expect(page.locator("#leadership").getByText("Piyush Kasundra").first()).toBeAttached();
    await expect(page.locator("#presence").getByText("Rajkot, India").first()).toBeAttached();
    await expect(page.locator("#presence").getByText("Qtonz Technology Global").first()).toBeAttached();
    await expect(page.locator("#presence [data-globe-marker]")).toHaveCount(2);
    await expect(page.locator("#numbers")).toHaveCount(0);
    // the header shows the full logo (mark and wordmark)
    await expect(page.getByRole("link", { name: "Qtonz home" }).locator("span")).toHaveAttribute(
      "style",
      /qtonz-logo\.svg/,
    );
  });

  test("section links open their pages and no link is dead", async ({ page }) => {
    test.slow(); // requests every link, then navigates away from the 3D homepage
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

  test("scroll scenes: statement and the infrastructure scene", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#intro-title")).toContainText("two major areas: mobile applications and games");
    await expect(page.locator("#intro").getByRole("list", { name: "What we do" }).getByRole("listitem")).toHaveCount(3);
    const infra = page.locator("#infrastructure");
    await expect(infra.getByRole("heading", { name: "The spaces behind the work." })).toBeAttached();
    await expect(infra.getByRole("img")).toHaveAttribute("alt", /.+/);
    await expect(infra.getByRole("link", { name: "Explore infrastructure" })).toHaveAttribute(
      "href",
      "/infrastructure",
    );
  });

  test("a product icon opens the product page", async ({ page }) => {
    test.slow(); // the icon sits inside scroll-driven motion, so the click waits for it to settle
    await page.goto("/");
    const products = page.locator("#products");
    // the games are the second screen of the phone: the tab brings them up
    const tab = products.getByRole("tab", { name: "Games" });
    await tab.scrollIntoViewIfNeeded();
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    const icon = products.getByRole("link", { name: "Bible Tile Match" });
    await icon.click();
    await expect(page).toHaveURL(/\/products\/bible-tile-match$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Bible Tile Match/i);
  });

  test("opening animation plays on every load and never blocks the page", async ({ page }) => {
    await page.goto("/");
    const loader = page.locator(".intro-loader");
    await expect(loader).toHaveCSS("pointer-events", "none");
    await expect(loader).toBeHidden({ timeout: 6000 });
    // a reload gets a fresh cover running the same animation again (checked by its
    // animation rather than by catching it on screen, which depends on machine speed)
    await page.reload({ waitUntil: "commit" });
    await expect(loader).toHaveCSS("animation-name", "intro-iris");
    await expect(loader).toHaveCSS("pointer-events", "none");
    await expect(loader).toBeHidden({ timeout: 6000 });
  });

  test("partner: a single thank-you to Google, not a list", async ({ page }) => {
    await page.goto("/");
    const partners = page.locator("#partners");
    await expect(partners.getByRole("heading", { level: 2 })).toHaveText(/Thanks, Google, for everything\./i);
    await expect(partners.locator("[data-partner-name]")).toHaveText("Google");
    await expect(partners.getByText("Google is the official partner of Qtonz.")).toBeAttached();
    await expect(partners.getByRole("list")).toHaveCount(0);
    await expect(partners.getByRole("link", { name: "Our partner" })).toHaveAttribute("href", "/partners");
  });

  test("leadership roster: four leaders, each opens a profile", async ({ page, isMobile }) => {
    await page.goto("/");
    const rows = page.locator("#leadership [data-leader-row]");
    await expect(rows).toHaveCount(4);
    await expect(rows.nth(3).getByRole("link")).toHaveAttribute("href", "/leadership/chirag-akabari");
    // scrolling a name to the focus line puts that person in focus (lower on phones,
    // where the portrait stays pinned above the names)
    const line = isMobile ? 0.78 : 0.55;
    await rows.nth(2).evaluate((el, at) => {
      const r = el.getBoundingClientRect();
      window.scrollBy(0, r.top + r.height / 2 - window.innerHeight * at);
    }, line);
    await expect(rows.nth(2)).toHaveAttribute("data-active", "true");
    await expect(page.locator("#leadership [data-leader-portrait]")).toBeVisible();
  });

  test("scroll scenes run on phones and tablets too", async ({ page }) => {
    await page.goto("/");
    // products phone, infrastructure photo, journey track and globe are all pinned scenes
    await expect(page.locator(".pin-spacer")).toHaveCount(4);
    await expect(page.locator("#products .pin-spacer")).toBeAttached();
  });

  test("culture: photographs open the lightbox; no filters, names or dates", async ({ page }) => {
    await page.goto("/");
    const culture = page.locator("#culture");
    const tiles = culture.getByRole("button", { name: /^Open Life at Qtonz, photograph \d+ of 48 in full screen/ });
    await expect(tiles).toHaveCount(6);
    await expect(culture.getByRole("group", { name: /Filter by/ })).toHaveCount(0);
    await tiles.first().scrollIntoViewIfNeeded();
    await tiles.first().click();
    await expect(page.locator("dialog[open]")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("journey: the ten supplied milestones, 2012 to 2021", async ({ page }) => {
    await page.goto("/");
    const journey = page.locator("#journey");
    await expect(journey.getByRole("listitem")).toHaveCount(10);
    await expect(journey.getByRole("heading", { name: "Dare to Dream" })).toBeAttached();
    const last = journey.getByRole("heading", { name: "Incredible Expansion" });
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeAttached();
  });

  test("footer: navigation, legal and back to top", async ({ page }) => {
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.getByText("Qtonz Infosoft Pvt. Ltd.").first()).toBeVisible();
    // official social channels and contact details
    for (const [name, href] of [
      ["Instagram", "https://www.instagram.com/qtonzinfosoft/"],
      ["LinkedIn", "https://www.linkedin.com/company/qtonz-infosoft-pvt-ltd/"],
      ["Facebook", "https://www.facebook.com/Qtonz/"],
    ] as const) {
      const link = footer.getByRole("link", { name: new RegExp(name) });
      await expect(link).toHaveAttribute("href", href);
      await expect(link).toHaveAttribute("target", "_blank");
    }
    await expect(footer.getByRole("link", { name: "hr@qtonz.com" })).toHaveAttribute("href", "mailto:hr@qtonz.com");
    await expect(footer.getByRole("link", { name: "099982 83332" })).toHaveAttribute("href", "tel:+919998283332");
    await expect(footer.getByText(/Diva Heights, Kalavad Road/)).toBeVisible();
    await expect(footer.getByText("Pending")).toHaveCount(0);
    // round social buttons and the Google reviews badge
    await expect(footer.getByRole("list", { name: "Social media" }).getByRole("link")).toHaveCount(3);
    const reviews = footer.getByRole("link", { name: /Reviewed on Google: 4\.9 out of 5 stars from 1,271 reviews/ });
    await expect(reviews).toHaveAttribute("href", /google\.com\/maps/);
    await expect(reviews).toHaveAttribute("target", "_blank");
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

  test("hero runway stands still, content visible, nothing pinned", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#top canvas")).toHaveCount(0);
    const row = page.locator("#top [data-hero-runway] .animate-marquee").first();
    const before = await row.evaluate((el) => el.getBoundingClientRect().x);
    await page.waitForTimeout(600);
    expect(await row.evaluate((el) => el.getBoundingClientRect().x)).toBeCloseTo(before, 0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const statement = page.locator("#intro-title");
    await statement.scrollIntoViewIfNeeded();
    expect(Number(await statement.evaluate((el) => getComputedStyle(el).opacity))).toBe(1);
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
