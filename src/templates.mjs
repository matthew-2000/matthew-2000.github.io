import { contours } from "./contours.mjs";

const esc = (value = "") =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const arrow = (direction = "") =>
  `<svg class="arrow ${direction}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>`;
const mark = `<svg class="mark" viewBox="0 0 38 32" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M12 3H4v26h8M26 3h8v26h-8"/></svg>`;
const link = (url, label, download = false) =>
  `<a class="text-link" href="${esc(url)}"${download ? ` download="${url.endsWith(".pdf") ? "Matteo_Ercolino_CV_En_Research.pdf" : esc(url.split("/").pop())}"` : ""}>${esc(label)} ${arrow(download ? "down" : "")}</a>`;
const cvURL = "/assets/Matteo-Ercolino-CV.pdf";

function header(lang, u) {
  const base = lang === "it" ? "/it/" : "/";
  const nav = [
    ["about", u.about],
    ["publications", u.publications],
    ["experience", u.experience],
    ["projects", u.projects],
  ];
  return `<a class="skip-link" href="#main">${u.skip}</a><header class="site-header" id="top"><div class="header-inner"><a class="brand" href="${base}" aria-label="${u.homeLabel}">${mark}<span>Matteo Ercolino</span></a><nav class="main-nav" aria-label="${u.navigation}">${nav.map(([id, label]) => `<a href="${base}#${id}" data-nav="${id}">${label}</a>`).join("")}<a class="nav-cv" href="${cvURL}" download="Matteo_Ercolino_CV_En_Research.pdf">CV ${arrow("down")}</a></nav><div class="header-controls"><nav class="language-switch" aria-label="${u.language}"><a href="/" lang="en" hreflang="en" aria-label="English" data-language${lang === "en" ? ' aria-current="page"' : ""}>EN</a><a href="/it/" lang="it" hreflang="it" aria-label="Italiano" data-language${lang === "it" ? ' aria-current="page"' : ""}>IT</a></nav><details class="theme-menu"><summary aria-label="${u.themeLabel}" title="${u.themeLabel}"><svg class="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20.2 15.4A8.7 8.7 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z"/></svg><svg class="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg></summary><div class="theme-options" role="group" aria-label="${u.themeLabel}"><button type="button" aria-label="${u.themeAuto}" data-theme-choice="auto" aria-pressed="true">${u.themeAuto}</button><button type="button" aria-label="${u.themeLight}" data-theme-choice="light" aria-pressed="false">${u.themeLight}</button><button type="button" aria-label="${u.themeDark}" data-theme-choice="dark" aria-pressed="false">${u.themeDark}</button></div></details></div></div></header>`;
}

const sections = (u) => [
  ["about", u.about],
  ["publications", u.publications],
  ["experience", u.experience],
  ["projects", u.projects],
  ["teaching", u.teaching],
  ["education", u.education],
  ["skills", u.skills],
  ["service", u.service],
  ["beyond", u.beyond],
];
const num = (i) => String(i + 1).padStart(2, "0");

function hero(p, u) {
  return `<header class="hero" id="contact" aria-label="${u.profileContact}"><div class="hero-text"><h1>Matteo Ercolino</h1><p class="hero-role">${p.role}</p><p class="hero-affiliation">${p.institution} · <a href="${p.links.lab}">LabGIS</a> · ${u.country}</p><ul class="hero-links"><li><a href="mailto:${p.email}">${p.email}</a></li><li><a href="${p.links.github}">GitHub</a></li><li><a href="${p.links.linkedin}">LinkedIn</a></li><li><a href="${p.links.orcid}">ORCID</a></li><li>${link(cvURL, u.downloadCV, true)}</li></ul></div><div class="hero-map" aria-hidden="true">${contours}<p class="coordinates">40°46′N 14°47′E<span>Fisciano, SA</span></p></div></header>`;
}

function contents(u) {
  return `<nav class="contents" aria-label="${u.contents}"><p class="contents-title">${u.contents}</p><ol>${sections(u)
    .map(([id, label], i) => `<li><a href="#${id}" data-nav="${id}"><span>${num(i)}</span>${label}</a></li>`)
    .join("")}</ol></nav>`;
}

