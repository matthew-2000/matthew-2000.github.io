// Italian overrides share identifiers, links, paper titles and technologies with
// the authoritative English content. Array lengths must remain aligned.
export function mergeTranslation(source, translated) {
  if (translated === undefined) return source;
  if (Array.isArray(source)) {
    if (!Array.isArray(translated) || translated.length !== source.length)
      throw new Error("A translation array must include every source entry.");
    return source.map((value, index) =>
      mergeTranslation(value, translated[index]),
    );
  }
  if (source && typeof source === "object") {
    for (const key of Object.keys(translated)) {
      if (!(key in source))
        throw new Error(`Unknown translation field: ${key}`);
    }
    return Object.fromEntries(
      Object.keys(source).map((key) => [
        key,
        mergeTranslation(source[key], translated[key]),
      ]),
    );
  }
  return translated;
}

export const ui = {
  en: {
    themeLabel: "Choose colour theme",
    themeAuto: "System",
    themeLight: "Light",
    themeDark: "Dark",
    about: "About",
    aboutMe: "About me",
    publications: "Publications",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    teaching: "Teaching",
    skills: "Skills",
    service: "Service",
    beyond: "Beyond research",
    downloadCV: "Download CV",
    country: "Italy",
    interests: "Research interests",
    at: "At",
    supervised: "supervised by",
    supervisorName: "Prof. Monica M. L. Sebillo",
    read: "Read",
    paper: "Paper",
    submitted: "Submitted",
    technologies: "Technologies",
    skillsLanguages: "Skills & languages",
    technical: "Technical skills",
    languages: "Languages",
    professional: "Professional skills",
    academicService: "Academic service",
    peerReview: "Peer review",
    membership: "Professional membership",
    contact: "Get in touch",
    top: "Back to top",
    footer: "Research & software",
    skip: "Skip to content",
    homeLabel: "Matteo Ercolino, home",
    navigation: "Main navigation",
    moreSections: "More sections",
    contents: "Contents",
    hello: "Hi, I’m",
    workOn: "I work on",
    scroll: "Scroll",
    menu: "Menu",
    now: "Right now",
    letsTalk: "Let’s build something together.",
    ctaText: "Research collaborations, projects, or just a chat about cities, AI and XR: write to me.",
    statPubs: "publications",
    statWork: "projects & roles",
    stats: [
      ["30k+", "downloads of CampUs Unisa"],
      ["8+", "years writing software"],
    ],
    profileContact: "Profile and contact",
    language: "Language",
    cartaTitle: "Conversational WebGIS for Carta Natura",
    sourceNote:
      "Proficiency levels and years of experience are as stated in my research CV, November 2026.",
    pageTitle: "Matteo Ercolino — Research & Software",
    description:
      "Matteo Ercolino, PhD student in Computer Science at the University of Salerno. Research, publications and software across AI, urban digital twins, GeoAI, HCI and XR.",
    notFound: "Page not found.",
    notFoundText: "The page you’re looking for isn’t here.",
    home: "Back to home",
    continue: "Continue to",
    background: "background",
  },
  it: {
    themeLabel: "Scegli il tema",
    themeAuto: "Automatico",
    themeLight: "Chiaro",
    themeDark: "Scuro",
    about: "Profilo",
    aboutMe: "Profilo",
    publications: "Pubblicazioni",
    experience: "Esperienze",
    projects: "Progetti",
    education: "Formazione",
    teaching: "Didattica",
    skills: "Competenze",
    service: "Attività accademiche",
    beyond: "Oltre la ricerca",
    downloadCV: "Scarica CV (EN)",
    country: "Italia",
    interests: "Interessi di ricerca",
    at: "Presso il",
    supervised: "con la supervisione di",
    supervisorName: "Prof.ssa Monica M. L. Sebillo",
    read: "Leggi",
    paper: "Articolo",
    submitted: "Submitted",
    technologies: "Tecnologie",
    skillsLanguages: "Competenze e lingue",
    technical: "Competenze tecniche",
    languages: "Lingue",
    professional: "Competenze professionali",
    academicService: "Attività accademiche",
    peerReview: "Revisione scientifica",
    membership: "Appartenenze professionali",
    contact: "Scrivimi",
    top: "Torna su",
    footer: "Ricerca e software",
    skip: "Vai al contenuto",
    homeLabel: "Matteo Ercolino, pagina iniziale",
    navigation: "Navigazione principale",
    moreSections: "Altre sezioni",
    contents: "Indice",
    hello: "Ciao, sono",
    workOn: "Mi occupo di",
    scroll: "Scorri",
    menu: "Menu",
    now: "In questo momento",
    letsTalk: "Costruiamo qualcosa insieme.",
    ctaText: "Collaborazioni di ricerca, progetti o anche solo due chiacchiere su città, AI e XR: scrivimi.",
    statPubs: "pubblicazioni",
    statWork: "progetti e ruoli",
    stats: [
      ["30k+", "download di CampUs Unisa"],
      ["8+", "anni di sviluppo software"],
    ],
    profileContact: "Profilo e contatti",
    language: "Lingua",
    cartaTitle: "WebGIS conversazionale per Carta Natura",
    sourceNote:
      "Livelli e anni di esperienza corrispondono a quanto riportato nel CV di ricerca di novembre 2026.",
    pageTitle: "Matteo Ercolino — Ricerca e software",
    description:
      "Matteo Ercolino, dottorando in Informatica all’Università degli Studi di Salerno. Ricerca, pubblicazioni e sviluppo software tra AI, digital twin urbani, GeoAI, HCI e XR.",
    notFound: "Pagina non trovata.",
    notFoundText: "La pagina che cerchi non è disponibile.",
    home: "Torna alla pagina iniziale",
    continue: "Vai a",
    background: "formazione",
  },
};

