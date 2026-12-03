const colorPreference = window.matchMedia("(prefers-color-scheme: dark)");
let savedTheme = null;

try {
  const storedTheme = localStorage.getItem("pizza-club-theme");
  if (storedTheme === "light" || storedTheme === "dark") savedTheme = storedTheme;
} catch (error) {
  console.warn("Could not read the saved theme preference.", error);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(theme === "dark"));
    toggle.querySelector("span").textContent = theme === "dark" ? "☀" : "☾";
  }
}

applyTheme(savedTheme || (colorPreference.matches ? "dark" : "light"));

colorPreference.addEventListener("change", (event) => {
  if (!savedTheme) applyTheme(event.matches ? "dark" : "light");
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".theme-toggle");
  toggle.hidden = false;
  applyTheme(document.documentElement.dataset.theme);
  toggle.addEventListener("click", () => {
    savedTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(savedTheme);
    try {
      localStorage.setItem("pizza-club-theme", savedTheme);
    } catch (error) {
      console.warn("Could not save the theme preference.", error);
    }
  });
});
