import { expect, test, type Page } from "@playwright/test";

/** Every public page: route, exact <h1>, and <title>. */
const PAGES: Array<[path: string, h1: RegExp, title: RegExp]> = [
  ["/products", /Products we own/i, /^Products · Qtonz/],
  ["/products/sample-product-b", /Sample Product B/i, /^Sample Product B · Qtonz/],
  ["/partners", /Connected with purpose/i, /^Partners · Qtonz/],
  ["/infrastructure", /The systems behind the work/i, /^Infrastructure · Qtonz/],
  ["/culture", /Life at Qtonz/i, /^Culture · Qtonz/],
  ["/culture/sample-moment-03", /Sample moment 03/i, /^Sample moment 03 · Qtonz/],
  ["/leadership", /The people behind the vision/i, /^Leadership · Qtonz/],
  ["/leadership/leader-placeholder-02", /Name pending/i, /sample/i],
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
    for (const path of ["/products/sample-product-a", "/culture/sample-moment-01", "/insights/sample-article-01"]) {
      await page.goto(path);
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
      await expect(page.getByText(/shown for design review only/).first()).toBeVisible();
    }
  });

  test("unknown records and unknown pages return the custom 404", async ({ page }) => {
    for (const path of ["/products/nope", "/culture/nope", "/leadership/nope", "/insights/nope", "/nope"]) {
      const res = await page.goto(path);
      expect(res?.status(), path).toBe(404);
      await expect(page.getByRole("heading", { level: 1, name: "Lost in the ecosystem." })).toBeVisible();
    }
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("sitemap lists the public pages and no sample records; robots points to it", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const p of ["/products", "/partners", "/infrastructure", "/culture", "/leadership", "/insights", "/about"])
      expect(xml).toContain(`${p}</loc>`);
    expect(xml).not.toMatch(/sample-|placeholder|design-system|\/legal\//);
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Disallow: /admin");
    expect(robots).toMatch(/Sitemap: .*\/sitemap\.xml/);
  });
});

test.describe("navigation", () => {
  test("the menu links to all nine pages and marks the current section", async ({ page }) => {
    await page.goto("/products/sample-product-a");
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
    await page.goto("/products/sample-product-b");
    const pager = page.getByRole("navigation", { name: "Product navigation" });
    await expect(pager.getByRole("link", { name: /Previous/ })).toHaveAttribute("href", "/products/sample-product-a");
    await pager.getByRole("link", { name: /Next/ }).click();
    await expect(page).toHaveURL(/\/products\/sample-product-c$/);
    await page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Products" }).click();
    await expect(page).toHaveURL(/\/products$/);
  });
});

test.describe("products and partners", () => {
  test("status filter narrows the catalogue; a product opens its page", async ({ page }) => {
    await page.goto("/products");
    const count = page.getByTestId("product-count");
    await expect(count).toHaveText("04 products");
    await page.getByRole("group", { name: "Filter by status" }).getByRole("button", { name: "Beta" }).click();
    await expect(count).toHaveText("01 product");
    await expect(page.getByRole("heading", { name: "Sample Product B" })).toBeVisible();
    await page.getByRole("group", { name: "Filter by status" }).getByRole("button", { name: "All" }).click();
    await expect(count).toHaveText("04 products");
    await page.getByRole("link", { name: "View product" }).first().click();
    await expect(page).toHaveURL(/\/products\/sample-product-a$/);
  });

  test("product page shows status, features, screenshots and demonstration", async ({ page }) => {
    await page.goto("/products/sample-product-a");
    await expect(page.getByText("Live", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("Official product link pending")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Feature 04" })).toBeAttached();
    await expect(page.getByRole("heading", { name: "Product demonstration" })).toBeAttached();
    const shot = page.getByRole("button", { name: /^Open Sample Product A screenshot 01/ });
    await shot.scrollIntoViewIfNeeded();
    await shot.click();
    await expect(page.locator("dialog[open]")).toHaveCount(1);
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
  });

  test("partner category filter", async ({ page }) => {
    await page.goto("/partners");
    const count = page.getByTestId("partner-count");
    await expect(count).toHaveText("08 partners");
    await page.getByRole("group", { name: "Filter by category" }).getByRole("button", { name: "Category B" }).click();
    await expect(count).toHaveText("03 partners");
    await expect(page.getByText("Reserved · placeholder").first()).toBeVisible();
  });
});

test.describe("infrastructure", () => {
  test("explorer: six areas, keyboard navigation, photos and pending areas", async ({ page }) => {
    await page.goto("/infrastructure");
    const tabs = page.getByRole("tablist", { name: "Infrastructure areas" }).getByRole("tab");
    await expect(tabs).toHaveCount(6);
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
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("tab", { selected: true })).toHaveText(/Technical operations/);
    await expect(panel.getByText("Pending approval")).toBeVisible();
    await expect(panel.locator("[data-empty-state]")).toBeVisible();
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
  test("year and category filters; an event opens with gallery and videos", async ({ page }) => {
    await page.goto("/culture");
    const count = page.getByTestId("event-count");
    await expect(count).toHaveText("12 events");
    await page.getByRole("group", { name: "Filter by year" }).getByRole("button", { name: "Year 02" }).click();
    await expect(count).toHaveText("04 events");
    await page.getByRole("group", { name: "Filter by category" }).getByRole("button", { name: "Office Life" }).click();
    await expect(count).toHaveText("01 event");
    await page.getByRole("link", { name: /Sample moment 05/ }).click();
    await expect(page).toHaveURL(/\/culture\/sample-moment-05$/);
    await expect(page.getByRole("heading", { name: "Gallery" })).toBeAttached();
    await expect(page.getByRole("heading", { name: "Videos" })).toBeAttached();
    await expect(page.getByText("Date pending · Year 02")).toBeVisible();
    const photo = page.getByRole("button", { name: /^Open Sample moment 05 photo 01/ });
    await photo.scrollIntoViewIfNeeded();
    await photo.click();
    await expect(page.locator("dialog[open]")).toHaveCount(1);
    await page.keyboard.press("Escape");
  });
});

test.describe("leadership", () => {
  test("board and senior groups link to profiles", async ({ page }) => {
    await page.goto("/leadership");
    await expect(page.getByRole("heading", { name: "Board of directors" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Senior leadership" })).toBeAttached();
    await expect(page.locator('main a[href^="/leadership/"]')).toHaveCount(6);
    await page.locator('main a[href="/leadership/leader-placeholder-01"]').click();
    await expect(page).toHaveURL(/\/leadership\/leader-placeholder-01$/);
    await expect(page.getByText("Sample profile · approved portrait and text pending")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Profile", exact: true })).toBeAttached();
    await expect(page.getByRole("heading", { name: "Areas of focus" })).toBeAttached();
  });
});

test.describe("insights", () => {
  test("category filter, search, pagination and article navigation", async ({ page }) => {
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
    await expect(page.getByText("No articles match. Try another search or category.")).toBeVisible();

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
    for (const path of ["/about", "/products/sample-product-a", "/infrastructure"]) {
      await page.goto(path);
      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toBeVisible();
      expect(Number(await h1.evaluate((el) => getComputedStyle(el).opacity))).toBe(1);
      await expect(page.locator(".pin-spacer")).toHaveCount(0);
    }
  });
});
