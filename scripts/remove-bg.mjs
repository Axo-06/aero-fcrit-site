#!/usr/bin/env node
/**
 * Remove the background from team portraits and export site-ready WebP files.
 *
 *   npm install --no-save sharp @imgly/background-removal-node
 *   npm run team:photos -- ./originals/team
 *   npm run team:photos -- ./originals/team/yuvraj-nalavde.jpg
 *
 * Input : a folder of photos (or one photo). jpg / jpeg / png / webp / avif.
 * Output: public/images/team/<firstname-lastname>.webp  (800x1000, 4:5, transparent)
 *
 * Options
 *   --out <dir>     output folder              (default: public/images/team)
 *   --bg <#hex>     fill with a colour instead of leaving it transparent
 *   --size WxH      output size                (default: 800x1000)
 *   --model <name>  small | medium | large     (default: medium; "small" is fastest)
 *   --skip-existing don't overwrite files that already exist
 *
 * The file name of the original becomes the portrait name, so name your originals
 * like the `photo` field in src/data/team.js, e.g. "Yuvraj Nalavde.JPG" -> yuvraj-nalavde.webp
 *
 * sharp and @imgly/background-removal-node are NOT in package.json on purpose:
 * the model runtime is large and Vercel doesn't need it to build the site.
 */
import fs from "node:fs/promises";
import path from "node:path";

import { createRequire } from "node:module";

let sharp, removeBackground;
try {
  ({ removeBackground } = await import("@imgly/background-removal-node"));
  // @imgly bundles its own sharp. Loading a second, different sharp in the same process
  // makes two copies of libvips collide (GLib-GObject-CRITICAL, then a silent crash).
  // So resolve sharp the way @imgly resolves it, and use that single copy.
  const req = createRequire(import.meta.url);
  const imglyEntry = req.resolve("@imgly/background-removal-node");
  sharp = createRequire(imglyEntry)("sharp");
  if (sharp.default) sharp = sharp.default;
} catch (err) {
  console.error(
    "Missing dependencies. Run once:\n  npm install --no-save @imgly/background-removal-node\n" +
      `(${err.message})`
  );
  process.exit(1);
}

// ---------- args ----------
const argv = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const v = argv[i + 1];
  argv.splice(i, 2);
  return v;
};
const has = (name) => {
  const i = argv.indexOf(`--${name}`);
  if (i === -1) return false;
  argv.splice(i, 1);
  return true;
};

const outDir = flag("out", "public/images/team");
const bg = flag("bg", null);
const model = flag("model", "medium");
const [W, H] = flag("size", "800x1000").split("x").map(Number);
const skipExisting = has("skip-existing");
const input = argv[0];

if (!input || !W || !H) {
  console.error("Usage: npm run team:photos -- <folder-or-file> [--out dir] [--bg #hex] [--size WxH]");
  process.exit(1);
}

const EXT = /\.(jpe?g|png|webp|avif)$/i;
const slugify = (s) =>
  s
    .replace(/\.[^.]+$/, "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// ---------- helpers ----------
/** Bounding box of the visible subject, ignoring faint stray pixels. */
async function subjectBox(png) {
  const { data, info } = await sharp(png)
    .ensureAlpha()
    .extractChannel(3)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const T = 40; // alpha threshold
  const MIN = 3; // a row/column needs this many solid pixels to count
  const rows = new Uint32Array(height);
  const cols = new Uint32Array(width);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[y * width + x] > T) {
        rows[y]++;
        cols[x]++;
      }
    }
  }
  const first = (arr) => arr.findIndex((n) => n >= MIN);
  const last = (arr) => arr.length - 1 - [...arr].reverse().findIndex((n) => n >= MIN);
  const x0 = first(cols), x1 = last(cols), y0 = first(rows), y1 = last(rows);
  if (x0 < 0 || y0 < 0) return null;
  return { x0, y0, x1: x1 + 1, y1: y1 + 1, width, height };
}

/** Crop to the output aspect ratio: subject centred, sitting on the bottom edge, headroom on top. */
async function frame(png, box) {
  const ratio = W / H;
  const bw = box.x1 - box.x0;
  const bh = box.y1 - box.y0;
  let w = bw * 1.12;
  let h = bh * 1.06;
  if (w / h > ratio) h = w / ratio;
  else w = h * ratio;

  const cx = (box.x0 + box.x1) / 2;
  let left = Math.round(cx - w / 2);
  let top = Math.round(box.y1 + bh * 0.0 - h);
  w = Math.round(w);
  h = Math.round(h);

  const padL = Math.max(0, -left);
  const padT = Math.max(0, -top);
  const padR = Math.max(0, left + w - box.width);
  const padB = Math.max(0, top + h - box.height);

  let img = sharp(png);
  if (padL || padT || padR || padB) {
    img = sharp(
      await img
        .extend({ left: padL, top: padT, right: padR, bottom: padB, background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer()
    );
  }
  return img
    .extract({ left: left + padL, top: top + padT, width: w, height: h })
    .resize(W, H, { fit: "fill" });
}

async function processOne(file) {
  const slug = slugify(path.basename(file));
  const dest = path.join(outDir, `${slug}.webp`);
  if (skipExisting) {
    try {
      await fs.access(dest);
      console.log(`skip  ${slug}.webp (exists)`);
      return;
    } catch {}
  }

  // Normalise: fix EXIF rotation, cap size (the model doesn't need 12 MP), hand over PNG.
  const prepared = await sharp(file)
    .rotate()
    .resize({ width: 1600, height: 2000, fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();

  const cut = await removeBackground(new Blob([prepared], { type: "image/png" }), {
    model,
    output: { format: "image/png" },
  });
  const cutPng = Buffer.from(await cut.arrayBuffer());

  const box = await subjectBox(cutPng);
  if (!box) {
    console.warn(`warn  ${path.basename(file)}: no subject found, skipped`);
    return;
  }

  let out = await frame(cutPng, box);
  if (bg) out = out.flatten({ background: bg });

  await fs.mkdir(outDir, { recursive: true });
  await out.webp({ quality: 85, alphaQuality: 100, effort: 5 }).toFile(dest);
  const kb = Math.round((await fs.stat(dest)).size / 1024);
  console.log(`done  ${path.basename(file)} -> ${dest} (${kb} KB)`);
}

// ---------- run ----------
const stat = await fs.stat(input);
const files = stat.isDirectory()
  ? (await fs.readdir(input)).filter((f) => EXT.test(f)).sort().map((f) => path.join(input, f))
  : [input];

if (!files.length) {
  console.error(`No images found in ${input}`);
  process.exit(1);
}

console.log(`Removing backgrounds from ${files.length} photo(s). First run downloads/loads the model, so it may be slow.`);
for (const f of files) {
  try {
    await processOne(f);
  } catch (err) {
    console.error(`fail  ${path.basename(f)}: ${err.message}`);
  }
}
