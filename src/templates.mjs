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

function profile(p, u) {
  return `<aside class="profile" aria-label="${u.profileContact}" id="contact"><h1>Matteo<br> Ercolino<span>.</span></h1><p class="profile-role">${p.role}</p><p class="profile-affiliation">${p.institution}<br><a href="${p.links.lab}">LabGIS</a> · ${u.country}</p><a class="profile-email" href="mailto:${p.email}">${p.email}</a><div class="social-links"><a href="${p.links.github}">GitHub</a><a href="${p.links.linkedin}">LinkedIn</a><a href="${p.links.orcid}">ORCID</a></div>${link(cvURL, u.downloadCV, true)}<img class="spatial-signature" src="/assets/spatial-study-640.webp" alt="" width="640" height="640" decoding="async"><nav class="profile-nav" aria-label="${u.moreSections}"><a href="#education" data-nav="education">${u.education}</a><a href="#teaching" data-nav="teaching">${u.teaching}</a><a href="#skills" data-nav="skills">${u.skills}</a><a href="#service" data-nav="service">${u.service}</a><a href="#beyond" data-nav="beyond">${u.beyond}</a></nav></aside>`;
}

function publications(p, u) {
  return p.publications
    .map(
      (pub) =>
        `<article class="publication" id="${pub.id}"><p class="pub-year mono">${esc(pub.date)}<span>${pub.type}</span></p><div class="pub-body"><h3><a href="https://doi.org/${pub.doi}">${esc(pub.title)}</a></h3><p class="pub-authors">${esc(pub.authors).replace("Matteo Ercolino", "<strong>Matteo Ercolino</strong>")}</p><p class="pub-venue">${esc(pub.venue)}</p><div class="citation-links"><a href="https://doi.org/${pub.doi}" aria-label="${u.read} ${esc(pub.title)}">${u.paper} ${arrow()}</a></div><details class="bibtex"><summary>BibTeX</summary><pre id="bib-${pub.id}"><code>${esc(pub.bibtex)}</code></pre></details></div></article>`,
    )
    .join("");
}

function workEntry(item, u) {
  const title = item.id === "carta-natura" ? u.cartaTitle : item.title;
  return `<article class="entry" id="${item.id}"><div class="entry-head"><h3>${esc(title)}</h3><p class="date mono">${esc(item.period)}</p></div><p class="entry-role">${esc(item.role)}${item.institution ? `<span class="institution">${esc(item.institution)}</span>` : ""}</p><p>${esc(item.description)}</p>${item.note ? `<p class="entry-note">${esc(item.note)}</p>` : ""}${item.technologies.length ? `<p class="tools"><span>${u.technologies}</span> ${item.technologies.map(esc).join(" · ")}</p>` : ""}${item.links.length ? `<div class="entry-links">${item.links.map((l) => link(l.url, l.label)).join("")}</div>` : ""}</article>`;
}

function education(p) {
  return p.education
    .map(
      (e) =>
        `<article class="entry"><div class="entry-head"><h3>${e.title}</h3><p class="date mono">${e.period}</p></div><p class="entry-role">${esc(e.institution)}</p><p>${esc(e.description)}</p></article>`,
    )
    .join("");
}

