
(() => {
  const dialog = document.createElement("dialog");

  dialog.setAttribute("aria-label", "Galeria de imagens");
  dialog.style.cssText = `
    position:fixed; inset:0; margin:0;
    width:100%; height:100%;
    max-width:none; max-height:none;
    padding:0; border:0;
    background:rgba(0,0,0,.97);
    color:#e6e6e6;
  `;

  dialog.innerHTML = `
    <div style="width:100%;height:100%;display:flex;
      align-items:center;justify-content:center">
      <img class="expanded-photo"
      style="max-width:90vw;max-height:88vh;
        object-fit:contain;display:block">
    </div>
    <button data-close aria-label="Fechar"
      style="position:absolute;top:20px;right:24px">×</button>
    <button data-prev aria-label="Anterior"
      style="position:absolute;left:16px;top:50%">‹</button>
    <button data-next aria-label="Próxima"
      style="position:absolute;right:16px;top:50%">›</button>
    <div style="position:absolute;bottom:20px;left:50%;
      transform:translateX(-50%);max-width:90vw;text-align:center;
      font:12px/1.5 Roboto,sans-serif">
      <div data-gallery-caption hidden></div>
      <div data-counter></div>
    </div>
  `;

  dialog.querySelectorAll("button").forEach(button => {
    button.style.cssText += `
      background:transparent;color:#e6e6e6;
      border:0;font-size:30px;cursor:pointer;
      padding:10px;
    `;
  });

  document.body.appendChild(dialog);

  let photos = [];
  let index = 0;
  let previousOverflow = "";
  let opener = null;

  function show(i) {
    index = (i + photos.length) % photos.length;
    const image = dialog.querySelector(".expanded-photo");
    const photo = photos[index];
    image.src = photo.dataset.fullSrc || photo.src;
    image.alt = photo.alt;
    const caption = dialog.querySelector("[data-gallery-caption]");
    caption.textContent = photo.dataset.galleryCaption || "";
    caption.hidden = !caption.textContent;
    image.style.maxHeight = caption.hidden ? "88vh" : "calc(100vh - 120px)";
    dialog.querySelector("[data-counter]").textContent =
      `${index + 1} / ${photos.length}`;
  }

  function updateLanguage() {
    const english = document.documentElement.lang === "en";
    dialog.setAttribute("aria-label", document.documentElement.lang==="fr"?"Galerie d’images":document.documentElement.lang==="es"?"Galería de imágenes":english ? "Image gallery" : "Galeria de imagens");
    dialog.querySelector("[data-close]").setAttribute("aria-label", document.documentElement.lang==="fr"?"Fermer":document.documentElement.lang==="es"?"Cerrar":english ? "Close" : "Fechar");
    dialog.querySelector("[data-prev]").setAttribute("aria-label", document.documentElement.lang==="fr"?"Précédente":document.documentElement.lang==="es"?"Anterior":english ? "Previous" : "Anterior");
    dialog.querySelector("[data-next]").setAttribute("aria-label", document.documentElement.lang==="fr"?"Suivante":document.documentElement.lang==="es"?"Siguiente":english ? "Next" : "Próxima");
    if (dialog.open) show(index);
  }

  document.addEventListener("languagechange", updateLanguage);
  updateLanguage();

  document.addEventListener("click", event => {
    const button = event.target.closest(".gallery-thumb");
    if (!button) return;

    photos = Array.from(
      button.closest(".photo-gallery").querySelectorAll(".gallery-thumb:not([hidden]) img")
    );

    opener = button;
    previousOverflow = document.body.style.overflow;
    show(photos.indexOf(button.querySelector("img")));
    dialog.showModal();
    document.body.style.overflow = "hidden";
  });

  dialog.querySelector("[data-close]").onclick = () => dialog.close();
  dialog.querySelector("[data-prev]").onclick = () => show(index - 1);
  dialog.querySelector("[data-next]").onclick = () => show(index + 1);

  dialog.addEventListener("click", event => {
    if (!event.target.closest("img,button")) dialog.close();
  });

  dialog.addEventListener("close", () => {
    document.body.style.overflow = previousOverflow;
    opener?.focus({preventScroll:true});
  });

  document.addEventListener("keydown", event => {
    if (!dialog.open) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    }
  });
})();
