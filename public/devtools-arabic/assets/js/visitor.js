// DevTools Arabic - Visitor counter using free CounterAPI (counterapi.dev)
(function () {
  const NAMESPACE = "devtools-arabic";
  const KEY = "site-visits";
  const SESSION = "dta.visited";
  const CACHE = "dta.visits.cache";
  const API_UP = `https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/up`;
  const API_GET = `https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/`;

  function format(n) {
    try { return Number(n).toLocaleString(); } catch { return String(n); }
  }
  function render(n) {
    const cached = localStorage.getItem(CACHE);
    const val = (n != null ? n : cached) || "…";
    document.querySelectorAll("[data-visits]").forEach(el => {
      el.textContent = typeof val === "number" ? format(val) : val;
    });
  }

  async function fetchOnce(url) {
    try {
      const r = await fetch(url, { cache: "no-store" });
      if (!r.ok) throw new Error("bad");
      const j = await r.json();
      const v = j && (j.count != null ? j.count : (j.value != null ? j.value : null));
      if (v != null) {
        localStorage.setItem(CACHE, String(v));
        render(v);
      }
    } catch {
      render();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    // Increment once per browser session
    if (!sessionStorage.getItem(SESSION)) {
      sessionStorage.setItem(SESSION, "1");
      fetchOnce(API_UP);
    } else {
      fetchOnce(API_GET);
    }
  });
})();
