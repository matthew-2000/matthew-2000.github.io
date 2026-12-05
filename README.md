# Matteo Ercolino — Research & Software

A compact, bilingual academic website, rebuilt from a blank page. A persistent profile sits beside one continuous reading column. All professional CV entries are included: research interests, publications, experience, projects, teaching, education, technical and professional skills, languages, reviewing, membership, community activities and music.

The visual direction is a research notebook with a cartographic signature. Body text is set in Source Serif 4 in a reading column of about 680px; Space Grotesk is used only for labels, dates and navigation. Dates sit in a left margin, sections are numbered like a map legend, and a numbered contents list follows the reader. The hero carries generated topographic contour lines marking Fisciano (40°46′N 14°47′E), home of LabGIS. The palette is warm ivory, forest green and terracotta, with a matching dark theme.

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

- `src/contours.mjs`: decorative contour-line SVG, generated by `node scripts/contours.mjs > src/contours.mjs`. It is not real terrain data.
- `assets/fonts/`: locally hosted font subsets with their OFL licenses.
- `assets/favicon.svg`: source for the PNG favicon and touch icon.
- `assets/social-preview.svg`: editable source for the 1200 × 630 PNG social preview.
- `assets/matteo-ercolino-publications.bib`: generated from the publication records.

Bibliographic identifiers were checked against the publisher and Crossref. LabGIS, the supervisor page, ORCID, GitHub, AMFM, InMediArSI and the app-store URLs returned successful HTTP responses. LinkedIn does not support the automated HEAD check; its URL is preserved exactly from the CV.

## Colour theme

The header icon offers System / Light / Dark (Automatico / Chiaro / Scuro). System is the default and follows live device preference changes. Explicit choices persist in localStorage across language changes and visits. Choosing System removes the override. A small pre-paint script prevents theme flashing; without JavaScript, CSS still follows the system preference. Print styles remain light.
