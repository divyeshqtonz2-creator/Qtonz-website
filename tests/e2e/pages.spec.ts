import { expect, test, type Page } from "@playwright/test";

/** Every public page: route, exact <h1>, and <title>. */
const PAGES: Array<[path: string, h1: RegExp, title: RegExp]> = [
  ["/products", /Products we own/i, /^Products · Qtonz/],
  ["/products/bible-tile-match", /Bible Tile Match/i, /^Bible Tile Match · Qtonz/],
  ["/partners", /The partner we build with/i, /^Partners · Qtonz/],
  ["/infrastructure", /The systems behind the work/i, /^Infrastructure · Qtonz/],
  ["/culture", /Life at Qtonz/i, /^Culture · Qtonz/],
  ["/leadership", /The people behind the vision/i, /^Leadership · Qtonz/],
  ["/leadership/piyush-kasundra", /Piyush Kasundra/i, /^Piyush Kasundra · Qtonz/],
  ["/insights", /Ideas worth exploring/i, /^Insights · Qtonz/],
  ["/insights/sample-article-05", /Sample article title 05/i, /^Sample article title 05 · Qtonz/],
  ["/about", /Trust is everything/i, /^About Qtonz · Qtonz/],
  ["/contact", /Let’s create what’s next/i, /^Contact · Qtonz/],
  ["/legal/privacy", /Privacy Policy/i, /^Privacy Policy · Qtonz/],
  ["/legal/terms", /Terms and Conditions/i, /^Terms and Conditions · Qtonz/],
];

const noOverflow = async (page: Page) =>
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
  ).toBeLessThanOrEqual(0);

test.describe("public pages", () => {
  for (const [path, h1, title] of PAGES) {
    test(`${path} renders with one h1, metadata, no console errors and no overflow`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
      await expect(page).toHaveTitle(title);
      expect(await page.locator('meta[name="description"]').getAttribute("content")).toBeTruthy();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        new RegExp(`${path.replace(/[/]/g, "\\/")}$`),
      );
      await expect(page.getByRole("contentinfo")).toBeAttached();
      await noOverflow(page);
      expect(errors).toEqual([]);
    });
  }

  test("sample detail pages are marked noindex and labelled", async ({ page }) => {
    for (const path of ["/insights/sample-article-01"]) {
      await page.goto(path);
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
      await expect(page.getByText(/shown for design review only/).first()).toBeVisible();
    }
  });

  test("unknown records and unknown pages return the custom 404", async ({ page }) => {
    for (const path of ["/products/nope", "/culture/nope", "/leadership/nope", "/insights/nope", "/nope"]) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(404);
      await expect(page.getByRole("heading", { level: 1, name: "This page isn’t here." })).toBeVisible();
    }
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("sitemap lists the public pages and no sample records; robots points to it", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const p of ["/products", "/partners", "/infrastructure", "/culture", "/leadership", "/insights", "/about"])
      expect(xml).toContain(`${p}</loc>`);
    expect(xml).not.toMatch(/sample-|placeholder|design-system|\/legal\//);
    // real, supplied records are listed
    expect(xml).not.toMatch(/\/culture\/./);
    expect(xml).toContain("/leadership/piyush-kasundra</loc>");
    expect(xml).toContain("/products/bible-tile-match</loc>");
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /admin");
    expect(robots).toMatch(/Sitemap: .*\/sitemap\.xml/);
  });
});

test.describe("navigation", () => {
  test("the menu links to all nine pages and marks the current section", async ({ page }) => {
    await page.goto("/products/bible-tile-match");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    const nav = page.locator("#site-menu").getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link")).toHaveCount(9);
    await expect(nav.locator("[aria-current]")).toHaveCount(1);
    await expect(nav.locator("[aria-current]")).toHaveAttribute("href", "/products");
    await nav.getByRole("link", { name: /Culture/ }).click();
    await expect(page).toHaveURL(/\/culture$/);
    await expect(page.locator("#site-menu")).toHaveJSProperty("open", false);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Life at Qtonz/i);
  });

  test("breadcrumbs and previous / next move between records", async ({ page }) => {
    await page.goto("/products/gps-tracker-phone-finder");
    const pager = page.getByRole("navigation", { name: "Product navigation" });
    await expect(pager.getByRole("link", { name: /Previous/ })).toHaveAttribute(
      "href",
      "/products/ultra-hd-camera-camera-plus",
    );
    await pager.getByRole("link", { name: /Next/ }).click();
    await expect(page).toHaveURL(/\/products\/prank-video-call-with-idol$/);
    await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Products" }).click();
    await expect(page).toHaveURL(/\/products$/);
  });
});

