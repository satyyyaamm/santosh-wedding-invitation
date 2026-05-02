/**
 * Compress photos in public/photos/prewedding/: JPEG → WebP, max edge 1920px.
 * Run: npm run optimize:prewedding
 */

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const DIR = path.join(__dirname, "../public/photos/prewedding");
const MAX_EDGE = 1920;
const WEBP_QUALITY = 82;

async function main() {
  const files = fs.readdirSync(DIR).filter((f) => /\.jpe?g$/i.test(f));
  if (files.length === 0) {
    console.log("No JPEG files found in", DIR);
    return;
  }

  for (const f of files) {
    const input = path.join(DIR, f);
    const base = f.replace(/\.jpe?g$/i, "");
    const outPath = path.join(DIR, `${base}.webp`);
    const tmpPath = outPath + ".partial";

    await sharp(input)
      .rotate()
      .resize({
        width: MAX_EDGE,
        height: MAX_EDGE,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: WEBP_QUALITY, effort: 6 })
      .toFile(tmpPath);

    fs.renameSync(tmpPath, outPath);
    fs.unlinkSync(input);
    const kb = Math.round(fs.statSync(outPath).size / 1024);
    console.log(`${f} → ${base}.webp (${kb} KB)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
