import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import airborne from "./vite-plugin-airborne.js";
import blog from "./vite-plugin-blog.js";
import alumni from "./vite-plugin-alumni.js";
import meta from "./vite-plugin-meta.js";

export default defineConfig({
  plugins: [react(), airborne(), blog(), alumni(), meta()],
  build: {
    // three.js (~700 kB) is lazy-loaded by the 3D viewer only; don't warn about it
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        // three.js is only needed by the 3D CAD viewer; keep it in its own cacheable chunk
        manualChunks(id) {
          if (id.includes("node_modules/three/")) return "three";
        },
      },
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:4000",
        changeOrigin: false, // keep the Host header so the same-origin check passes
      },
    },
  },
});
