import { cpSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [{
    name: "copy-site-assets",
    closeBundle() {
      cpSync(resolve(rootDir, "assets"), resolve(rootDir, "dist/assets"), { recursive: true });
      for (const file of ["robots.txt", "sitemap.xml"]) {
        cpSync(resolve(rootDir, file), resolve(rootDir, "dist", file));
      }
    },
  }],
  build: {
    rollupOptions: {
      input: {
        home: resolve(rootDir, "index.html"),
        publications: resolve(rootDir, "publications/index.html"),
        cv: resolve(rootDir, "cv/index.html"),
      },
    },
  },
});
