// Exposes `virtual:airborne-files`: which event files have been added.
import fs from "node:fs";
import path from "node:path";

const ID = "virtual:airborne-files";
const DIR = "events/airborne-2027";

export default function airbornePlugin() {
  let folder;
  return {
    name: "aero-airborne",
    configResolved(c) {
      folder = path.join(c.publicDir, DIR);
    },
    resolveId: (id) => (id === ID ? "\0" + ID : undefined),
    load(id) {
      if (id !== "\0" + ID) return;
      const files = fs.existsSync(folder) ? fs.readdirSync(folder) : [];
      const url = (re) => {
        const f = files.find((n) => re.test(n));
        return f ? `/${DIR}/${encodeURIComponent(f)}` : "";
      };
      return `export default ${JSON.stringify({ qr: url(/^qr\.(png|jpe?g|webp|svg)$/i), brochure: url(/^brochure\.pdf$/i) })};`;
    },
  };
}
