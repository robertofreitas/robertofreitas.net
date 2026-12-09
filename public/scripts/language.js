(() => {
  const translations = {
    pt: {
      works: "Trabalhos",
      categories: "Categorias",
      all: "Todos",
      musica: "Música",
      instalacao: "Escultura e Instalação",
      pintura: "Pintura e Desenho",
      audiovisual: "Audiovisual",
      aboutWork: "Sobre o trabalho",
      contact: "Contato",
      index: "Índice",
      sound: "Ative o som"
    },
    en: {
      works: "Works",
      categories: "Categories",
      all: "All",
      musica: "Music",
      instalacao: "Sculpture and Installation",
      pintura: "Painting and Drawing",
      audiovisual: "Audiovisual",
      aboutWork: "About the work",
      contact: "Contact",
      index: "Index",
      sound: "Enable sound"
    }
  };

  function setLanguage(lang) {
    const suffix = lang === "en" ? "en" : "pt";

    document.querySelectorAll("span[data-title-pt], title[data-title-pt]").forEach(el => {
      el.textContent = el.getAttribute("data-title-" + suffix);
    });

    document.querySelectorAll("meta[data-description-pt]").forEach(el => {
      el.content = el.getAttribute(`data-description-${suffix}`);
    });

    ["title", "alt", "aria-label"].forEach(attr => {
      document.querySelectorAll(`[data-${attr}-pt]`).forEach(el => {
        el.setAttribute(attr, el.getAttribute(`data-${attr}-${suffix}`));
      });
    });

    lang = lang === "en" ? "en" : "pt";

    document.documentElement.lang =
      lang === "pt" ? "pt-BR" : "en";

    try {
      localStorage.setItem("site-language", lang);
    } catch {}

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    document.querySelectorAll("[data-language]").forEach(el => {
      el.setAttribute(
        "aria-pressed",
        String(el.dataset.language === lang)
      );
    });

    document.querySelectorAll("[data-content-language]").forEach(el => {
      el.hidden = el.dataset.contentLanguage !== lang;
    });

    document.querySelectorAll(".sound-toggle").forEach(el => {
      el.textContent = translations[lang].sound;
    });

    document.querySelectorAll(".return-button").forEach(el => {
      const label = lang === "pt"
        ? "Voltar ao índice"
        : "Back to index";

      el.title = label;
      el.setAttribute("aria-label", label);
    });

    document.dispatchEvent(
      new CustomEvent("languagechange", {
        detail: { language: lang }
      })
    );
  }

  function init() {
    document.querySelectorAll("[data-language]").forEach(el => {
      el.addEventListener("click", () => {
        setLanguage(el.dataset.language);
      });
    });

    let saved = "pt";
    try {
      saved = localStorage.getItem("site-language") || "pt";
    } catch {}

    setLanguage(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
