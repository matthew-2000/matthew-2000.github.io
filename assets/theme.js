// Runs before styles so a saved preference never flashes the opposite theme.
(() => {
  const root = document.documentElement;
  root.classList.add("js");
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const key = "matteo-theme";
  const valid = (value) => (["light", "dark"].includes(value) ? value : "auto");
  let choice = "auto";
  try {
    choice = valid(localStorage.getItem(key));
  } catch {}
  function apply() {
    const theme =
      choice === "auto" ? (system.matches ? "dark" : "light") : choice;
    root.dataset.theme = theme;
    root.dataset.themeMode = choice;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#100f0d" : "#f6f3ec");
    document.querySelectorAll("[data-theme-choice]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.themeChoice === choice),
      );
    });
  }
  apply();
  system.addEventListener("change", apply);
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) {
      choice = valid(event.newValue);
      apply();
    }
  });
  document.addEventListener("DOMContentLoaded", () => {
    apply();
    const menu = document.querySelector(".theme-menu");
    document.querySelectorAll("[data-theme-choice]").forEach((button) =>
      button.addEventListener("click", () => {
        choice = button.dataset.themeChoice;
        try {
          if (choice === "auto") localStorage.removeItem(key);
          else localStorage.setItem(key, choice);
        } catch {}
        apply();
        menu.open = false;
        menu.querySelector("summary").focus();
      }),
    );
    document.addEventListener("click", (event) => {
      if (menu && !menu.contains(event.target)) menu.open = false;
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
  });
})();
