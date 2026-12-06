(function () {
  const LANG_KEY = "flow.site.lang";
  const THEME_KEY = "flow.site.theme";

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("lang") || "").toLowerCase();
    if (q.startsWith("zh")) return "zh";
    if (q.startsWith("en")) return "en";
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "zh" || saved === "en") return saved;
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  function applyLang(lang) {
    document.documentElement.classList.remove("lang-en", "lang-zh");
    document.documentElement.classList.add(lang === "zh" ? "lang-zh" : "lang-en");
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    localStorage.setItem(LANG_KEY, lang);
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = lang === "zh" ? "English" : "简体中文";
  }

  function applyTheme(theme) {
    if (theme === "dark" || theme === "light") {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem(THEME_KEY, theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
      localStorage.removeItem(THEME_KEY);
    }
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const effectiveDark =
        theme === "dark" ||
        (!theme && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
      btn.textContent = effectiveDark ? "☀︎" : "☾";
    }
  }

  applyLang(resolveInitialLang());
  applyTheme(localStorage.getItem(THEME_KEY));

  window.addEventListener("DOMContentLoaded", function () {
    applyLang(resolveInitialLang());
    applyTheme(localStorage.getItem(THEME_KEY));

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        const current = document.documentElement.classList.contains("lang-zh") ? "zh" : "en";
        applyLang(current === "zh" ? "en" : "zh");
      });
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        const cur = document.documentElement.getAttribute("data-theme");
        const isDark =
          cur === "dark" ||
          (!cur && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
        applyTheme(isDark ? "light" : "dark");
      });
    }
  });
})();
