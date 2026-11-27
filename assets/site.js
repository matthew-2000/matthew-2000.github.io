// Progressive enhancements: every CV section, link and download is already in HTML.
function preserveSectionWhenSwitchingLanguage() {
  document.querySelectorAll("[data-language]").forEach((link) => {
    const target = new URL(link.href);
    target.hash = location.hash;
    link.href = target.href;
  });
}
preserveSectionWhenSwitchingLanguage();
window.addEventListener("hashchange", preserveSectionWhenSwitchingLanguage);
if ("IntersectionObserver" in window) {
  const links = [...document.querySelectorAll("[data-nav]")];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((link) => {
          if (link.dataset.nav === entry.target.id)
            link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    },
    { rootMargin: "-18% 0px -67% 0px", threshold: 0 },
  );
  document
    .querySelectorAll("[data-section]")
    .forEach((section) => observer.observe(section));
}
