const esc = (value = "") =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const arrow = (direction = "") =>
  `<svg class="arrow ${direction}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg>`;
const link = (url, label, download = false, cls = "text-link") =>
  `<a class="${cls}" href="${esc(url)}"${download ? ` download="${url.endsWith(".pdf") ? "Matteo_Ercolino_CV_En_Research.pdf" : esc(url.split("/").pop())}"` : ""}>${esc(label)} ${arrow(download ? "down" : "")}</a>`;
const cvURL = "/assets/Matteo-Ercolino-CV.pdf";
const cvDownload = 'download="Matteo_Ercolino_CV_En_Research.pdf"';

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

function header(lang, u) {
  const base = lang === "it" ? "/it/" : "/";
  const primary = sections(u).slice(0, 4);
  const navLinks = (list) =>
    list
      .map(([id, label]) => `<a href="${base}#${id}" data-nav="${id}">${label}</a>`)
      .join("");
  return `<a class="skip-link" href="#main">${u.skip}</a><header class="site-header" id="top"><div class="progress" aria-hidden="true"></div><div class="header-inner"><a class="brand" href="${base}" aria-label="${u.homeLabel}"><span class="brand-dot" aria-hidden="true"></span><span>Matteo Ercolino</span></a><nav class="main-nav" aria-label="${u.navigation}">${navLinks(primary)}</nav><div class="header-controls"><a class="nav-cv" href="${cvURL}" ${cvDownload}>CV ${arrow("down")}</a><nav class="language-switch" aria-label="${u.language}"><a href="/" lang="en" hreflang="en" aria-label="English" data-language${lang === "en" ? ' aria-current="page"' : ""}>EN</a><a href="/it/" lang="it" hreflang="it" aria-label="Italiano" data-language${lang === "it" ? ' aria-current="page"' : ""}>IT</a></nav><details class="theme-menu"><summary aria-label="${u.themeLabel}" title="${u.themeLabel}"><svg class="theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20.2 15.4A8.7 8.7 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z"/></svg><svg class="theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg></summary><div class="theme-options" role="group" aria-label="${u.themeLabel}"><button type="button" aria-label="${u.themeAuto}" data-theme-choice="auto" aria-pressed="true">${u.themeAuto}</button><button type="button" aria-label="${u.themeLight}" data-theme-choice="light" aria-pressed="false">${u.themeLight}</button><button type="button" aria-label="${u.themeDark}" data-theme-choice="dark" aria-pressed="false">${u.themeDark}</button></div></details><details class="menu"><summary aria-label="${u.menu}"><span></span><span></span></summary><nav class="menu-panel" aria-label="${u.moreSections}">${navLinks(sections(u))}<a href="${cvURL}" ${cvDownload}>${u.downloadCV} ${arrow("down")}</a></nav></details></div></div></header>`;
}

function hero(p, u) {
  return `<section class="hero" id="contact" aria-label="${u.profileContact}"><div class="hero-text"><p class="badge reveal"><span class="pulse" aria-hidden="true"></span>${p.role} · ${p.institution}</p><p class="hello reveal">${u.hello}</p><h1 class="reveal"><span>Matteo</span> <span>Ercolino</span></h1><p class="tagline reveal">${u.workOn} <span class="rotator" data-words="${esc(JSON.stringify(p.interests))}">${esc(p.interests[0])}</span></p><div class="hero-actions reveal"><a class="button primary" href="mailto:${p.email}">${u.contact} ${arrow()}</a><a class="button" href="${cvURL}" ${cvDownload}>${u.downloadCV} ${arrow("down")}</a></div><ul class="socials reveal"><li><a href="mailto:${p.email}">${p.email}</a></li><li><a href="${p.links.github}">GitHub</a></li><li><a href="${p.links.linkedin}">LinkedIn</a></li><li><a href="${p.links.orcid}">ORCID</a></li></ul></div><div class="twin" aria-hidden="true"><canvas></canvas><span class="twin-tag">LabGIS · 40.77°N 14.79°E</span></div><a class="scroll-hint" href="#about" aria-hidden="true" tabindex="-1">${u.scroll}<span></span></a></section>`;
}

function marquee(p) {
  const items = p.interests.map((s) => `<li>${esc(s)}</li>`).join("");
  return `<div class="marquee"><ul class="marquee-track">${items}</ul><ul class="marquee-track" aria-hidden="true">${items}</ul></div>`;
}

