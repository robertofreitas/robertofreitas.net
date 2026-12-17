(() => {
  const translations = {
    es: {works:"Obras",categories:"Categorías",all:"Todas",musica:"Música",instalacao:"Escultura e instalación",pintura:"Pintura y dibujo",audiovisual:"Audiovisual",aboutWork:"Sobre la obra",contact:"Contacto",index:"Índice",sound:"Activar el sonido"},
    fr: {works:"Œuvres",categories:"Catégories",all:"Toutes",musica:"Musique",instalacao:"Sculpture et installation",pintura:"Peinture et dessin",audiovisual:"Audiovisuel",aboutWork:"À propos du travail",contact:"Contact",index:"Index",sound:"Activer le son"},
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
    if (!Object.hasOwn(translations,lang)) lang="pt";
    const suffix=lang;

    document.querySelectorAll("span[data-title-pt], title[data-title-pt]").forEach(el => {
      el.textContent = el.getAttribute("data-title-" + suffix) ?? el.dataset.titlePt;
    });

    document.querySelectorAll("meta[data-description-pt]").forEach(el => {
      el.content = el.getAttribute(`data-description-${suffix}`) ?? el.dataset.descriptionPt;
    });

    ["title", "alt", "aria-label"].forEach(attr => {
      document.querySelectorAll(`[data-${attr}-pt]`).forEach(el => {
        el.setAttribute(attr, el.getAttribute(`data-${attr}-${suffix}`) ?? el.getAttribute(`data-${attr}-pt`));
      });
    });



    document.querySelectorAll('[data-permalink]').forEach(a => {
      a.href = '/' + lang + '/' + a.dataset.permalink + '/';
    });
    document.documentElement.lang =
      lang === "pt" ? "pt-BR" : lang;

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
        : {en:"Back to index",fr:"Retour à l’index",es:"Volver al índice"}[lang];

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
        if (document.documentElement.dataset.workRoute && location.pathname.split('/')[1] !== el.dataset.language) {
          location.assign('/' + el.dataset.language + '/' + document.documentElement.dataset.workRoute + '/' + location.search + location.hash);
          return;
        }
        const url=new URL(location.href);
        if(url.searchParams.has("lang")){
          url.searchParams.set("lang",el.dataset.language);
          history.replaceState(history.state,"",url);
        }
        const current=Array.from(document.querySelectorAll("article")).find(a=>a.getBoundingClientRect().bottom>80);
        const top=current?.getBoundingClientRect().top;
        setLanguage(el.dataset.language);
        if(current) scrollBy(0,current.getBoundingClientRect().top-top);
      });
    });

    let saved = "pt";
    try {
      saved = localStorage.getItem("site-language") || "pt";
    } catch {}

    const requested = new URLSearchParams(location.search).get('lang');
    const preferred = Object.hasOwn(translations,requested) ? requested : saved;
    setLanguage(document.documentElement.dataset.workRoute ? location.pathname.split('/')[1] : preferred);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
