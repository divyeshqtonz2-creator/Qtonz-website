/**
 * Creates web-sized copies of the supplied office photos.
 *   node scripts/optimize-office-photos.mjs
 * Source:  Photos/Office Photo/**  (originals, not committed)
 * Output:  public/images/office/*.jpg  (max 2000px wide, EXIF stripped)
 * Photo 24 is skipped on purpose: its whiteboard shows visitors' names.
 * Prints the output sizes so the manifest in src/lib/content/office.ts can be updated.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "Photos/Office Photo";
const OUT = "public/images/office";
const jobs = [
  ...fs
    .readdirSync(path.join(SRC, "Internal photo"))
    .filter((f) => parseInt(f, 10) !== 24)
    .map((f) => ({
      from: path.join(SRC, "Internal photo", f),
      to: `interior-${String(parseInt(f, 10)).padStart(2, "0")}.jpg`,
    })),
  ...fs
    .readdirSync(path.join(SRC, "Outside Photos"))
    .sort()
    .map((f, i) => ({
      from: path.join(SRC, "Outside Photos", f),
      to: `exterior-${String(i + 1).padStart(2, "0")}.jpg`,
    })),
].sort((a, b) => a.to.localeCompare(b.to));

fs.mkdirSync(OUT, { recursive: true });
for (const job of jobs) {
  const info = await sharp(job.from)
    .rotate() // apply EXIF orientation, then metadata is dropped by default
    .flatten({ background: "#ffffff" })
    .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(path.join(OUT, job.to));
  console.log(
    `${job.to} ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB  <- ${path.basename(job.from)}`,
  );
}
