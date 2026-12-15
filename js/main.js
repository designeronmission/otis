/* Otis site: small helpers on top of Bootstrap's own JavaScript.
   - scroll reveal (adds .in to .reveal elements)
   - navbar shadow after scrolling, back-to-top button
   - Bootstrap ScrollSpy for the menu
   - closes the mobile menu after a link is tapped
   - scroll-driven product tour (tab + phone follow the scroll position) */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = [].slice.call(document.querySelectorAll('.reveal'));

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
    /* safety net: never leave content hidden */
    window.setTimeout(function () { items.forEach(function (el) { el.classList.add('in'); }); }, 6000);
  }

  var nav = document.getElementById('mainNav');
  var top = document.getElementById('backTop');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('scrolled', y > 8);
    if (top) top.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Active menu link: own scroll spy. The section whose top has passed the
     line just under the navbar wins; sections without a menu link (score,
     plan, perks) stay with the link above them. */
  var navLinks = [].slice.call(document.querySelectorAll('#navPanel .navbar-nav .nav-link'));
  if (navLinks.length) {
    var linkFor = {};
    navLinks.forEach(function (a) { linkFor[a.getAttribute('href').slice(1)] = a; });
    var spyMap = [['about', 'how'], ['how', 'how'], ['features', 'features'], ['score', 'features'], ['plan', 'features'],
                  ['perks', 'features'], ['why', 'why'], ['faq', 'faq'], ['pricing', 'pricing'], ['get', null]];
    var spySecs = spyMap.map(function (m) { return { el: document.getElementById(m[0]), key: m[1] }; })
      .filter(function (s) { return s.el; })
      .sort(function (a, b) { return a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1; });
    var spyCur, spyLock = false, spyTimer, spyQueued = false;
    function setActive(key) {
      if (key === spyCur) return;
      spyCur = key;
      navLinks.forEach(function (a) {
        var on = !!key && linkFor[key] === a;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }
    function spy() {
      spyQueued = false;
      if (spyLock) return;
      var key = null;
      spySecs.forEach(function (s) { if (s.el.getBoundingClientRect().top <= 140) key = s.key; });
      setActive(key);
    }
    window.addEventListener('scroll', function () {
      if (spyLock) { clearTimeout(spyTimer); spyTimer = setTimeout(function () { spyLock = false; spy(); }, 180); return; }
      if (!spyQueued) { spyQueued = true; window.requestAnimationFrame(spy); }
    }, { passive: true });
    window.addEventListener('resize', spy);
    navLinks.forEach(function (a) {
      a.addEventListener('click', function () {
        setActive(a.getAttribute('href').slice(1));
        spyLock = true;
        clearTimeout(spyTimer);
        spyTimer = setTimeout(function () { spyLock = false; spy(); }, 450);
      });
    });
    spy();
  }

  /* FAQ: after picking another category, if the top of its answers has scrolled out of view,
     bring it back just under the navbar (and under the pinned category bar on phones) */
  var faqScroll = document.getElementById('faqScroll');
  var faqTabs = document.getElementById('faqTabs');
  if (faqScroll && faqTabs) {
    faqTabs.addEventListener('shown.bs.tab', function () {
      var bar = window.innerWidth < 992 ? faqTabs.closest('.faq-col').offsetHeight : 0;
      var top = faqScroll.getBoundingClientRect().top + window.scrollY - (nav ? nav.offsetHeight : 0) - bar - 16;
      if (window.scrollY > top) window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    });
  }

  var panel = document.getElementById('navPanel');
  if (panel && window.bootstrap) {
    [].forEach.call(panel.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () {
        if (panel.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(panel).hide();
      });
    });
  }


  /* ---------- Scroll-driven tour ("Cash, plans and cover in one app") ----------
     The track is tall and its content is sticky. As you scroll through the
     track the active step (tab + phone) changes. Clicking a tab scrolls to it. */
  var track = document.getElementById('tourTrack');
  if (track) {
    var sticky = track.querySelector('.tour-sticky');
    var tabs = [].slice.call(track.querySelectorAll('#tourTabs .nav-link'));
    var stages = [].slice.call(track.querySelectorAll('.tour-stage'));
    var capT = document.getElementById('tourCapT');
    var capD = document.getElementById('tourCapD');
    var n = tabs.length, cur = -1, pending = false;
    var TOPGAP = 72; /* height of the sticky navbar */

    function isSticky() { return window.getComputedStyle(sticky).position === 'sticky'; }

    function setStep(i) {
      if (i === cur) return;
      cur = i;
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
      });
      stages.forEach(function (s, k) {
        s.classList.toggle('is-on', k === i);
        s.classList.toggle('is-before', k < i);
        s.setAttribute('aria-hidden', k === i ? 'false' : 'true');
      });
      if (capT && capD) {
        capT.textContent = tabs[i].querySelector('b').textContent;
        capD.textContent = tabs[i].querySelector('.desc').textContent;
      }
    }

    function update() {
      pending = false;
      if (!isSticky()) { track.style.setProperty('--tp', 0); return; }
      var r = track.getBoundingClientRect();
      var range = track.offsetHeight - sticky.offsetHeight;
      if (range <= 0) return;
      var p = Math.min(1, Math.max(0, (TOPGAP - r.top) / range));
      var f = Math.min(n - 0.0001, p * n);
      var i = Math.floor(f);
      setStep(i);
      track.style.setProperty('--tp', p.toFixed(3));
      tabs[i].style.setProperty('--p', (f - i).toFixed(3));
      track.classList.toggle('past', p > 0.04);
    }
    function queue() { if (!pending) { pending = true; window.requestAnimationFrame(update); } }

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        if (!isSticky()) { setStep(i); return; }
        var r = track.getBoundingClientRect();
        var range = track.offsetHeight - sticky.offsetHeight;
        var y = window.pageYOffset + r.top - TOPGAP + range * ((i + 0.5) / n);
        window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        var j = (i + d + n) % n;
        tabs[j].focus();
        tabs[j].click();
      });
    });
    setStep(0);
    update();
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