test.describe("products and partners", () => {
  test("two sections; the filter narrows the catalogue; a product opens its page", async ({ page }) => {
    await page.goto("/products");
    const count = page.getByTestId("product-count");
    await expect(count).toHaveText("60 products");
    await expect(page.getByText(/two major areas: mobile applications and games/)).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Mobile Applications" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Games" })).toBeAttached();
    await expect(page.locator("main").getByText(/Sample data|Placeholder/)).toHaveCount(0);
    const filter = page.getByRole("group", { name: "Filter by section" });
    await filter.getByRole("button", { name: "Games" }).click();
    await expect(count).toHaveText("07 products");
    await expect(page.getByRole("heading", { level: 2, name: "Mobile Applications" })).toHaveCount(0);
    await filter.getByRole("button", { name: "Mobile Applications" }).click();
    await expect(count).toHaveText("53 products");
    await filter.getByRole("button", { name: "All" }).click();
    await expect(count).toHaveText("60 products");
    await page.getByRole("link", { name: /Bible Tile Match/ }).click();
    await expect(page).toHaveURL(/\/products\/bible-tile-match$/);
  });

  test("product page shows the icon, area, platform, status and store link", async ({ page }) => {
    await page.goto("/products/bible-tile-match");
    await expect(page.getByText("Live", { exact: true }).first()).toBeVisible();
    await expect(page.getByRole("img", { name: "Bible Tile Match icon" })).toBeVisible();
    await expect(page.locator("[data-product-facts]")).toContainText("Games");
    await expect(page.locator("[data-product-facts]")).toContainText("Android");
    const store = page.getByRole("link", { name: /View on Google Play/ });
    await expect(store).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=com.qtonz.bible.tile.match",
    );
    await expect(store).toHaveAttribute("rel", /noopener/);
    await expect(page.locator("main").getByText(/Sample|Placeholder|pending/i)).toHaveCount(0);
  });

  test("partners: Google is the only official partner", async ({ page }) => {
    await page.goto("/partners");
    // one partner is shown as a thank-you, as on the homepage, not as a list
    await expect(page.getByRole("heading", { level: 2, name: /Thanks, Google, for everything/i })).toBeVisible();
    await expect(page.locator("[data-partner-name]")).toHaveText("Google");
    await expect(page.getByTestId("partner-count")).toHaveCount(0);
    await expect(page.locator("main").getByRole("link", { name: "Our partner" })).toHaveCount(0);
    await expect(page.locator("main").getByText(/Reserved|placeholder/i)).toHaveCount(0);
  });
});

test.describe("shared look", () => {
  test("inner pages carry the homepage glow, ghost word and closing block; infrastructure is left as it was", async ({
    page,
  }) => {
    for (const path of ["/products", "/partners", "/culture", "/leadership", "/insights", "/about"]) {
      await page.goto(path);
      await expect(page.locator("[data-hero-glow]"), path).toHaveCount(1);
      const closing = page.locator("[data-closing]");
      await expect(closing, path).toHaveCount(1);
      await expect(closing.getByRole("link"), path).toHaveAttribute("href", "/contact");
      await expect(closing, path).toHaveCSS("background-color", "rgb(0, 0, 0)");
    }
    await page.goto("/contact");
    await expect(page.locator("[data-hero-glow]")).toHaveCount(1);
    await page.goto("/infrastructure");
    await expect(page.locator("[data-hero-glow]")).toHaveCount(0);
    await expect(page.locator("[data-closing]")).toHaveCount(0);
  });

  test("leadership page uses the scrolling roster with a portrait per leader", async ({ page }) => {
    await page.goto("/leadership");
    await expect(page.locator("[data-leader-row]")).toHaveCount(4);
  });
});

test.describe("about", () => {
  test("the story, the 2012 to 2021 timeline and the two branches", async ({ page }) => {
    await page.goto("/about");
    const main = page.locator("main");
    await expect(main.getByText(/set it up as a one-person IT company/)).toBeAttached();
    await expect(main.getByRole("heading", { name: "Dare to Dream" })).toBeAttached();
    await expect(main.getByRole("heading", { name: "Incredible Expansion" })).toBeAttached();
    await expect(main.getByText("Rajkot, India", { exact: true }).first()).toBeAttached();
    await expect(main.getByText("Headquarters · Qtonz Infosoft Pvt. Ltd.")).toBeAttached();
    await expect(main.getByText("Hanoi, Vietnam", { exact: true }).first()).toBeAttached();
  });
});

