(function () {
  // Replace with your live App Store URL once published, e.g.:
  // const APP_STORE_URL = "https://apps.apple.com/app/idXXXXXXXXXX";
  const APP_STORE_URL = "";

  const LANG_KEY = "flow.site.lang";
  const THEME_KEY = "flow.site.theme";
  const mediaDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get("lang") || "").toLowerCase();
    if (q.startsWith("zh")) return "zh";
    if (q.startsWith("en")) return "en";
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "zh" || saved === "en") return saved;
    return (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  function currentLang() {
    return document.documentElement.classList.contains("lang-zh") ? "zh" : "en";
  }

  function effectiveTheme() {
    const explicit = document.documentElement.getAttribute("data-theme");
    if (explicit === "dark" || explicit === "light") return explicit;
    return mediaDark && mediaDark.matches ? "dark" : "light";
  }

  function syncThemeAndLangImages() {
    const lang = currentLang();
    const theme = effectiveTheme();
    const imgs = document.querySelectorAll("img[data-screen]");
    imgs.forEach(function (img) {
      const screen = img.getAttribute("data-screen");
      const nextSrc = "assets/screens/" + lang + "/" + theme + "/" + screen + ".webp";
      if (img.getAttribute("src") !== nextSrc) {
        img.setAttribute("src", nextSrc);
      }
      const altEn = img.getAttribute("data-alt-en");
      const altZh = img.getAttribute("data-alt-zh");
      if (lang === "zh" && altZh) img.setAttribute("alt", altZh);
      else if (altEn) img.setAttribute("alt", altEn);
    });
  }

  function applyLang(lang) {
    document.documentElement.classList.remove("lang-en", "lang-zh");
    document.documentElement.classList.add(lang === "zh" ? "lang-zh" : "lang-en");
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    localStorage.setItem(LANG_KEY, lang);
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = lang === "zh" ? "English" : "简体中文";
    syncThemeAndLangImages();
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
      btn.textContent = effectiveTheme() === "dark" ? "Light" : "Dark";
    }
    syncThemeAndLangImages();
  }

  function wireAppStoreButtons() {
    const modal = document.getElementById("appstore-modal");
    const closeBtn = document.getElementById("appstore-modal-close");
    const triggers = document.querySelectorAll("[data-appstore-trigger]");

    triggers.forEach(function (el) {
      if (APP_STORE_URL) {
        el.setAttribute("href", APP_STORE_URL);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.addEventListener("click", function (e) {
          e.preventDefault();
          if (modal) modal.classList.add("open");
        });
      }
    });

    if (closeBtn && modal) {
      closeBtn.addEventListener("click", function () {
        modal.classList.remove("open");
      });
    }
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) modal.classList.remove("open");
      });
    }
  }

  applyLang(resolveInitialLang());
  applyTheme(localStorage.getItem(THEME_KEY));

  if (mediaDark && mediaDark.addEventListener) {
    mediaDark.addEventListener("change", function () {
      if (!localStorage.getItem(THEME_KEY)) {
        applyTheme(null);
      }
    });
  }

  window.addEventListener("DOMContentLoaded", function () {
    applyLang(resolveInitialLang());
    applyTheme(localStorage.getItem(THEME_KEY));
    wireAppStoreButtons();

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLang(currentLang() === "zh" ? "en" : "zh");
      });
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(effectiveTheme() === "dark" ? "light" : "dark");
      });
    }
  });
})();