function home(p, u) {
  const experiences = p.work.filter((w) =>
    ["inmediarsi", "class"].includes(w.id),
  );
  const projects = p.work.filter(
    (w) => !["inmediarsi", "class"].includes(w.id),
  );
  return `<main id="main" class="layout">${profile(p, u)}<div class="reading-column">
  <section class="about content-section" id="about" aria-labelledby="about-title" data-section><h2 id="about-title">${u.aboutMe}</h2>${p.about.map((s) => `<p>${esc(s)}</p>`).join("")}<h3 class="interests-title">${u.interests}</h3><ul class="interest-list">${p.interests.map((s) => `<li>${esc(s)}</li>`).join("")}</ul><p class="research-context">${u.at} <a href="${p.links.lab}">LabGIS</a>, ${u.supervised} <a href="${p.links.supervisor}">${u.supervisorName}</a>.</p></section>
  <section class="content-section" id="publications" aria-labelledby="publications-title" data-section><div class="section-heading"><h2 id="publications-title">${u.publications}</h2>${link("/assets/matteo-ercolino-publications.bib", "BibTeX", true)}</div>${publications(p, u)}</section>
  <section class="content-section" id="experience" aria-labelledby="experience-title" data-section><h2 id="experience-title">${u.experience}</h2>${experiences.map((item) => workEntry(item, u)).join("")}</section>
  <section class="content-section" id="projects" aria-labelledby="projects-title" data-section><h2 id="projects-title">${u.projects}</h2>${projects.map((item) => workEntry(item, u)).join("")}</section>
  <section class="content-section" id="teaching" aria-labelledby="teaching-title" data-section><h2 id="teaching-title">${u.teaching}</h2><article class="entry"><div class="entry-head"><h3>${p.teaching.title}</h3><p class="date mono">${p.teaching.period}</p></div><p class="entry-role">${p.teaching.institution}</p><p>${p.teaching.description}</p></article></section>
  <section class="content-section" id="education" aria-labelledby="education-title" data-section><h2 id="education-title">${u.education}</h2>${education(p)}</section>
  <section class="content-section" id="skills" aria-labelledby="skills-title" data-section><h2 id="skills-title">${u.skillsLanguages}</h2><h3 class="subsection-title">${u.technical}</h3><p class="source-note">${u.sourceNote}</p><dl class="skills-list">${p.technicalSkills.map((s) => `<div><dt>${esc(s.area)}</dt><dd>${s.details.map((d) => `<p>${esc(d)}</p>`).join("")}</dd></div>`).join("")}</dl><h3 class="subsection-title">${u.languages}</h3><dl class="skills-list">${p.languagesDetailed.map((l) => `<div><dt>${l.name}</dt><dd>${esc(l.description)}</dd></div>`).join("")}</dl><h3 class="subsection-title">${u.professional}</h3><dl class="skills-list professional-skills">${p.professionalSkills.map((s) => `<div><dt>${s.name}</dt><dd>${esc(s.description)}</dd></div>`).join("")}</dl></section>
  <section class="content-section" id="service" aria-labelledby="service-title" data-section><h2 id="service-title">${u.academicService}</h2><h3 class="subsection-title">${u.peerReview}</h3><dl class="skills-list">${p.reviewing.map((r) => `<div><dt>${r.venue}</dt><dd>${r.description}</dd></div>`).join("")}</dl><h3 class="subsection-title">${u.membership}</h3>${p.memberships.map((m) => `<article class="entry"><div class="entry-head"><h3><a href="${m.url}">${m.name}</a></h3><p class="date mono">${m.period}</p></div><p>${m.description}</p></article>`).join("")}</section>
  <section class="content-section" id="beyond" aria-labelledby="beyond-title" data-section><h2 id="beyond-title">${u.beyond}</h2>${p.activities.map((a) => `<article class="entry"><div class="entry-head"><h3>${a.title}</h3>${a.period ? `<p class="date mono">${a.period}</p>` : ""}</div><p>${a.description}</p></article>`).join("")}</section><p class="closing-contact">${u.contact}: <a href="mailto:${p.email}">${p.email}</a>.</p></div></main><footer class="site-footer"><span>Matteo Ercolino · ${u.footer}</span><a href="#top">${u.top} ${arrow("up")}</a></footer>`;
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
      ? `<main id="main" class="simple-page"><p class="mono">404</p><h1>${u.notFound}</h1><p>${u.notFoundText}</p>${link(base, u.home)}</main>`
      : home(p, u);
  return `<!doctype html><html lang="${lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#f2f3ed"><title>${title}</title><meta name="description" content="${description}">${redirected ? `<meta http-equiv="refresh" content="0;url=/#${target}"><meta name="robots" content="noindex">` : page === "notfound" ? '<meta name="robots" content="noindex">' : ""}<link rel="canonical" href="${p.site}${base}"><link rel="alternate" hreflang="en" href="${p.site}/"><link rel="alternate" hreflang="it" href="${p.site}/it/"><link rel="alternate" hreflang="x-default" href="${p.site}/"><meta property="og:locale" content="${lang === "it" ? "it_IT" : "en_GB"}"><meta property="og:locale:alternate" content="${lang === "it" ? "en_GB" : "it_IT"}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${p.site}${base}"><meta property="og:image" content="${p.site}/assets/social-preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${u.pageTitle}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${p.site}/assets/social-preview.png"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"><link rel="preload" href="/assets/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin><script src="/assets/theme.js"></script><link rel="stylesheet" href="/assets/site.css"><script type="application/ld+json">${JSON.stringify(structured).replaceAll("<", "\\u003c")}</script><script src="/assets/site.js" defer></script></head><body>${header(lang, u)}${body}</body></html>`;
}
