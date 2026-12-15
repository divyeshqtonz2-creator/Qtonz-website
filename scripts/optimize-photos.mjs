/**
 * Creates web-sized copies of the supplied culture and leadership photographs and
 * writes their sizes to src/lib/content/photo-manifest.json.
 *   node scripts/optimize-photos.mjs
 * Sources (originals, not committed):  Photos/Culture Photos, Photos/Owners Photo
 * Output:  public/images/culture/<event>-NN.jpg, public/images/leadership/<slug>.jpg
 *
 * HEIC files cannot be read by sharp's prebuilt binary. Convert them to JPG first
 * (any tool) and put the result in Photos/Culture Photos/_converted/<same name>.jpg.
 *
 * The mapping below decides which photo belongs to which event. Titles, dates and
 * categories live in src/lib/content/culture.ts — keep the slugs in step.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const CULTURE_SRC = "Photos/Culture Photos";
const LEADER_SRC = "Photos/Owners Photo";

/** event slug → source files, cover first */
const EVENTS = {
  "navratri-2026": ["IMG_5193.jpg"],
  "food-fiesta-2026": ["IMG_3419.HEIC", "IMG_3434.HEIC", "IMG_3436.HEIC"],
  "mens-day-2025": ["IMG_20251119_161345.jpg"],
  "diwali-2025": ["IMG-20251019-WA0010.jpg"],
  "navratri-2025": ["IMG_4061.HEIC"],
  "ganesh-chaturthi-2025": ["IMG-20250907-WA0001.jpg"],
  "team-celebration-july-2025": ["IMG_9088.JPG"],
  "holi-2025": ["IMG_4375.JPG"],
  "diwali-2024": [
    "IMG_20241030_191005.jpg",
    "IMG-20241030-WA0048.jpg",
    "IMG-20241030-WA0066.jpg",
    "IMG-20241030-WA0067.jpg",
    "IMG-20241030-WA0068.jpg",
  ],
  "navratri-2024": ["1F1A2353.JPG"],
  "ganesh-chaturthi-2024": ["IMG-20240914-WA0181.jpg"],
  "team-portraits-2024": ["[003084].jpg", "[003065].jpg", "[003072].jpg", "[002602].jpg"],
  "holi-2024": ["20240323_164711.heic"],
  "republic-day-2024": ["[002588].jpg"],
  "costume-day-january-2024": ["IMG20240120160926.jpg"],
  "team-photo-november-2023": ["IMG_20231120_130744.jpg"],
  "team-celebration-august-2023": ["IMG_20230807_172125.jpg"],
  "christmas-2022": ["[047942].jpg", "[047944].jpg", "IMG20221224153138.jpg", "IMG20221224154432.jpg"],
  "food-stall-december-2022": ["IMG20221231182713.jpg"],
  "navratri-2022": ["IMG20220929202653.jpg"],
  "ganesh-chaturthi-2022": ["IMG20220831124134.jpg"],
  "team-outing-april-2026": ["IMG20260425182837.jpg.jpeg"],
  "team-gathering-april-2026": ["076.JPG"],
  "womens-day-2026": ["IMG_1852.heic"],
  "republic-day-2026": ["IMG_6537.JPG"],
  "sports-event-july-2025": ["IMG_1576.JPG"],
  "team-outing-april-2025": ["0D0A1798.jpg", "0D0A0953.jpg", "0D0A0967.jpg"],
  "company-celebration-april-2024": ["458.jpg"],
  "diwali-2023": ["IMG_20231110_175725.jpg"],
  "independence-day-2023": ["IMG_20230815_111901.jpg"],
  "team-celebration-march-2023": ["[043460].jpg"],
  "team-moments": ["[048545].jpg", "[048560].jpg", "[002448].jpg"],
};

/**
 * Supplied but not used yet (see PROGRESS.md):
 *  IMG-20240528-WA0021.jpg, IMG-20240529-WA0009.jpg — include people from outside Qtonz
 */

/** leader slug → source file */
const LEADERS = {
  "piyush-kasundra": "Piyush kasundra - Founder & CEO.JPG",
  "jignesh-boricha": "Jignesh Boricha - COO.jpg",
  "rajesh-sanandiya": "Rajesh Sanandiya - CTO.jpg",
  "chirag-akabari": "Chirag Akabari - CPO.jpg",
};

const pad = (n) => String(n).padStart(2, "0");
const resolve = (file) => {
  if (!/\.heic$/i.test(file)) return path.join(CULTURE_SRC, file);
  const converted = path.join(CULTURE_SRC, "_converted", file.replace(/\.heic$/i, ".jpg"));
  if (!fs.existsSync(converted)) throw new Error(`Convert ${file} to JPG first: expected ${converted}`);
  return converted;
};
const write = async (from, to, max) => {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  const info = await sharp(from)
    .rotate() // apply EXIF orientation; metadata (GPS, device) is dropped by default
    .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(to);
  return { width: info.width, height: info.height, kb: Math.round(info.size / 1024) };
};

const manifest = { culture: {}, leadership: {} };
for (const [slug, files] of Object.entries(EVENTS)) {
  manifest.culture[slug] = [];
  for (const [i, file] of files.entries()) {
    const src = `/images/culture/${slug}-${pad(i + 1)}.jpg`;
    const { width, height, kb } = await write(resolve(file), path.join("public", src), 2000);
    manifest.culture[slug].push({ src, width, height });
    console.log(`${src} ${width}x${height} ${kb}KB  <- ${file}`);
  }
}
for (const [slug, file] of Object.entries(LEADERS)) {
  const src = `/images/leadership/${slug}.jpg`;
  const { width, height, kb } = await write(path.join(LEADER_SRC, file), path.join("public", src), 1600);
  manifest.leadership[slug] = { src, width, height };
  console.log(`${src} ${width}x${height} ${kb}KB  <- ${file}`);
}
fs.writeFileSync("src/lib/content/photo-manifest.json", JSON.stringify(manifest, null, 2) + "\n");
