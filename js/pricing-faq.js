/* pricing section and tabbed FAQ, built from the PRICING and FAQ lists near the top of the page */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const mk = (tag, cls, attrs) => {const e = document.createElement(tag); if (cls) e.className = cls; if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e;};
  const support = /^(https?:\/\/|mailto:)/i.test(SITE.supportUrl || '') ? SITE.supportUrl : '#faq';
  const fill = h => h.replace(/\{support\}/g, support).replace(/\{price\}/g, PRICING.price);

  /* pricing */
  const cards = $('#pr-cards');
  const card = (cls, label, big, small, body, cta) => {
    const c = mk('article', 'pr-card ' + cls); c.innerHTML = '<h3>' + label + '</h3><p class="pr-price"><strong>' + big + '</strong>' + (small ? '<span>' + small + '</span>' : '') + '</p>' + body;
    if (cta) {const a = mk('a', 'btn btn-p', {href: '#get'}); a.textContent = 'Get Otis'; c.append(a);} cards.append(c);
  };
  card('pr-main', 'Membership', PRICING.price, PRICING.per, '<ul class="pr-list">' + PRICING.includes.map(i => '<li>' + i + '</li>').join('') + '</ul><p class="pr-small">' + PRICING.small + '</p>', true);

  /* faq: Bootstrap nav-pills (vertical tabs) + Bootstrap accordion, built from the FAQ list in js/config.js */
  const tabs = $('#fq-tabs'), panes = $('#fq-panes');
  FAQ.forEach((cat, i) => {
    const on = i === 0, pid = 'fq-pane-' + cat.id, tid = 'fq-tab-' + cat.id, accId = 'fq-acc-' + cat.id;
    const t = mk('button', 'nav-link fq-tab' + (on ? ' active' : ''), {type: 'button', role: 'tab', id: tid, 'data-bs-toggle': 'pill', 'data-bs-target': '#' + pid, 'aria-controls': pid, 'aria-selected': on ? 'true' : 'false'});
    const name = mk('span'); name.textContent = cat.title; const n = mk('small'); n.textContent = cat.items.length; t.append(name, n);
    tabs.append(t);

    const pane = mk('div', 'tab-pane fq-pane' + (on ? ' active' : ''), {role: 'tabpanel', id: pid, 'aria-labelledby': tid, tabindex: '0'});
    const h = mk('h3', 'fq-title'); h.textContent = cat.title; pane.append(h);
    const acc = mk('div', 'accordion fq-acc', {id: accId});
    cat.items.forEach((qa, k) => {
      const id = 'fq-' + cat.id + '-' + k, open = on && k === 0, item = mk('div', 'accordion-item fq-item');
      const hq = mk('h4', 'accordion-header');
      const b = mk('button', 'accordion-button fq-q' + (open ? '' : ' collapsed'), {type: 'button', id: id + '-q', 'data-bs-toggle': 'collapse', 'data-bs-target': '#' + id, 'aria-expanded': open ? 'true' : 'false', 'aria-controls': id});
      b.textContent = qa[0]; hq.append(b);
      const a = mk('div', 'accordion-collapse collapse fq-a' + (open ? ' show' : ''), {id: id, role: 'region', 'aria-labelledby': id + '-q', 'data-bs-parent': '#' + accId});
      const body = mk('div', 'accordion-body fq-a-body'); body.innerHTML = fill(qa[1]); a.append(body);
      item.append(hq, a); acc.append(item);
    });
    pane.append(acc); panes.append(pane);
  });
  /* picking another category: if the top of the answers has scrolled out of view, bring it back just under the header */
  tabs.addEventListener('shown.bs.tab', () => {
    const lay = $('#fq-layout'), hdr = document.getElementById('hdr'), bar = innerWidth <= 900 ? $('.fq-side').offsetHeight : 0;
    const top = lay.getBoundingClientRect().top + scrollY - hdr.offsetHeight - bar - 16;
    if (scrollY > top) scrollTo({top: Math.max(0, top), behavior: 'instant'});
  });
  $('#fq-support-desc').textContent = 'Have a question, need help with your account, or just want to say hello?' + (SITE.supportHours ? ' Our support team is happy to help.' : ' Our support team is available Monday through Friday, 9:00 AM to 6:00 PM ET.');
})();
