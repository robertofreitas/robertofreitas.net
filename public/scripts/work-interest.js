// Local events only. An analytics adapter can subscribe to rf:work.
// No cookies, identifiers, form fields, network requests or automatic video events.
(() => {
  const works = [...document.querySelectorAll('main article.work[id]')];
  if (!works.length) return;
  const seen = new Set();
  function record(work, action) {
    const key = work.id + '/' + action;
    if (seen.has(key)) return;
    seen.add(key);
    document.dispatchEvent(new CustomEvent('rf:work', {detail:{
      work: work.id, action, language: document.documentElement.lang
    }}));
  }

  // An article may be much taller than the screen. Measure the overlap
  // with the usable viewport rather than a percentage of the whole article.
  function visibleWork() {
    if (document.hidden) return;
    const viewport = innerHeight - 80;
    if (viewport <= 0) return;
    const mid = innerHeight / 2;
    return works.find(work => {
      if (work.hidden) return false;
      const {top, bottom, height} = work.getBoundingClientRect();
      const overlap = Math.min(innerHeight - 40, bottom) - Math.max(40, top);
      return top <= mid && bottom > mid && overlap >= Math.min(height, viewport) / 2;
    });
  }

  let current, timer, frame;
  function check() {
    frame = undefined;
    const next = visibleWork();
    if (next === current) return;
    clearTimeout(timer);
    current = next;
    if (next) timer = setTimeout(() => {
      if (visibleWork() === next) record(next, 'visible');
    }, 3000);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(check);
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  document.addEventListener('visibilitychange', check);
  document.addEventListener('languagechange', schedule);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(schedule);
    works.forEach(work => observer.observe(work));
  }
  document.addEventListener('click', event => {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    const control = event.target.closest('button, summary, a, [role="button"]');
    const work = control?.closest('article.work');
    if (work && !work.hidden) record(work, 'interaction');
  }, true);
  schedule();
})();
