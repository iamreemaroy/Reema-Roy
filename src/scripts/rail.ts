// Sideways rows (projects, experience): arrow buttons + gentle auto-advance
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll<HTMLElement>('[data-rail]').forEach((rail) => {
  const nav = rail.parentElement!.querySelector<HTMLElement>('[data-rail-nav]');
  const btns = nav ? nav.querySelectorAll<HTMLButtonElement>('button') : [];
  const step = () => rail.querySelector<HTMLElement>('.rail__item')!.offsetWidth + parseFloat(getComputedStyle(rail).columnGap || '20');
  const max = () => rail.scrollWidth - rail.clientWidth - 2;
  const upd = () => {
    if (nav) { btns[0].disabled = rail.scrollLeft <= 2; btns[1].disabled = rail.scrollLeft >= max(); nav.hidden = max() <= 0; }
  };
  btns.forEach((b) => b.addEventListener('click', () => { rail.scrollBy({ left: +b.dataset.dir! * step(), behavior: 'smooth' }); hold(6000); }));
  rail.addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd); upd();

  if (!rail.hasAttribute('data-auto') || reduce) return;
  let paused = false, visible = false, until = 0;
  const hold = (ms: number) => { until = Date.now() + ms; };
  ['mouseenter', 'focusin', 'touchstart', 'pointerdown'].forEach((ev) => rail.addEventListener(ev, () => { paused = true; }, { passive: true }));
  ['mouseleave', 'focusout'].forEach((ev) => rail.addEventListener(ev, () => { paused = false; hold(2500); }));
  rail.addEventListener('touchend', () => { paused = false; hold(5000); }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 }).observe(rail);
  setInterval(() => {
    if (paused || !visible || Date.now() < until || max() <= 0) return;
    if (rail.scrollLeft >= max()) rail.scrollTo({ left: 0, behavior: 'smooth' });
    else rail.scrollBy({ left: step(), behavior: 'smooth' });
  }, 3600);
});