const heading = (id, title, extra = "") =>
  `<div class="section-heading reveal"><h2 id="${id}-title">${title}</h2>${extra}</div>`;

const tags = (list) =>
  `<ul class="tags">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

function publications(p, u) {
  return `<ol class="pub-list">${p.publications
    .map(
      (pub) =>
        `<li class="publication reveal" id="${pub.id}"><div class="pub-meta"><span class="pub-year">${esc(pub.date.split(" ").pop())}</span><span>${esc(pub.date)}</span><span class="pill">${pub.type}</span>${pub.status === "submitted" ? `<span class="pill">${u.submitted}</span>` : ""}</div><div class="pub-body"><h3>${pub.doi ? `<a href="https://doi.org/${pub.doi}">${esc(pub.title)}</a>` : esc(pub.title)}</h3><p class="pub-authors">${esc(pub.authors).replace("Matteo Ercolino", "<strong>Matteo Ercolino</strong>")}</p><p class="pub-venue">${esc(pub.venue)}</p>${pub.note ? `<p>${esc(pub.note)}</p>` : ""}<div class="pub-links">${pub.doi ? `<a href="https://doi.org/${pub.doi}" aria-label="${u.read} ${esc(pub.title)}">${u.paper} ${arrow()}</a>` : ""}<details class="bibtex"><summary>BibTeX</summary><pre id="bib-${pub.id}"><code>${esc(pub.bibtex)}</code></pre></details></div></div></li>`,
    )
    .join("")}</ol>`;
}

function card(item, u, i) {
  const title = item.id === "carta-natura" ? u.cartaTitle : item.title;
  return `<article class="card tone-${(i % 4) + 1} reveal" id="${item.id}"><div class="card-top"><span class="pill">${esc(item.period)}</span></div><h3>${esc(title)}</h3><p class="card-role">${esc(item.role)}${item.institution ? `<span>${esc(item.institution)}</span>` : ""}</p><p class="card-text">${esc(item.description)}</p>${item.note ? `<p class="card-note">${esc(item.note)}</p>` : ""}${item.technologies.length ? `<p class="sr-only">${u.technologies}</p>${tags(item.technologies)}` : ""}${item.links.length ? `<div class="card-links">${item.links.map((l) => link(l.url, l.label)).join("")}</div>` : ""}</article>`;
}

const step = (period, body) =>
  `<li class="step reveal"><span class="step-date">${esc(period)}</span><div class="step-body">${body}</div></li>`;

function home(p, u) {
  const experiences = p.work.filter((w) =>
    ["inmediarsi", "class"].includes(w.id),
  );
  const projects = p.work.filter(
    (w) => !["inmediarsi", "class"].includes(w.id),
  );
  const section = (id, title, inner, extra = "", cls = "") =>
    `<section class="content-section${cls}" id="${id}" aria-labelledby="${id}-title" data-section>${heading(id, title, extra)}${inner}</section>`;
  const stats = [
    [String(p.publications.filter((pub) => pub.status !== "submitted").length), u.statPubs],
    [String(p.work.length), u.statWork],
    ...u.stats,
  ];
  const timeline = (items) => `<ol class="timeline">${items.join("")}</ol>`;
  return `<main id="main">${hero(p, u)}${marquee(p)}<div class="page">
  ${section(
    "about",
    u.aboutMe,
    `<div class="bento"><div class="bento-card about-card reveal">${p.about.map((s) => `<p>${esc(s)}</p>`).join("")}</div><div class="bento-card now-card reveal"><p class="now-label"><span class="pulse" aria-hidden="true"></span>${u.now}</p><p class="now-title">${p.role}</p><p>${u.at} <a href="${p.links.lab}">LabGIS</a>, ${u.supervised} <a href="${p.links.supervisor}">${u.supervisorName}</a>.</p></div>${stats.map(([n, label], i) => `<div class="bento-card stat tone-${(i % 4) + 1} reveal"><span class="stat-num" data-count="${esc(n)}">${esc(n)}</span><span class="stat-label">${esc(label)}</span></div>`).join("")}<div class="bento-card interests-card reveal"><h3>${u.interests}</h3>${tags(p.interests)}</div></div>`,
  )}
  ${section("publications", u.publications, publications(p, u), link("/assets/matteo-ercolino-publications.bib", "BibTeX", true, "button small"))}
  ${section("experience", u.experience, `<div class="cards">${experiences.map((item, i) => card(item, u, i)).join("")}</div>`)}
  ${section("projects", u.projects, `<div class="cards">${projects.map((item, i) => card(item, u, i + 2)).join("")}</div>`)}
  ${section("teaching", u.teaching, timeline([step(p.teaching.period, `<h3>${p.teaching.title}</h3><p class="step-place">${p.teaching.institution}</p><p>${p.teaching.description}</p>`)]))}
  ${section("education", u.education, timeline(p.education.map((e) => step(e.period, `<h3>${e.title}</h3><p class="step-place">${esc(e.institution)}</p><p>${esc(e.description)}</p>`))))}
  ${section(
    "skills",
    u.skillsLanguages,
    `<h3 class="sub reveal">${u.technical}</h3><p class="source-note reveal">${u.sourceNote}</p><div class="skill-grid">${p.technicalSkills.map((s, i) => `<div class="skill tone-${(i % 4) + 1} reveal"><h4>${esc(s.area)}</h4>${s.details.map((d) => `<p>${esc(d)}</p>`).join("")}</div>`).join("")}</div><h3 class="sub reveal">${u.languages}</h3><div class="skill-grid two">${p.languagesDetailed.map((l) => `<div class="skill reveal"><h4>${l.name}</h4><p>${esc(l.description)}</p></div>`).join("")}</div><h3 class="sub reveal">${u.professional}</h3><dl class="soft-skills">${p.professionalSkills.map((s) => `<div class="reveal"><dt>${s.name}</dt><dd>${esc(s.description)}</dd></div>`).join("")}</dl>`,
  )}
  ${section(
    "service",
    u.academicService,
    `<div class="cards"><div class="mini reveal"><h3 class="mini-label">${u.peerReview}</h3>${p.reviewing.map((r) => `<p><strong>${r.venue}</strong> ${r.description}</p>`).join("")}</div>${p.memberships.map((m) => `<div class="mini reveal"><h3 class="mini-label">${u.membership}</h3><p><strong><a href="${m.url}">${m.name}</a></strong> <span class="pill">${m.period}</span></p><p>${m.description}</p></div>`).join("")}</div>`,
  )}
  ${section("beyond", u.beyond, `<div class="cards three">${p.activities.map((a, i) => `<div class="mini tone-${(i % 4) + 1} reveal"><h3>${a.title}</h3>${a.period ? `<span class="pill">${a.period}</span>` : ""}<p>${a.description}</p></div>`).join("")}</div>`)}
  </div><section class="cta" aria-label="${u.contact}"><p class="cta-title reveal">${u.letsTalk}</p><p class="cta-text reveal">${u.ctaText}</p><p class="reveal"><a class="cta-mail" href="mailto:${p.email}">${p.email}</a></p><p class="closing-contact sr-only">${u.contact}</p></section></main><footer class="site-footer"><span>© Matteo Ercolino · ${u.footer}</span><span class="footer-links"><a href="${p.links.github}">GitHub</a><a href="${p.links.linkedin}">LinkedIn</a><a href="${p.links.orcid}">ORCID</a><a href="#top">${u.top} ${arrow("up")}</a></span></footer>`;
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
  return `<!doctype html><html lang="${lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#f6f3ec"><title>${title}</title><meta name="description" content="${description}">${redirected ? `<meta http-equiv="refresh" content="0;url=/#${target}"><meta name="robots" content="noindex">` : page === "notfound" ? '<meta name="robots" content="noindex">' : ""}<link rel="canonical" href="${p.site}${base}"><link rel="alternate" hreflang="en" href="${p.site}/"><link rel="alternate" hreflang="it" href="${p.site}/it/"><link rel="alternate" hreflang="x-default" href="${p.site}/"><meta property="og:locale" content="${lang === "it" ? "it_IT" : "en_GB"}"><meta property="og:locale:alternate" content="${lang === "it" ? "en_GB" : "it_IT"}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${p.site}${base}"><meta property="og:image" content="${p.site}/assets/social-preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${u.pageTitle}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${p.site}/assets/social-preview.png"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"><link rel="preload" href="/assets/fonts/figtree.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin><script src="/assets/theme.js"></script><link rel="stylesheet" href="/assets/site.css"><script type="application/ld+json">${JSON.stringify(structured).replaceAll("<", "\\u003c")}</script><script src="/assets/site.js" defer></script></head><body>${header(lang, u)}${body}</body></html>`;
}

