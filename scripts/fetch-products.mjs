// Reads "Product urls.txt" (the list of Qtonz products supplied by Qtonz) and collects
// each product's public store listing: name, one-line description, category, icon.
// Output: src/lib/content/products-data.json and public/images/products/<slug>.webp
// Run again whenever the list changes:  node scripts/fetch-products.mjs
// Ratings and install counts are deliberately NOT collected (they go stale).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const lines = fs.readFileSync("Product urls.txt", "utf8").split(/\r?\n/);
const OUT = "public/images/products";
fs.mkdirSync(OUT, { recursive: true });
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"');
const slugify = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

let section = null;
const products = [];
const failed = [];
const seen = new Set();
for (const line of lines) {
  if (/^games/i.test(line.trim())) section = "Games";
  else if (/^android/i.test(line.trim())) section = "Mobile Applications";
  const url = line.trim();
  if (!url.startsWith("https://play.google.com/")) continue;
  const id = new URL(url).searchParams.get("id");
  try {
    const res = await fetch(`https://play.google.com/store/apps/details?id=${id}&hl=en&gl=US`, {
      headers: { "user-agent": "Mozilla/5.0", "accept-language": "en-US,en" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const m = html.match(/<script type="application\/ld\+json"[^>]*>([^<]+)</);
    if (!m) throw new Error("no listing data");
    const d = JSON.parse(m[1]);
    let slug = slugify(d.name);
    if (!slug || seen.has(slug)) slug = slugify(`${d.name}-${id.split(".").pop()}`);
    seen.add(slug);
    const icon = await fetch(`${d.image}=s512`);
    if (!icon.ok) throw new Error(`icon HTTP ${icon.status}`);
    await sharp(Buffer.from(await icon.arrayBuffer()))
      .resize(512, 512)
      .webp({ quality: 88 })
      .toFile(path.join(OUT, `${slug}.webp`));
    products.push({
      slug,
      id,
      section,
      name: decode(d.name),
      summary: decode(d.description ?? ""),
      storeCategory: d.applicationCategory ?? "",
      developer: d.author?.name ?? "",
      icon: `/images/products/${slug}.webp`,
      url,
    });
    console.log("ok  ", section.padEnd(20), d.name, "|", d.author?.name, "|", d.applicationCategory);
  } catch (e) {
    failed.push({ id, section, url, error: String(e.message ?? e) });
    console.log("FAIL", id, e.message);
  }
}
fs.writeFileSync("src/lib/content/products-data.json", JSON.stringify({ products, failed }, null, 2) + "\n");
console.log(products.length, "products,", failed.length, "failed");
