import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

export const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export async function build() {
  const profile = JSON.parse(
    await readFile(resolve(root, "content/profile.json"), "utf8"),
  );
  const { render } = await import(
    `${new URL("../src/templates.mjs", import.meta.url).href}?v=${Date.now()}`
  );
  const { ui, mergeTranslation } = await import(
    `${new URL("../src/i18n.mjs", import.meta.url).href}?v=${Date.now()}`
  );
  const italian = mergeTranslation(
    profile,
    JSON.parse(await readFile(resolve(root, "content/it.json"), "utf8")),
  );
  const pages = [
    ["index.html", "home", "en"],
    ["it/index.html", "home", "it"],
    ["publications/index.html", "publications", "en"],
    ["cv/index.html", "cv", "en"],
    ["404.html", "notfound", "en"],
  ];
  for (const [path, page, lang] of pages) {
    await mkdir(dirname(resolve(root, path)), { recursive: true });
    await writeFile(
      resolve(root, path),
      render(lang === "it" ? italian : profile, page, lang, ui[lang]),
    );
  }
  await mkdir(resolve(root, "assets"), { recursive: true });
  await cp(resolve(root, "src/site.css"), resolve(root, "assets/site.css"));
  await cp(resolve(root, "src/site.js"), resolve(root, "assets/site.js"));
  await cp(resolve(root, "src/theme.js"), resolve(root, "assets/theme.js"));
  await writeFile(
    resolve(root, "assets/matteo-ercolino-publications.bib"),
    profile.publications.map((p) => p.bibtex).join("\n\n") + "\n",
  );
  await writeFile(
    resolve(root, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${profile.site}/sitemap.xml\n`,
  );
  await writeFile(
    resolve(root, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${["/", "/it/"].map((path) => `<url><loc>${profile.site}${path}</loc></url>`).join("")}</urlset>\n`,
  );
  await writeFile(resolve(root, ".nojekyll"), "");
  await rm(resolve(root, "dist"), { recursive: true, force: true });
  await mkdir(resolve(root, "dist"), { recursive: true });
  for (const [path] of pages) {
    await mkdir(dirname(resolve(root, "dist", path)), { recursive: true });
    await cp(resolve(root, path), resolve(root, "dist", path));
  }
  for (const path of ["assets", "robots.txt", "sitemap.xml", ".nojekyll"]) {
    await cp(resolve(root, path), resolve(root, "dist", path), {
      recursive: true,
    });
  }
  console.log("Built EN + IT: 5 static files → dist/ (and GitHub Pages root).");
}
if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await build();
