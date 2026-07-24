// DevTools Arabic - Keyboard shortcuts
// Ctrl/Cmd+Enter  -> primary action (format/encode/generate/compute/validate/convert)
// Ctrl/Cmd+Shift+C -> copy result
// Ctrl/Cmd+Shift+X -> clear
// Alt+S -> swap (base64)
// ? -> show shortcuts help
(function () {
  const PRIMARY_IDS = [
    "formatBtn", "encodeBtn", "genBtn", "computeBtn",
    "validateBtn", "tsToDate", "convertBtn"
  ];
  const COPY_IDS = ["copyBtn"];
  const CLEAR_IDS = ["clearBtn"];

  function clickFirst(ids) {
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && !el.disabled) { el.click(); return true; }
    }
    return false;
  }

  function isMod(e) { return e.ctrlKey || e.metaKey; }

  function showHelp() {
    if (document.getElementById("dta-shortcuts-modal")) return;
    const lang = (window.DTA_I18N && window.DTA_I18N.getLang && window.DTA_I18N.getLang()) || "ar";
    const isAr = lang === "ar";
    const rows = isAr ? [
      ["Ctrl/Cmd + Enter", "تنفيذ الإجراء الرئيسي"],
      ["Ctrl/Cmd + Shift + C", "نسخ النتيجة"],
      ["Ctrl/Cmd + Shift + X", "مسح الحقول"],
      ["Alt + S", "تبديل المدخل والنتيجة (Base64)"],
      ["?", "عرض هذه القائمة"],
      ["Esc", "إغلاق"],
    ] : [
      ["Ctrl/Cmd + Enter", "Run primary action"],
      ["Ctrl/Cmd + Shift + C", "Copy result"],
      ["Ctrl/Cmd + Shift + X", "Clear fields"],
      ["Alt + S", "Swap input/output (Base64)"],
      ["?", "Show this help"],
      ["Esc", "Close"],
    ];
    const overlay = document.createElement("div");
    overlay.id = "dta-shortcuts-modal";
    overlay.className = "dta-modal-overlay";
    overlay.innerHTML = `
      <div class="dta-modal" role="dialog" aria-modal="true">
        <div class="dta-modal-head">
          <h3>${isAr ? "اختصارات لوحة المفاتيح" : "Keyboard Shortcuts"}</h3>
          <button class="icon-btn" id="dta-shortcuts-close" aria-label="close">✕</button>
        </div>
        <div class="dta-modal-body">
          <table class="dta-shortcuts-table">
            ${rows.map(r => `<tr><td><kbd>${r[0]}</kbd></td><td>${r[1]}</td></tr>`).join("")}
          </table>
        </div>
      </div>`;
    overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });
    overlay.querySelector("#dta-shortcuts-close").addEventListener("click", () => overlay.remove());
    document.body.appendChild(overlay);
  }

  document.addEventListener("keydown", (e) => {
    // Ctrl/Cmd + Enter -> primary
    if (isMod(e) && e.key === "Enter") {
      if (clickFirst(PRIMARY_IDS)) { e.preventDefault(); }
      return;
    }
    // Ctrl/Cmd + Shift + C -> copy result
    if (isMod(e) && e.shiftKey && (e.key === "C" || e.key === "c")) {
      // Prefer main copyBtn; else data-copy buttons visible on page
      if (!clickFirst(COPY_IDS)) {
        const btn = document.querySelector("[data-copy]");
        if (btn) btn.click();
      }
      e.preventDefault();
      return;
    }
    // Ctrl/Cmd + Shift + X -> clear
    if (isMod(e) && e.shiftKey && (e.key === "X" || e.key === "x")) {
      if (clickFirst(CLEAR_IDS)) e.preventDefault();
      return;
    }
    // Alt + S -> swap
    if (e.altKey && (e.key === "s" || e.key === "S")) {
      const b = document.getElementById("swapBtn");
      if (b) { b.click(); e.preventDefault(); }
      return;
    }
    // ? -> help (only when not typing)
    if (e.key === "?" && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || "")) {
      showHelp();
      e.preventDefault();
      return;
    }
    // Esc -> close help
    if (e.key === "Escape") {
      const m = document.getElementById("dta-shortcuts-modal");
      if (m) m.remove();
    }
  });

  // Hint button in navbar
  document.addEventListener("DOMContentLoaded", () => {
    const actions = document.querySelector(".nav-actions");
    if (actions && !document.getElementById("shortcutsToggle")) {
      const btn = document.createElement("button");
      btn.id = "shortcutsToggle";
      btn.className = "icon-btn";
      btn.setAttribute("aria-label", "Keyboard shortcuts");
      btn.title = "اختصارات لوحة المفاتيح (?)";
      btn.textContent = "⌨";
      btn.addEventListener("click", showHelp);
      actions.appendChild(btn);
    }
  });

  window.DTA_SHORTCUTS = { show: showHelp };
})();
