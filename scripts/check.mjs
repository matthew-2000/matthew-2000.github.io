import assert from "node:assert/strict";
import { readFile, stat, readdir } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { build, root } from "./build.mjs";
import { mergeTranslation, ui } from "../src/i18n.mjs";

await build();
const output = resolve(root, "dist");
const files = await readdir(output, { recursive: true });
const htmlFiles = files.filter((f) => extname(f) === ".html");
let links = 0;
for (const file of htmlFiles) {
  const html = await readFile(resolve(output, file), "utf8");
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${file}: one h1`);
  assert.match(
    html,
    new RegExp(`<html lang="${file.startsWith("it/") ? "it" : "en"}">`),
  );
  assert.match(html, /hreflang="it"/);
  assert.match(html, /hreflang="en"/);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /name="description"/);
  assert.match(html, /rel="canonical"/);
  assert.match(html, /href="#main"/);
  JSON.parse(
    html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
  );
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, `${file}: unique IDs`);
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(
      match[1].replaceAll("&amp;", "&"),
      `https://local.test/${file}`,
    );
    if (url.origin !== "https://local.test") continue;
    let target = decodeURIComponent(url.pathname.slice(1));
    if (!target || target.endsWith("/")) target += "index.html";
    assert.ok(
      (await stat(resolve(output, target))).isFile(),
      `${file}: missing ${target}`,
    );
    if (url.hash && target.endsWith(".html")) {
      const targetHTML =
        target === file
          ? html
          : await readFile(resolve(output, target), "utf8");
      assert.ok(
        targetHTML.includes(`id="${url.hash.slice(1)}"`),
        `${file}: broken anchor ${url.hash}`,
      );
    }
    links++;
  }
  assert.ok(
    !/\+39[\s-]*3\d{2}[\s-]*\d{3}[\s-]*\d{4}|date of birth|authorize the processing/i.test(
      html,
    ),
    `${file}: private source fields`,
  );
}
const css = await readFile(resolve(output, "assets/site.css"), "utf8");
const profile = JSON.parse(
  await readFile(resolve(root, "content/profile.json"), "utf8"),
);
const italian = mergeTranslation(
  profile,
  JSON.parse(await readFile(resolve(root, "content/it.json"), "utf8")),
);
assert.deepEqual(
  Object.keys(ui.en).sort(),
  Object.keys(ui.it).sort(),
  "Both languages have every UI label",
);
for (const [lang, data, path] of [
  ["en", profile, "index.html"],
  ["it", italian, "it/index.html"],
]) {
  const home = await readFile(resolve(output, path), "utf8");
  const visibleText = home
    .replace(/<[^>]+>/g, "")
    .replaceAll("&amp;", "&")
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replace(/\s+/g, " ");
  const expectedContent = [
    data.role,
    data.institution,
    data.email,
    ...data.about,
    ...data.interests,
    ...data.work.flatMap((item) => [
      item.title,
      item.period,
      item.role,
      item.institution,
      item.description,
      item.note,
      ...item.technologies,
    ]),
    ...data.education.flatMap((item) => [
      item.title,
      item.period,
      item.institution,
      item.description,
    ]),
    ...data.publications.flatMap((item) => [
      item.title,
      item.authors,
      item.venue,
      item.date,
    ]),
    data.teaching.title,
    data.teaching.period,
    data.teaching.institution,
    data.teaching.description,
    ...data.technicalSkills.flatMap((item) => [item.area, ...item.details]),
    ...data.languagesDetailed.flatMap((item) => [item.name, item.description]),
    ...data.professionalSkills.flatMap((item) => [item.name, item.description]),
    ...data.reviewing.flatMap((item) => [item.venue, item.description]),
    ...data.memberships.flatMap((item) => [
      item.name,
      item.period,
      item.description,
    ]),
    ...data.activities.flatMap((item) => [
      item.title,
      item.period,
      item.description,
    ]),
  ].filter(Boolean);
  for (const value of expectedContent) {
    assert.ok(
      visibleText.includes(value.replace(/\s+/g, " ")),
      `${lang} full CV coverage: missing ${value.slice(0, 75)}`,
    );
  }
  assert.ok(
    !/\bselected\b/i.test(home),
    "All CV entries, rather than a selected list",
  );
  assert.match(
    home,
    new RegExp(
      `rel="canonical" href="${profile.site}${lang === "it" ? "/it/" : "/"}"`,
    ),
  );
}
for (const match of css.matchAll(/url\(['"]?([^'"\)]+)['"]?\)/g)) {
  assert.ok(
    (await stat(resolve(output, match[1].replace(/^\//, "")))).isFile(),
  );
}
assert.ok(
  !files.some((f) =>
    /dossier|atlas-field|signal-field|Tesi_Ercolino|cv\.json|projects\.json/.test(
      f,
    ),
  ),
  "No legacy assets",
);
for (const file of [
  "assets/Matteo-Ercolino-CV.pdf",
  "assets/fonts/source-serif-4.woff2",
  "assets/social-preview.png",
])
  assert.ok((await stat(resolve(output, file))).size > 1000);
console.log(
  `PASS: ${htmlFiles.length} pages; ${links} local links/assets; EN/IT full CV coverage, metadata, anchors, JSON-LD, HTML privacy and legacy-asset checks.`,
);
