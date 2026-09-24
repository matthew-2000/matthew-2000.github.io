# Matteo Ercolino — personal research website

A static, English-language academic site built with semantic HTML, CSS, and a small amount of JavaScript. Vite bundles three routes: `/`, `/publications/`, and `/cv/`.

## Development

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Deploy the contents of `dist/`. The build includes the PDFs and SVG assets, robots.txt, and sitemap.xml. The former Forum dei Giovani page and its assets have been removed.

## Updating content

- `data/research-story.json`: research interests.
- `data/publications.json`: publications and thesis, with explicit type and year. Optional `abstract` and verified `bibtex` enable the archive’s Details control.
- `data/projects.json`: selected research/development projects and links.
- `data/cv.json`: education, research/development, teaching, and technical skills.
- `index.html`: introduction, background, contact, and profile links.

Run `npm run content` after editing JSON. This regenerates only the `generated:` blocks in the three HTML files, preserving hand-written content around them. It also generates `scripts/publication-data.js`, so publication filtering works both in the Vite build and when GitHub Pages serves the repository directly. It also runs automatically before development and production builds. During an existing dev session, rerun it after changing JSON. Commit the updated HTML along with the data. Content remains readable and navigation works without JavaScript; publication search and type filters are progressive enhancements.

## Content to complete

- Publication metadata was verified on 22 September 2026 against Springer, the CHIGREECE conference website, and Crossref. The record includes the 2026 journal article, the 2025 MSc thesis, and the 2023 conference paper. Both papers have complete ordered author lists and BibTeX generated from verified metadata; source URLs are stored per record in `data/publications.json`. Google Scholar was inaccessible to the web reader, so the records were checked against publisher and institutional sources.
- The new article: https://link.springer.com/article/10.1007/s12652-026-05125-z (also https://www.iris.unisa.it/handle/11386/4959415).
- The conference paper: https://chigreece.gr/2023/program/list-of-papers/21/.
- Add project demo/repository links, screenshots, or newer publications only when available and verified. No project URLs or research results have been inferred.
- The downloadable CV was supplied on 24 September 2026. Its institutional email, InMediArSI end date, VRCLASS experience, technical skills, and selected projects are reflected on the site. The PDF is in Italian, as labeled on the download link. CampUs figures are explicitly dated to the supplied CV; its Android/iOS label has no embedded URL, so no store links are inferred.

## Design and accessibility

Research and publications precede projects and background. The academic site uses English consistently. Layouts adapt to mobile, navigation supports keyboard use and Escape, content has visible focus states, motion respects reduced-motion settings, and the CV includes a print stylesheet.

Metadata and sitemap use `https://matthew-2000.github.io`; update these if the canonical domain changes.
