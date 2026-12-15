/* Otis legal pages: menu shadow, back-to-top, contents highlight + smooth scroll, opt-out form.
   Set OPT_OUT_ENDPOINT to the URL that receives opt-out requests (leave empty to only show the confirmation). */
(function () {
  'use strict';
  var OPT_OUT_ENDPOINT = '';
  var nav = document.getElementById('mainNav'), top = document.getElementById('backTop');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('scrolled', y > 8);
    if (top) top.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  var links = [].slice.call(document.querySelectorAll('.toc-link'));
  var secs = [].slice.call(document.querySelectorAll('.legal-section'));
  function spy() {
    var line = window.scrollY + 140, cur = secs.length ? secs[0].id : '';
    secs.forEach(function (s) { if (s.offsetTop <= line) cur = s.id; });
    links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + cur); });
  }
  window.addEventListener('scroll', spy, { passive: true }); spy();
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.pageYOffset - 90, behavior: 'smooth' });
      history.pushState(null, '', a.getAttribute('href'));
    });
  });

  var form = document.getElementById('optOutForm');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    function done() { form.classList.add('d-none'); document.getElementById('optOutOk').classList.add('show'); }
    if (!OPT_OUT_ENDPOINT) { done(); return; }
    fetch(OPT_OUT_ENDPOINT, { method: 'POST', body: new FormData(form) }).then(done).catch(function () {
      alert('Sorry, we could not send your request. Please email app@otis.com.');
    });
  });
})();
