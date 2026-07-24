// DevTools Arabic - Theme toggle (dark default, light optional)
(function () {
  const KEY = "dta.theme";
  function get() { return localStorage.getItem(KEY) || "dark"; }
  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = theme === "dark" ? "☀" : "🌙";
  }
  function set(theme) { localStorage.setItem(KEY, theme); apply(theme); }
  function toggle() { set(get() === "dark" ? "light" : "dark"); }
  // apply early
  apply(get());
  window.DTA_THEME = { get, set, apply, toggle };
})();
