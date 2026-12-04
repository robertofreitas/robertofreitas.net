(() => {
  const main = document.querySelector("main");
  if (!main) return;

  let lastY = window.scrollY;
  let adjusting = false;

  document.documentElement.style.overflowAnchor = "none";

  function update() {
    if (adjusting) return;

    const y = window.scrollY;
    const direction = y - lastY;
    lastY = y;

    const works = [...main.querySelectorAll("article.work:not([hidden])")];

    if (works.length < 2 || !direction) return;

    const first = works[0];
    const last = works[works.length - 1];
    const height = window.innerHeight;

    let move = null;
    let reference = null;

    if (
      direction > 0 &&
      last.getBoundingClientRect().bottom < height * 2 &&
      first.getBoundingClientRect().bottom < -height
    ) {
      move = () => main.appendChild(first);
      reference = works[1];
    } else if (
      direction < 0 &&
      first.getBoundingClientRect().top > -height &&
      last.getBoundingClientRect().top > height * 2
    ) {
      move = () => main.insertBefore(last, first);
      reference = first;
    }

    if (!move) return;

    adjusting = true;

    const before = reference.getBoundingClientRect().top;

    move();

    const after = reference.getBoundingClientRect().top;

    window.scrollBy({
      top: after - before,
      behavior: "instant"
    });

    lastY = window.scrollY;

    requestAnimationFrame(() => {
      adjusting = false;
    });
  }

  window.addEventListener("scroll", update, { passive: true });
})();