const heading = (id, title, u, extra = "") => {
  const i = sections(u).findIndex(([s]) => s === id);
  return `<div class="section-heading"><span class="section-num" aria-hidden="true">${num(i)}</span><h2 id="${id}-title">${title}</h2>${extra}</div>`;
};

function publications(p, u) {
  return p.publications
    .map(
      (pub) =>
        `<article class="publication row" id="${pub.id}"><p class="meta">${esc(pub.date)}<span>${pub.type}</span></p><div class="row-body"><h3><a href="https://doi.org/${pub.doi}">${esc(pub.title)}</a></h3><p class="pub-authors">${esc(pub.authors).replace("Matteo Ercolino", "<strong>Matteo Ercolino</strong>")}</p><p class="pub-venue">${esc(pub.venue)}</p><div class="pub-links"><a href="https://doi.org/${pub.doi}" aria-label="${u.read} ${esc(pub.title)}">${u.paper} ${arrow()}</a><details class="bibtex"><summary>BibTeX</summary><pre id="bib-${pub.id}"><code>${esc(pub.bibtex)}</code></pre></details></div></div></article>`,
    )
    .join("");
}

const row = (period, body, id = "") =>
  `<article class="entry row"${id ? ` id="${id}"` : ""}>${period ? `<p class="meta">${esc(period)}</p>` : `<span class="meta"></span>`}<div class="row-body">${body}</div></article>`;

function workEntry(item, u) {
  const title = item.id === "carta-natura" ? u.cartaTitle : item.title;
  return row(
    item.period,
    `<h3>${esc(title)}</h3><p class="entry-role">${esc(item.role)}${item.institution ? `<span class="institution">${esc(item.institution)}</span>` : ""}</p><p>${esc(item.description)}</p>${item.note ? `<p class="entry-note">${esc(item.note)}</p>` : ""}${item.technologies.length ? `<p class="tools"><span>${u.technologies}</span> ${item.technologies.map(esc).join(" · ")}</p>` : ""}${item.links.length ? `<div class="entry-links">${item.links.map((l) => link(l.url, l.label)).join("")}</div>` : ""}`,
    item.id,
  );
}

function education(p) {
  return p.education
    .map((e) =>
      row(
        e.period,
        `<h3>${e.title}</h3><p class="entry-role">${esc(e.institution)}</p><p>${esc(e.description)}</p>`,
      ),
    )
    .join("");
}

const list = (items, cls = "") =>
  `<dl class="skills-list${cls}">${items.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join("")}</dl>`;

function home(p, u) {
  const experiences = p.work.filter((w) =>
    ["inmediarsi", "class"].includes(w.id),
  );
  const projects = p.work.filter(
    (w) => !["inmediarsi", "class"].includes(w.id),
  );
  const section = (id, title, inner, extra = "") =>
    `<section class="content-section" id="${id}" aria-labelledby="${id}-title" data-section>${heading(id, title, u, extra)}${inner}</section>`;
  return `<main id="main">${hero(p, u)}<div class="layout">${contents(u)}<div class="reading-column">
  ${section("about", u.aboutMe, `<div class="prose">${p.about.map((s) => `<p>${esc(s)}</p>`).join("")}<h3 class="subsection-title">${u.interests}</h3><ul class="interest-list">${p.interests.map((s) => `<li>${esc(s)}</li>`).join("")}</ul><p class="research-context">${u.at} <a href="${p.links.lab}">LabGIS</a>, ${u.supervised} <a href="${p.links.supervisor}">${u.supervisorName}</a>.</p></div>`)}
  ${section("publications", u.publications, publications(p, u), link("/assets/matteo-ercolino-publications.bib", "BibTeX", true))}
  ${section("experience", u.experience, experiences.map((item) => workEntry(item, u)).join(""))}
  ${section("projects", u.projects, projects.map((item) => workEntry(item, u)).join(""))}
  ${section("teaching", u.teaching, row(p.teaching.period, `<h3>${p.teaching.title}</h3><p class="entry-role">${p.teaching.institution}</p><p>${p.teaching.description}</p>`))}
  ${section("education", u.education, education(p))}
  ${section("skills", u.skillsLanguages, `<div class="prose"><h3 class="subsection-title">${u.technical}</h3><p class="source-note">${u.sourceNote}</p>${list(p.technicalSkills.map((s) => [esc(s.area), s.details.map((d) => `<p>${esc(d)}</p>`).join("")]))}<h3 class="subsection-title">${u.languages}</h3>${list(p.languagesDetailed.map((l) => [l.name, esc(l.description)]))}<h3 class="subsection-title">${u.professional}</h3>${list(p.professionalSkills.map((s) => [s.name, esc(s.description)]))}</div>`)}
  ${section("service", u.academicService, `<div class="prose"><h3 class="subsection-title">${u.peerReview}</h3>${list(p.reviewing.map((r) => [r.venue, r.description]))}<h3 class="subsection-title">${u.membership}</h3></div>${p.memberships.map((m) => row(m.period, `<h3><a href="${m.url}">${m.name}</a></h3><p>${m.description}</p>`)).join("")}`)}
  ${section("beyond", u.beyond, p.activities.map((a) => row(a.period, `<h3>${a.title}</h3><p>${a.description}</p>`)).join(""))}
  <p class="closing-contact">${u.contact}: <a href="mailto:${p.email}">${p.email}</a></p></div></div></main><footer class="site-footer"><span>Matteo Ercolino · ${u.footer}</span><a href="#top">${u.top} ${arrow("up")}</a></footer>`;
}

