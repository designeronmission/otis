/* scroll-driven flip, fold and tablet stages */
(() => {
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t * t * (3 - 2 * t);
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const stages = $$('.pin');
  const LABELS = STAGE_STATES;   /* captions are edited in js/config.js */
  let queued = false;
  function render() {
    queued = false;
    const still = mq.matches || innerHeight < 520;
    document.documentElement.classList.toggle('nopin', still);
    stages.forEach(st => {
      const r = st.getBoundingClientRect(), span = r.height - innerHeight;
      const p = still ? 1 : clamp(-r.top / Math.max(span, 1));
      const k = st.dataset.stage;
      let o, x = 0, sh;
      if (k === 'tablet') {o = ease(clamp(p / .35)); x = ease(clamp((p - .3) / .25)); sh = ease(clamp((p - .6) / .28));}
      else {o = ease(clamp(p / .45)); sh = ease(clamp((p - .52) / .3));}
      const sty = st.style;
      sty.setProperty('--p', p.toFixed(4)); sty.setProperty('--o', o.toFixed(4)); sty.setProperty('--x', x.toFixed(4)); sty.setProperty('--s', sh.toFixed(4));
      const v = k === 'tablet' ? x * .6 + o * .4 : o;
      const lab = LABELS[k].find(l => v < l[0]);
      const el = st.querySelector('[data-state]'); if (el && el.textContent !== lab[1]) el.textContent = lab[1];
    });
  }
  const queue = () => {if (!queued) {queued = true; requestAnimationFrame(render);} };
  addEventListener('scroll', queue, {passive: true}); addEventListener('resize', queue);
  mq.addEventListener && mq.addEventListener('change', queue);
  render();
})();




