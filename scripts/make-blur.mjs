// Tiny blurred previews for every photo in public/images → src/data/blur.json
// Run after adding or changing photos:
//   npx -y -p sharp@0.33 node scripts/make-blur.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const dirs = (process.env.PATH || "").split(path.delimiter).filter((p) => p.endsWith(path.join("node_modules", ".bin")));
let sharp;
for (const d of [process.cwd(), ...dirs.map((p) => path.join(p, "..", ".."))]) {
  try {
    sharp = createRequire(path.join(d, "noop.js"))("sharp");
    break;
  } catch {}
}
if (!sharp) {
  console.error("Could not load sharp. Run via: npx -y -p sharp@0.33 node scripts/make-blur.mjs");
  process.exit(1);
}

const out = {};
const files = fs.readdirSync("public/images", { recursive: true }).map(String).sort();
for (const file of files) {
  if (!/\.(jpe?g|png|webp)$/i.test(file) || /-(sm|md)\.\w+$/i.test(file) || /^(logo|blog)[\\/]/.test(file)) continue;
  const buf = await sharp(path.join("public/images", file)).rotate().resize(16).webp({ quality: 40 }).toBuffer();
  out["/images/" + file.split(path.sep).join("/")] = buf.toString("base64");
}
fs.writeFileSync("src/data/blur.json", JSON.stringify(out, null, 1) + "\n");
console.log(`${Object.keys(out).length} previews written`);