test.describe("infrastructure", () => {
  test("explorer: three areas, keyboard navigation and photos", async ({ page }) => {
    await page.goto("/infrastructure");
    const tabs = page.getByRole("tablist", { name: "Infrastructure areas" }).getByRole("tab");
    await expect(tabs).toHaveCount(3);
    await expect(page.locator("main")).not.toContainText(
      /server|network|development environment|technical operations/i,
    );
    const selected = page.getByRole("tab", { selected: true });
    await expect(selected).toHaveText(/Workstations/);
    const panel = page.getByRole("tabpanel");
    await expect(panel.getByTestId("infra-caption")).toHaveText("Long aisle of workstations");
    // real photographs only
    const srcs = await panel.locator("img").evaluateAll((imgs) => imgs.map((i) => i.getAttribute("src") ?? ""));
    expect(srcs.length).toBeGreaterThan(3);
    expect(srcs.every((s) => s.includes("office"))).toBe(true);
    await panel.getByRole("button", { name: "Show Workstations with a view outside" }).click();
    await expect(panel.getByTestId("infra-caption")).toHaveText("Workstations with a view outside");
    await selected.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("tab", { selected: true })).toHaveText(/Office infrastructure/);
    await expect(page.getByRole("tab", { selected: true })).toBeFocused();
    await expect(panel.locator("[data-empty-state]")).toHaveCount(0);
    await page.keyboard.press("ArrowUp");
    await expect(page.getByRole("tab", { selected: true })).toHaveText(/Workstations/);
    await page.keyboard.press("End");
    await expect(page.getByRole("tab", { selected: true })).toHaveText(/Meeting and collaboration/);
    await panel.getByRole("button", { name: /^Open Meeting room/ }).click();
    await expect(page.locator("dialog[open]")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("the page publishes no technical details", async ({ page }) => {
    await page.goto("/infrastructure");
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/\b\d{1,3}(\.\d{1,3}){3}\b|firewall|vlan|subnet|password/i);
  });
});

test.describe("culture", () => {
  test("one gallery of every photograph, with no event names, dates or filters", async ({ page }) => {
    await page.goto("/culture");
    await expect(page.getByTestId("photo-count")).toHaveText("48 photographs");
    const tiles = page.getByRole("button", { name: /^Open Life at Qtonz, photograph \d+ of 48 in full screen/ });
    await expect(tiles).toHaveCount(48);
    const main = page.locator("main");
    await expect(main.getByText("Placeholder", { exact: true })).toHaveCount(0);
    await expect(main.getByRole("group", { name: /Filter by/ })).toHaveCount(0);
    await expect(main.locator("time")).toHaveCount(0);
    await expect(main).not.toContainText(/Navratri|Diwali|Holi|Christmas|20(22|23|24|25|26)/);
    await tiles.nth(1).click();
    await expect(page.locator("dialog[open]")).toHaveCount(1);
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("no event pages are published", async ({ page }) => {
    const res = await page.goto("/culture/christmas-2022");
    expect(res?.status()).toBe(404);
  });
});

test.describe("leadership", () => {
  test("senior leadership links to profiles with supplied names and titles", async ({ page }) => {
    await page.goto("/leadership");
    await expect(page.getByRole("heading", { name: "Senior leadership" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Board of directors" })).toHaveCount(0);
    await expect(page.locator("main").getByText("Placeholder", { exact: true })).toHaveCount(0);
    await expect(page.locator('main a[href^="/leadership/"]')).toHaveCount(4);
    for (const [name, role] of [
      ["Piyush Kasundra", "Founder & CEO"],
      ["Jignesh Boricha", "COO"],
      ["Rajesh Sanandiya", "CTO"],
      ["Chirag Akabari", "Chief Product Officer"],
    ]) {
      const row = page.locator("main li").filter({ hasText: name });
      await expect(row.getByText(role, { exact: true })).toBeAttached();
    }
    await page.locator('main a[href="/leadership/piyush-kasundra"]').click();
    await expect(page).toHaveURL(/\/leadership\/piyush-kasundra$/);
    await expect(page.getByText("Founder & CEO", { exact: true })).toBeVisible();
    await expect(page.locator("[data-profile-pending]")).toBeAttached();
    await expect(page.getByRole("heading", { name: "Areas of focus" })).toHaveCount(0);
    await expect(page.getByText(/sample/i)).toHaveCount(0);
    const pager = page.getByRole("navigation", { name: "Profile navigation" });
    await expect(pager.getByRole("link", { name: /Next/ })).toHaveAttribute("href", "/leadership/jignesh-boricha");
  });
});

test.describe("insights", () => {
  test("category filter, search, pagination and article navigation", async ({ page }) => {
    test.slow(); // many navigations in one test; needs headroom when the suite runs in parallel
    await page.goto("/insights");
    const count = page.getByTestId("article-count");
    await expect(count).toContainText("14 articles");
    await expect(page.locator('main a[href^="/insights/sample-article"]')).toHaveCount(6);

    const pagination = page.getByRole("navigation", { name: "Pagination" });
    await pagination.getByRole("link", { name: "Page 3" }).click();
    await expect(page).toHaveURL(/page=3/);
    await expect(page.locator('main a[href^="/insights/sample-article"]')).toHaveCount(2);
    await expect(pagination.locator('[aria-current="page"]')).toHaveText("03");
    await expect(pagination.getByText("Next →")).toHaveAttribute("aria-disabled", "true");

    await page
      .getByRole("navigation", { name: "Article categories" })
      .getByRole("link", { name: "Engineering" })
      .click();
    await expect(page).toHaveURL(/category=Engineering/);
    await expect(count).toContainText("in Engineering");
    await expect(page.getByRole("navigation", { name: "Pagination" })).toHaveCount(0);

    await page.getByRole("link", { name: "Clear filters" }).click();
    await expect(count).toContainText("14 articles");
    await page.getByRole("searchbox", { name: "Search articles" }).fill("title 07");
    await page.getByRole("button", { name: "Search" }).click();
    await expect(page).toHaveURL(/q=title\+07/);
    await expect(count).toContainText("01 article for “title 07”");
    await page.getByRole("searchbox", { name: "Search articles" }).fill("zzz");
    await page.getByRole("searchbox", { name: "Search articles" }).press("Enter");
    // the outgoing page can still be in the DOM for a moment during the page transition
    await expect(
      page.getByText("No articles match. Try another search or category.").filter({ visible: true }).first(),
    ).toBeVisible();

    await page.goto("/insights/sample-article-07");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Sample article title 07/i);
    const pager = page.getByRole("navigation", { name: "Article navigation" });
    await expect(pager.getByRole("link", { name: /Previous/ })).toHaveAttribute("href", "/insights/sample-article-06");
    await expect(pager.getByRole("link", { name: /Next/ })).toHaveAttribute("href", "/insights/sample-article-08");
    await pager.getByRole("link", { name: "← All insights" }).click();
    await expect(page).toHaveURL(/\/insights$/);
  });
});

test.describe("contact", () => {
  test("inquiry form validates, moves focus to the first error, and states that nothing is sent", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (r) => r.method() !== "GET" && posts.push(r.url()));
    await page.goto("/contact");
    const form = page.getByRole("form", { name: "Inquiry form" });
    const submit = form.getByRole("button", { name: "Send inquiry" });
    await submit.click();
    await expect(form.getByText("Enter your name.")).toBeVisible();
    await expect(form.getByText("Enter a valid email address.")).toBeVisible();
    await expect(form.getByText("Write at least 20 characters.")).toBeVisible();
    await expect(form.getByText("Confirm that we may reply to this inquiry.")).toBeVisible();
    await expect(form.getByLabel("Name")).toBeFocused();
    await expect(form.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByTestId("inquiry-result")).toHaveCount(0);

    await form.getByLabel("Name").fill("Test Person");
    await form.getByLabel("Email").fill("not-an-email");
    await form.getByLabel("Message").fill("This is a test message for the form.");
    await form.getByText("Partnership", { exact: true }).click();
    await form.getByRole("checkbox").check();
    await submit.click();
    await expect(form.getByText("Enter your name.")).toHaveCount(0);
    await expect(form.getByLabel("Email")).toBeFocused();

    await form.getByLabel("Email").fill("person@example.com");
    await submit.click();
    await expect(page.getByTestId("inquiry-result")).toContainText("it was not sent");
    await expect(form.locator("[aria-invalid=true]")).toHaveCount(0);
    // the form UI is not connected to a backend yet: nothing may leave the page
    expect(posts).toEqual([]);
    await expect(page).toHaveURL(/\/contact$/);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("inner pages show their content without animation", async ({ page }) => {
    for (const path of ["/about", "/products/bible-tile-match", "/infrastructure"]) {
      await page.goto(path);
      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toBeVisible();
      expect(Number(await h1.evaluate((el) => getComputedStyle(el).opacity))).toBe(1);
      await expect(page.locator(".pin-spacer")).toHaveCount(0);
    }
  });
});
