# Academic Dossier — implementation and design QA

final result: passed

## Visual truth and comparison evidence

- Selected direction: B, Academic Dossier.
- Source: `/Users/matteoercolino/.codex/visualizations/2026/10/30/01a18d62-7b61-7fa2-bb27-690024e29e84/direction-dossier.png` (1435 × 1096 raster).
- Production preview: http://127.0.0.1:4173/ (Vite production build, not only dev).
- Final desktop capture: `/Users/matteoercolino/.codex/visualizations/2026/10/30/01a18d62-7b61-7fa2-bb27-690024e29e84/implementation/home-desktop.jpg` (1425 × 1089 screenshot, 1440 × 1100 CSS viewport, DPR 1).
- Both images were opened together in the same comparison input after the final adjustment. The screenshot API's scrollbar/edge crop makes the captures slightly smaller than the CSS viewport; compare aligned regions rather than treating that crop as drift.
- State: home at top, white theme, menu in desktop rail, all fonts and three illustrations loaded. Full-view comparison covers both the major composition and legible 1× text. Additional focused crops were unnecessary: titles, author list, links, captions, and profile navigation were readable in the originals.
- Evidence gallery: http://127.0.0.1:5174/implementation/ (six desktop/mobile views, full-page captures and the source beside the implementation).

## Comparison history and fixes

1. Initial capture `implementation/home-desktop-v1.jpg`: P2 vertical drift in hero/identity rail, long one-line bibliographic title, oversized source-image/font payload, potential concatenated identity words on mobile.
2. `implementation/home-desktop-v2.jpg`: compacted hero leading, bounded publication title measure, GitHub alongside ORCID, compact PDF action; added literal spaces around responsive line breaks. Self-hosted WOFF2 and optimized WebP assets replaced large TTF/PNG outputs.
3. The first recheck still showed project disclosures pushing the trajectory below the intended composition. Removed those controls from the two featured summaries; kept all six complete project descriptions and contexts in the project notes section. Final `home-desktop.jpg` was captured and compared again. No actionable P0/P1/P2 visual findings remain.

## Required fidelity surfaces

- Typography: Instrument Serif for editorial headings and Source Sans 3 for body/interface, with local fallbacks. The type rhythm, two-line hero, prominent identity, and bibliographic hierarchy follow the raster reference. Small differences in generated reference letterforms/wrapping are P3, not a broken layout.
- Spacing/layout: 300px identity rail on wide desktop; 250px on compact desktop; single compact header below 1000px. Hero, selected publication, paired projects and trajectory remain in the intended order. Short-desktop styling keeps all navigation visible (tested at 1024 × 800).
- Colors: white, ink #202526, secondary #555963, burgundy #86283d. Calculated contrast on white: 15.51:1, 7.01:1, 8.81:1 respectively; accent on the soft illustration background: 7.94:1. Decorative separators are not information-bearing controls.
- Images: three independently generated conceptual raster illustrations follow the target's fine gray/burgundy geometry. They are labeled conceptual, use empty decorative alt text with descriptive captions, and make no claim to be real system screenshots or experimental results. WebP payload totals approximately 50 KB. All loaded in the rendered home.
- Copy/content: verified English profile and project/publication metadata retained; no new research outcomes or qualifications. The theme label became “Research profile”; no artificial live date. GitHub remains available. The thesis remains distinct from journal/conference papers. Original PDFs and content URLs preserved.

## Functional and accessibility verification

- Production build passes; JavaScript syntax checks and `git diff --check` pass.
- Content generation is idempotent. All project descriptions/contexts and publication titles remain present. Internal href/src targets and section anchors checked; one h1 and unique IDs on each route. Both PDFs match HEAD byte for byte.
- Home, publications, CV rendered on desktop and mobile. Additional 320px reflow checks on all three routes showed no horizontal overflow; visual checks also at 768px and 1024px.
- Keyboard: Enter opens the mobile menu; Escape closes it and restores a visible 2px focus ring. Skip link transfers focus to `main-content`. CV Education anchor scrolls to its section.
- Search `2026` gives one paper, unknown query gives zero/empty state; Thesis filter gives the thesis; reset gives all three records.
- Citation button opens BibTeX; Copy BibTeX writes the actual citation to the clipboard and shows “Copied”. Native PDF download completed from the CV page.
- Static fallback: a separate copy of the production HTML with scripts removed was opened in the same browser. All three publication records and wide archive layout remained readable; on mobile the navigation remained visible without the JS menu dependency. Final home retained all six complete project notes with zero scripts.
- Motion: normal runtime has zero elements with active animation/nonzero transition duration and `scroll-behavior: auto`. The reduced-motion CSS rule also disables animation/transition/smooth scrolling. The OS preference was not changed; motion is absent in either case.
- Browser console: no page errors observed on the tested production routes.
- External link checks saved in `implementation/link-checks.json`: all checked content/profile/store destinations returned 200 except the ACM DOI (403). That existing DOI was preserved; the 403 does not establish a broken link.

## Expected differences and remaining limits

- Plain text profile links replace decorative icons; GitHub is retained from the original site. Semantic linked chronology replaces the mock's drawn arrow, keeping the information available without animation or graphics.
- Mobile prioritizes identity and direct publication/PDF actions; the decorative hero image is omitted. Project illustrations remain available lower down.
- Minor letterform, illustration-line and wrapping differences from the AI raster reference remain P3. No user study or screen-reader certification was performed; this is not a complete WCAG conformance claim.
- Font licenses are included in assets/fonts. No deployment, push, or commit was performed.

## Implementation checklist

- [x] Extend B to all three existing routes.
- [x] Preserve verified content, PDFs, URLs, static HTML, and JSON generation.
- [x] Optimize and self-host fonts and illustrations.
- [x] Correct substantive visual drift and inspect final captures.
- [x] Verify production behavior, mobile, keyboard, links, static fallback and motion.
- [x] Keep the finished site available locally.

## Final user-requested correction

On 30 October 2026 the user supplied the direct ACM landing URL and explicitly authorized commit and push. Updated the conference DOI action and BibTeX URL in data/publications.json to https://dl.acm.org/doi/abs/10.1145/3609987.3610110, retaining the DOI identifier. Regenerated the archive, CV and publication-data module; the publisher URL was also added to the record’s sources. The automated reader also returned 403 for the direct ACM URL; this does not establish that the URL is invalid. The user-supplied URL is used unchanged.
