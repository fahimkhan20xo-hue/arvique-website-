// ARVIQUE — theme system. Dark is the default; the visitor's choice is remembered.
// Loaded synchronously in <head> so the saved theme is applied before first paint.
(() => {
  const KEY = "arvique-theme";
  const root = document.documentElement;
  let current = "dark";
  try { if (localStorage.getItem(KEY) === "light") current = "light"; } catch (e) { /* storage unavailable */ }

  const apply = (theme) => {
    current = theme;
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f5f4fc" : "#101326");
    const btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(theme === "light"));
      btn.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    }
  };
  apply(current);

  document.addEventListener("DOMContentLoaded", () => {
    apply(current);
    const btn = document.querySelector(".theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      root.classList.add("theme-fade");
      apply(current === "light" ? "dark" : "light");
      try { localStorage.setItem(KEY, current); } catch (e) { /* ignore */ }
      setTimeout(() => root.classList.remove("theme-fade"), 450);
    });
  });
})();
