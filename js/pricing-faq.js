/* pricing section and tabbed FAQ, built from the PRICING and FAQ lists near the top of the page */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const mk = (tag, cls, attrs) => {const e = document.createElement(tag); if (cls) e.className = cls; if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e;};
  const support = /^(https?:\/\/|mailto:)/i.test(SITE.supportUrl || '') ? SITE.supportUrl : '#help';
  const fill = h => h.replace(/\{support\}/g, support).replace(/\{price\}/g, PRICING.price);

  /* pricing */
  const cards = $('#pr-cards');
  const card = (cls, label, big, small, body, cta) => {
    const c = mk('article', 'pr-card ' + cls); c.innerHTML = '<h3>' + label + '</h3><p class="pr-price"><strong>' + big + '</strong>' + (small ? '<span>' + small + '</span>' : '') + '</p>' + body;
    if (cta) {const a = mk('a', 'btn btn-p', {href: '#get'}); a.textContent = 'Get Otis'; c.append(a);} cards.append(c);
  };
  card('pr-main', 'Membership', PRICING.price, PRICING.per, '<ul class="pr-list">' + PRICING.includes.map(i => '<li>' + i + '</li>').join('') + '</ul><p class="pr-small">' + PRICING.small + '</p>', true);

  /* faq */
  const tabs = $('#fq-tabs'), panes = $('#fq-panes'), tabEls = [];
  const show = i => tabEls.forEach((t, k) => {
    const on = k === i; t.classList.toggle('active', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    $('#' + t.getAttribute('aria-controls')).hidden = !on;
  });
  FAQ.forEach((cat, i) => {
    const t = mk('button', 'fq-tab', {type: 'button', role: 'tab', id: 'fq-tab-' + cat.id, 'aria-controls': 'fq-pane-' + cat.id, 'aria-selected': 'false', tabindex: '-1'});
    const name = mk('span'); name.textContent = cat.title; const n = mk('small'); n.textContent = cat.items.length; t.append(name, n);
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', e => {
      const k = {ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: FAQ.length - 1}[e.key];
      if (k === undefined) return; e.preventDefault(); const j = (k + FAQ.length) % FAQ.length; show(j); tabEls[j].focus();
    });
    tabs.append(t); tabEls.push(t);

    const pane = mk('div', 'fq-pane', {role: 'tabpanel', id: 'fq-pane-' + cat.id, 'aria-labelledby': t.id});
    const h = mk('h3', 'fq-title'); h.textContent = cat.title; pane.append(h);
    const acc = mk('div', 'fq-acc');
    cat.items.forEach((qa, k) => {
      const id = 'fq-' + cat.id + '-' + k, item = mk('div', 'fq-item');
      const hq = mk('h4'), b = mk('button', 'fq-q', {type: 'button', id: id + '-q', 'aria-expanded': 'false', 'aria-controls': id}); b.textContent = qa[0]; hq.append(b);
      const a = mk('div', 'fq-a', {id: id, role: 'region', 'aria-labelledby': id + '-q'});
      const inner = mk('div', 'fq-a-in'), body = mk('div', 'fq-a-body'); body.innerHTML = fill(qa[1]); inner.append(body); a.append(inner);
      b.addEventListener('click', () => {
        const open = item.classList.contains('open');
        acc.querySelectorAll('.fq-item.open').forEach(o => {o.classList.remove('open'); o.querySelector('.fq-q').setAttribute('aria-expanded', 'false');});
        if (!open) {item.classList.add('open'); b.setAttribute('aria-expanded', 'true');}
      });
      item.append(hq, a); acc.append(item);
    });
    pane.append(acc); panes.append(pane);
  });
  show(0);
  const first = $('#fq-pane-' + FAQ[0].id + ' .fq-item'); if (first) {first.classList.add('open'); first.querySelector('.fq-q').setAttribute('aria-expanded', 'true');}
  $('#fq-support-desc').textContent = 'Have a question, need help with your account, or just want to say hello?' + (SITE.supportHours ? ' Our support team is happy to help.' : ' Our support team is available Monday through Friday, 9:00 AM to 6:00 PM ET.');
})();
