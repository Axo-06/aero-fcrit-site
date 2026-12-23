// Exposes `virtual:alumni`: testimonials from src/content/alumni/*.md.
// Files starting with "_" are ignored; `draft: true` shows in `npm run dev` only.
import fs from "node:fs";
import path from "node:path";
import { parseFrontmatter } from "./vite-plugin-blog.js";

const ID = "virtual:alumni";

export function readAlumni(root, isBuild) {
  const folder = path.resolve(root, "src/content/alumni");
  if (!fs.existsSync(folder)) return [];
  return fs
    .readdirSync(folder)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((file) => {
      const { data, body } = parseFrontmatter(fs.readFileSync(path.join(folder, file), "utf8"));
      return { ...data, slug: file.slice(0, -3), body: body.trim() };
    })
    .filter((a) => a.name && a.quote && !(isBuild && a.draft))
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || Number(b.batch || 0) - Number(a.batch || 0));
}

export default function alumniPlugin() {
  let root;
  let isBuild;
  return {
    name: "aero-alumni",
    configResolved(c) {
      root = c.root;
      isBuild = c.command === "build";
    },
    resolveId: (id) => (id === ID ? "\0" + ID : undefined),
    load(id) {
      if (id === "\0" + ID) return `export const ALUMNI = ${JSON.stringify(readAlumni(root, isBuild))};`;
    },
    configureServer(server) {
      const refresh = (file) => {
        if (!file.includes(path.join("content", "alumni"))) return;
        const mod = server.moduleGraph.getModuleById("\0" + ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("add", refresh).on("change", refresh).on("unlink", refresh);
    },
  };
}
