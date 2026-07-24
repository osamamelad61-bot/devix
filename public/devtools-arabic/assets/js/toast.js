// DevTools Arabic - Toast notifications
(function () {
  function ensureHost() {
    let host = document.getElementById("dta-toast-host");
    if (!host) {
      host = document.createElement("div");
      host.id = "dta-toast-host";
      host.className = "toast-host";
      document.body.appendChild(host);
    }
    return host;
  }
  function toast(message, type = "info", timeout = 3000) {
    const host = ensureHost();
    const el = document.createElement("div");
    el.className = "toast toast-" + type;
    el.textContent = message;
    host.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => el.remove(), 300);
    }, timeout);
  }
  window.DTA_TOAST = toast;
})();
