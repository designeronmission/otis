/* Extras: footer legal links, reveal-on-scroll, and the pricing mockup motion.
   Text and links are edited in js/config.js (FOOTER_LEGAL, FOOTER_BAR, PRICING). */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const okUrl = u => /^https:\/\//.test(u || '') || /^mailto:/.test(u || '');

  /* ----- footer lists (a link left empty shows as plain text) ----- */
  const fill = (ul, list) => {
    if (!ul || !Array.isArray(list)) return;
    list.forEach(([name, url]) => {
      const li = document.createElement('li');
      if (okUrl(url)) {const a = document.createElement('a'); a.href = url; a.textContent = name; a.rel = 'noopener'; li.append(a);}
      else {li.className = 'pending'; li.textContent = name + ' (coming soon)';}
      ul.append(li);
    });
  };
  if (typeof FOOTER_COMPANY !== 'undefined') fill($('#ft-company'), FOOTER_COMPANY);
  if (typeof FOOTER_LEGAL !== 'undefined') fill($('#ft-legal'), FOOTER_LEGAL);
  /* social icons: the icon turns into a link once its address is filled in FOOTER_SOCIALS */
  if (typeof FOOTER_SOCIALS !== 'undefined') {
    $$('#ft-social [data-soc]').forEach(li => {
      const url = FOOTER_SOCIALS[li.dataset.soc], s = $('.soc', li);
      if (!okUrl(url) || !s) return;
      const a = document.createElement('a');
      a.className = 'soc'; a.href = url; a.rel = 'noopener'; a.target = '_blank';
      a.setAttribute('aria-label', li.dataset.soc); a.innerHTML = s.innerHTML;
      s.replaceWith(a);
    });
  }
  const bar = $('#ft-bar-links');
  if (bar && typeof FOOTER_BAR !== 'undefined') {
    FOOTER_BAR.forEach(([name, url]) => {
      if (okUrl(url)) {const a = document.createElement('a'); a.href = url; a.textContent = name; a.rel = 'noopener'; bar.append(a);}
      else {const s = document.createElement('span'); s.className = 'pending'; s.textContent = name; bar.append(s);}
    });
  }

  /* ----- pricing mockup: price text from config ----- */
  const priceEl = $('#pm-price'), perEl = $('#pm-per');
  if (typeof PRICING !== 'undefined') {
    if (priceEl) priceEl.textContent = PRICING.price;
    if (perEl) perEl.textContent = PRICING.per;
  }
  function countUp() {
    if (!priceEl || typeof PRICING === 'undefined') return;
    const m = String(PRICING.price).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    const dec = (m[2].split('.')[1] || '').length, to = parseFloat(m[2]), t0 = performance.now(), dur = 1100;
    const tick = now => {
      const k = clamp((now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      priceEl.textContent = m[1] + (to * e).toFixed(dec) + m[3];
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ----- reveal on scroll (skipped when the visitor prefers reduced motion) ----- */
  const root = document.documentElement;
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  root.classList.add('mo-on');
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.id === 'pr-mock') setTimeout(countUp, 900);
    });
  }, {threshold: .18, rootMargin: '0px 0px -6% 0px'});
  $$('.mo-rv, .mo-io, #pr-mock').forEach(el => io.observe(el));

  /* ----- pricing mockup: pointer and scroll parallax ----- */
  const mock = $('#pr-mock');
  if (!mock) return;
  let tx = 0, ty = 0, cx = 0, cy = 0, ps = 0, raf = 0, visible = false;
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const loop = () => {
    raf = 0;
    cx += (tx - cx) * .08; cy += (ty - cy) * .08;
    mock.style.setProperty('--mx', cx.toFixed(3)); mock.style.setProperty('--my', cy.toFixed(3));
    mock.style.setProperty('--ps', ps.toFixed(3));
    if (visible && (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002)) raf = requestAnimationFrame(loop);
  };
  const kick = () => {if (!raf) raf = requestAnimationFrame(loop);};
  const scroll = () => {
    const r = mock.getBoundingClientRect();
    visible = r.bottom > 0 && r.top < innerHeight;
    if (!visible) return;
    ps = clamp(((r.top + r.height / 2) - innerHeight / 2) / innerHeight, -1, 1);
    kick();
  };
  addEventListener('scroll', scroll, {passive: true}); addEventListener('resize', scroll); scroll();
  if (fine.matches) {
    mock.addEventListener('pointermove', e => {
      const r = mock.getBoundingClientRect();
      tx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); ty = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1); kick();
    });
    mock.addEventListener('pointerleave', () => {tx = 0; ty = 0; kick();});
  }
})();
