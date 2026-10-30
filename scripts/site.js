(function initSite() {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const mediaQuery = window.matchMedia("(max-width: 1000px)");

  function closeNav() {
    document.body.dataset.navOpen = "false";
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.textContent = "Menu";
    }
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      const open = document.body.dataset.navOpen !== "true";
      document.body.dataset.navOpen = String(open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.textContent = open ? "Close" : "Menu";
    });
  }

  document.addEventListener("click", function (event) {
    if (event.target.closest(".site-nav a")) closeNav();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && document.body.dataset.navOpen === "true") {
      closeNav();
      navToggle?.focus();
    }
  });
  mediaQuery.addEventListener("change", function () {
    if (!mediaQuery.matches) closeNav();
  });
  closeNav();
  document.documentElement.classList.add("js");
})();
