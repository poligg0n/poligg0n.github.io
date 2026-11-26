// Переключение языка RU / EN. Выбор запоминается в браузере.
window.I18N = (function () {
  const KEY = "lang";

  function detect() {
    // Ссылка вида ...?lang=en сразу открывает нужный язык и запоминает его
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "ru" || fromUrl === "en") {
      try {
        localStorage.setItem(KEY, fromUrl);
      } catch (e) {}
      return fromUrl;
    }
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "ru" || saved === "en") return saved;
    } catch (e) {}
    return (navigator.language || "").toLowerCase().startsWith("ru") ? "ru" : "en";
  }

  let lang = detect();

  function t(key) {
    return TEXTS[lang][key] ?? TEXTS.ru[key] ?? key;
  }

  // Значение может быть строкой или объектом { ru, en }
  function pick(value) {
    if (value && typeof value === "object") return value[lang] ?? value.ru ?? "";
    return value ?? "";
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-site-name]").forEach((el) => {
      el.textContent = pick(SITE.name);
    });
    document.querySelectorAll("[data-lang-option]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.langOption === lang);
    });
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t("meta.description");
  }

  function set(next) {
    lang = next;
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {}
    apply();
    window.dispatchEvent(new Event("langchange"));
  }

  return {
    get lang() {
      return lang;
    },
    t,
    pick,
    apply,
    set,
    toggle() {
      set(lang === "ru" ? "en" : "ru");
    },
  };
})();
