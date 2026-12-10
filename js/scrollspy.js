/* ===== SCROLL-SPY: the menu link of the section you are reading becomes active =====
   Works for the top menu and for the phone menu panel.
   To change which parts of the page belong to which menu link, edit the SPY list below.
     link : the menu link's href
     from : where the group starts (a CSS selector, or a function that returns a page position in px)
     to   : the section where the group ends (its bottom edge). Leave it out to use the "from" section.
   While you are on the hero or on the final download area, no link is active. */
const SPY = [
  /* Features covers the scrolling phone cards, the statement and "A closer look".
     With motion on, the cards only appear after the hero has morphed, so it starts a little later. */
  {link: '#features',  from: () => document.documentElement.classList.contains('motion') ? spyTop('.journey') + innerHeight * 1.15 : spyTop('#features'), to: '#closer'},
  {link: '#how',       from: '#how',       to: '#perks'},      /* how it works, scores, offers */
  {link: '#foldscape', from: '#foldscape', to: '#devices'},    /* flip, fold, tablet, device tabs */
  {link: '#why',       from: '#why'},
  {link: '#pricing',   from: '#pricing'},
  {link: '#faq',       from: '#faq'}
];
const SPY_PROBE = .35;   /* the reading line, as a share of the screen height from the top (.35 = a little above the middle) */

function spyTop(sel) {const el = document.querySelector(sel); return el ? el.getBoundingClientRect().top + scrollY : NaN;}

(() => {
  const links = [...document.querySelectorAll('.hdr nav a, .hdr-panel a')].filter(a => !a.classList.contains('btn'));
  const start = it => typeof it.from === 'function' ? it.from() : spyTop(it.from);
  const end = it => {const el = document.querySelector(it.to || it.from); return el ? el.getBoundingClientRect().bottom + scrollY : NaN;};
  let queued = false, shown;

  function update() {
    queued = false;
    const y = scrollY + innerHeight * SPY_PROBE;
    let cur = null;
    SPY.forEach(it => {if (y >= start(it) && y < end(it)) cur = it.link;});
    if (cur === shown) return;
    shown = cur;
    links.forEach(a => {
      const on = a.getAttribute('href') === cur;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  const queue = () => {if (!queued) {queued = true; requestAnimationFrame(update);} };
  addEventListener('scroll', queue, {passive: true});
  addEventListener('resize', queue);
  addEventListener('load', queue);
  update();
})();
