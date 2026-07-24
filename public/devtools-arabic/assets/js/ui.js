// DevTools Arabic - UI bootstrap (loader, nav controls wiring)
(function () {
  // Loading overlay
  function initLoader() {
    const loader = document.createElement("div");
    loader.id = "dta-loader";
    loader.className = "app-loader";
    loader.innerHTML = '<div class="app-loader-spinner"></div>';
    document.body.appendChild(loader);
    window.addEventListener("load", () => {
      loader.classList.add("hide");
      setTimeout(() => loader.remove(), 500);
    });
  }
  initLoader();

  document.addEventListener("DOMContentLoaded", () => {
    // Language toggle
    const langBtn = document.getElementById("langToggle");
    if (langBtn && window.DTA_I18N) {
      window.DTA_I18N.apply();
      langBtn.textContent = window.DTA_I18N.getLang() === "ar" ? "EN" : "ع";
      langBtn.addEventListener("click", () => {
        const cur = window.DTA_I18N.getLang();
        const next = cur === "ar" ? "en" : "ar";
        window.DTA_I18N.setLang(next);
        langBtn.textContent = next === "ar" ? "EN" : "ع";
      });
    } else if (window.DTA_I18N) {
      window.DTA_I18N.apply();
    }
    // Theme toggle
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn && window.DTA_THEME) {
      window.DTA_THEME.apply(window.DTA_THEME.get());
      themeBtn.addEventListener("click", () => window.DTA_THEME.toggle());
    }
  });
})();