export function render(p, page = "home", lang = "en", u) {
  const base = lang === "it" ? "/it/" : "/";
  const redirected = page === "publications" || page === "cv";
  const target = page === "publications" ? "publications" : "education";
  const title =
    page === "notfound" ? `${u.notFound} — Matteo Ercolino` : u.pageTitle;
  const description = u.description;
  const structured = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    url: p.site,
    jobTitle: p.role,
    affiliation: { "@type": "CollegeOrUniversity", name: p.institution },
    sameAs: [p.links.github, p.links.linkedin, p.links.orcid],
    knowsAbout: [
      "Artificial intelligence",
      "Urban digital twins",
      "GeoAI",
      "Human–Computer Interaction",
      "Human–AI Interaction",
      "Extended Reality",
    ],
  };
  const body = redirected
    ? `<main id="main" class="simple-page"><h1>${page === "publications" ? "Publications" : "Curriculum vitae"}</h1><p>${link("/#" + target, "Continue to " + (page === "publications" ? "publications" : "background"))}</p><p>${link(cvURL, u.downloadCV, true)}</p></main>`
    : page === "notfound"
      ? `<main id="main" class="simple-page"><p class="eyebrow">404</p><h1>${u.notFound}</h1><p>${u.notFoundText}</p>${link(base, u.home)}</main>`
      : home(p, u);
  return `<!doctype html><html lang="${lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#f5f3ec"><title>${title}</title><meta name="description" content="${description}">${redirected ? `<meta http-equiv="refresh" content="0;url=/#${target}"><meta name="robots" content="noindex">` : page === "notfound" ? '<meta name="robots" content="noindex">' : ""}<link rel="canonical" href="${p.site}${base}"><link rel="alternate" hreflang="en" href="${p.site}/"><link rel="alternate" hreflang="it" href="${p.site}/it/"><link rel="alternate" hreflang="x-default" href="${p.site}/"><meta property="og:locale" content="${lang === "it" ? "it_IT" : "en_GB"}"><meta property="og:locale:alternate" content="${lang === "it" ? "en_GB" : "it_IT"}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${p.site}${base}"><meta property="og:image" content="${p.site}/assets/social-preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${u.pageTitle}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${p.site}/assets/social-preview.png"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"><link rel="preload" href="/assets/fonts/source-serif-4.woff2" as="font" type="font/woff2" crossorigin><script src="/assets/theme.js"></script><link rel="stylesheet" href="/assets/site.css"><script type="application/ld+json">${JSON.stringify(structured).replaceAll("<", "\\u003c")}</script><script src="/assets/site.js" defer></script></head><body>${header(lang, u)}${body}</body></html>`;
}
