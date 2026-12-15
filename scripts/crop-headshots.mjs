// Head-and-shoulders crops of the leadership portraits, for the round portrait cards.
// Source: public/images/leadership/<slug>.jpg (made by scripts/optimize-photos.mjs).
// Output: public/images/leadership/<slug>-round.jpg (640x640).
// Crop boxes are fractions of the portrait: [left, top, size] (size is a share of the width).
import sharp from "sharp";

const CROPS = {
  "piyush-kasundra": [0.2, 0.055, 0.7],
  "jignesh-boricha": [0.14, 0.0, 0.7],
  "rajesh-sanandiya": [0.17, 0.085, 0.7],
  "chirag-akabari": [0.16, 0.085, 0.7],
};
for (const [slug, [l, t, s]] of Object.entries(CROPS)) {
  const src = `public/images/leadership/${slug}.jpg`;
  const { width, height } = await sharp(src).metadata();
  const size = Math.round(width * s);
  await sharp(src)
    .extract({ left: Math.round(width * l), top: Math.round(height * t), width: size, height: size })
    .resize(640, 640)
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(`public/images/leadership/${slug}-round.jpg`);
  console.log(slug, "ok");
}
