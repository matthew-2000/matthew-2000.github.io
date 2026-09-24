(function initSite() {
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mediaQuery = window.matchMedia("(max-width: 760px)");

  function syncHeader() {
    if (!header) {
      return;
    }
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  function closeNav() {
    document.body.setAttribute("data-nav-open", "false");
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
    }
  }

  function toggleNav() {
    var isOpen = document.body.getAttribute("data-nav-open") === "true";
    document.body.setAttribute("data-nav-open", String(!isOpen));
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", !isOpen ? "Close navigation" : "Open navigation");
    }
  }

  function syncViewportState() {
    if (!mediaQuery.matches) {
      closeNav();
    }
  }

  if (navToggle) {
    navToggle.addEventListener("click", toggleNav);
  }

  document.addEventListener("click", function onDocumentClick(event) {
    if (event.target.closest(".site-nav a")) {
      closeNav();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && document.body.dataset.navOpen === "true") {
      closeNav();
      navToggle.focus();
    }
  });

  window.addEventListener("scroll", syncHeader, { passive: true });
  window.addEventListener("resize", syncViewportState);

  syncHeader();
  syncViewportState();
  document.documentElement.classList.add("js");
})();
