# Matteo Ercolino — Research & Software

A compact, bilingual academic website, rebuilt from a blank page. A persistent profile sits beside one continuous reading column. All professional CV entries are included: research interests, publications, experience, projects, teaching, education, technical and professional skills, languages, reviewing, membership, community activities and music.

The visual identity uses cool ivory, forest green and burnt orange, Space Grotesk and IBM Plex Mono, with one small architectural study. The structure takes its cue from [comarios.com](https://www.comarios.com/), as requested; its content and assets are not reused.

## Run locally

Requires Node.js 22 or later. No npm dependencies are needed.

```sh
npm run dev
```

Open [localhost:4174](http://localhost:4174). Changes in `src/` and `content/` trigger a rebuild; refresh the browser to see them. To use another port: `PORT=4180 npm run dev`.

```sh
npm run build
npm run check
npm run preview
```

`check` builds the site and checks every local link and anchor, metadata, JSON-LD, unique IDs, asset references, absence of legacy assets and full coverage of the CV content model.

## Languages

The English version is at `/`; the Italian version is at `/it/`. Visitors switch with the visible EN/IT links, which preserve the current section when JavaScript is available. Both are complete static HTML pages with their own canonical URL, language metadata and reciprocal hreflang links.

Paper and thesis titles remain in their original language. The downloadable CV is the original English attachment in both versions.

## Edit content

`content/profile.json` is the single content source. It was transcribed from the research CV supplied by Matteo on 27 November 2026. Research interests also incorporate his explicit brief, including agents and XAI. No biographical information comes from the former website.

- `work`: all professional experiences and all three projects. The `id` determines whether an item appears under Experience or Projects.
- `publications`: full author order, venue, month/year, DOI and BibTeX.
- `education`, `teaching`: complete CV entries, including grades and thesis titles.
- `technicalSkills`, `professionalSkills`, `languagesDetailed`: all categories and qualifications from the CV.
- `reviewing`, `memberships`, `activities`: all remaining professional and extracurricular entries.

Dates, proficiency levels and usage figures are snapshots from the November 2026 CV. Update them deliberately. Carta Natura has no public URL in the supplied CV, so its entry does not invent a link.

Italian text lives in `content/it.json`, as an overlay on the shared source: common links, identifiers, technologies and bibliographic records are not duplicated. Keep translation arrays in the same order and length as the source; the build validates their alignment. UI labels are in `src/i18n.mjs`.

Edit layout in `src/templates.mjs`, styling in `src/site.css`, and optional interaction in `src/site.js`. Generated HTML and `assets/site.css` / `assets/site.js` are overwritten by the build; edit their source instead.

## Original CV download

`assets/Matteo-Ercolino-CV.pdf` is downloaded directly from Matteo’s Overleaf project. Only the three colour definitions were changed to match the site: burnt orange (179,66,37), forest green (24,61,50) and pale ivory (242,243,237). Text, typography and layout were left unchanged. Both pages’ extracted text was verified identical to the supplied original.
To update it, copy the new original PDF to that path and run `npm run build`. There is no PDF generator or PDF-generation dependency. Personal contact details from the attachment are not transcribed onto the web page.

## GitHub Pages

The canonical origin remains `https://matthew-2000.github.io`. No custom domain file was present.

The build writes both a ready-to-publish `dist/` and generated files at the repository root. This preserves compatibility with a GitHub Pages branch/root publishing source. Commit the regenerated HTML, CSS, JS and public assets alongside their sources. Alternatively, publish the contents of `dist/` through an existing deployment pipeline. `.nojekyll` allows direct static publication.

The former `/publications/` and `/cv/` URLs redirect to the relevant sections of the single page. A standalone `404.html` handles missing URLs. The sitemap contains both language versions, not redirect pages.

See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) for publishing sources and static hosting.

## Accessibility and assets

Both language versions, navigation, links, downloads and BibTeX disclosures work without JavaScript. JavaScript adds active navigation and preserves the current section when switching language. BibTeX references are readable, selectable and downloadable through native browser controls. There is no client-side router, tracking, cookie banner or remote font request.

Keyboard focus is visible and a skip link reaches the main content. Native anchor navigation is immediate. Link motion respects [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion). Section tracking uses [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API).

- `assets/spatial-study-640.webp`: AI-generated abstract editorial artwork, not a research output or data visualization; 14 KB.
- `assets/fonts/`: locally hosted font subsets with their OFL licenses.
- `assets/favicon.svg`: source for the PNG favicon and touch icon.
- `assets/social-preview.svg`: editable source for the 1200 × 630 PNG social preview.
- `assets/matteo-ercolino-publications.bib`: generated from the publication records.

Bibliographic identifiers were checked against the publisher and Crossref. LabGIS, the supervisor page, ORCID, GitHub, AMFM, InMediArSI and the app-store URLs returned successful HTTP responses. LinkedIn does not support the automated HEAD check; its URL is preserved exactly from the CV.

### Artwork provenance

The production artwork is `assets/spatial-study-640.webp`. It was created with the built-in ImageGen tool, using the initial visual concept as a reference, then resized and encoded as WebP. It is abstract editorial artwork, not a representation of an actual research result.

Production asset prompt:

> Use case: precise-object-edit. Edit the reference website screenshot into a standalone production hero ASSET ONLY. Keep precisely the elegant architectural sculpture of intersecting planes shown on the right of the reference: orange vertical plane with square aperture, sage green vertical plane with square aperture, orange horizontal plane and pale off-white lower horizontal plane with apertures, translucent upper horizontal sheet. Keep same material, proportions, warm soft light, precise perspective and grounded contact shadow. Remove ALL website text, logo, navigation, rules and UI. Recompose sculpture centered in square image with sculpture at 85% width and 86% height, on seamless absolutely uniform cool pale ivory background #f2f3ed, no visible horizon or vignette, no background texture; soft contact shadow near base only. Preserve the sculpture as a coherent real studio model made from coloured architectural board with thin subtle texture. No extra objects, no lettering, no diagrams. This is abstract editorial art, not a scientific visualization. Resolution at least 1536 square.

## Colour theme

The header icon offers System / Light / Dark (Automatico / Chiaro / Scuro). System is the default and follows live device preference changes. Explicit choices persist in localStorage across language changes and visits. Choosing System removes the override. A small pre-paint script prevents theme flashing; without JavaScript, CSS still follows the system preference. Print styles remain light.
