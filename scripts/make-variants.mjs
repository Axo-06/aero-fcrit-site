// scripts/make-variants.mjs
// Batch-convert a folder of original photos into the -sm / -md / -lg WebP
// variants the site expects (600w / 1200w / 2000w, quality 80).
//
// sharp is NOT a project dependency. Run this through npx so it is fetched
// into the npx cache only:
//
//   npx -y -p sharp@0.33 node scripts/make-variants.mjs <inputDir> <outputDir>
//
// Example:
//   npx -y -p sharp@0.33 node scripts/make-variants.mjs ./originals/builds ./public/images/gallery/builds
//
// Output for originals/builds/Garuda Wing 01.JPG:
//   public/images/gallery/builds/garuda-wing-01-sm.webp   (600w)
//   public/images/gallery/builds/garuda-wing-01-md.webp   (1200w)
//   public/images/gallery/builds/garuda-wing-01-lg.webp   (2000w)
// and it prints the width/height + dominant colour to paste into
// src/data/gallery.js.
//
// Images smaller than a target width are never upscaled.
// Pass --avif to also write .avif files next to the .webp ones.

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

// Resolve sharp from the npx cache (npx puts <cache>/node_modules/.bin on PATH).
function loadSharp() {
  const entries = (process.env.PATH || "").split(path.delimiter);
  const candidates = [
    process.cwd(),
    ...entries.filter((p) => p.endsWith(path.join("node_modules", ".bin"))).map((p) => path.join(p, "..", "..")),
  ];
  for (const dir of candidates) {
    try {
      return createRequire(path.join(dir, "noop.js"))("sharp");
    } catch {
      /* try next */
    }
  }
  console.error("Could not load sharp. Run via: npx -y -p sharp@0.33 node scripts/make-variants.mjs <in> <out>");
  process.exit(1);
}

const sharp = loadSharp();
const [, , inDir, outDir, ...flags] = process.argv;
if (!inDir || !outDir) {
  console.error("Usage: node scripts/make-variants.mjs <inputDir> <outputDir> [--avif]");
  process.exit(1);
}
const withAvif = flags.includes("--avif");
const SIZES = { sm: 600, md: 1200, lg: 2000 };
const EXT = /\.(jpe?g|png|webp|tiff?|heic|avif)$/i;

const slug = (name) =>
  name
    .replace(EXT, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

fs.mkdirSync(outDir, { recursive: true });
const files = fs.readdirSync(inDir).filter((f) => EXT.test(f));
if (!files.length) console.warn(`No images found in ${inDir}`);

for (const file of files) {
  const base = slug(file);
  const input = sharp(path.join(inDir, file)).rotate(); // respect EXIF orientation
  const meta = await input.metadata();
  const portrait = (meta.orientation || 1) >= 5;
  const width = portrait ? meta.height : meta.width;
  const height = portrait ? meta.width : meta.height;

  for (const [suffix, w] of Object.entries(SIZES)) {
    const pipeline = sharp(path.join(inDir, file)).rotate().resize({ width: Math.min(w, width), withoutEnlargement: true });
    await pipeline.clone().webp({ quality: 80 }).toFile(path.join(outDir, `${base}-${suffix}.webp`));
    if (withAvif) await pipeline.clone().avif({ quality: 55 }).toFile(path.join(outDir, `${base}-${suffix}.avif`));
  }

  const { dominant } = await sharp(path.join(inDir, file)).stats();
  const hex = "#" + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, "0")).join("");
  console.log(`${base}  width: ${width}, height: ${height}, color: "${hex}"`);
}
