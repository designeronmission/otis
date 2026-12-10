(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => {const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t);};
  const TAU = Math.PI * 2;
  const PW = 756, PH = 1636;           /* framed phone image, in px */

  $$('[data-img]').forEach(i => {i.src = IMG[i.dataset.img];});

  /* links: anything left empty shows as "coming soon" */
  const ok = u => /^https:\/\//.test(u || '') || /^mailto:/.test(u || '');
  function linkList(ul, items) {
    if (!ul) return;   /* the footer now builds its own lists in js/site-extras.js */
    ul.append(...Object.entries(items).map(([name, url]) => {
      const li = document.createElement('li');
      if (ok(url)) {const a = document.createElement('a'); a.href = url; a.textContent = name; a.rel = 'noopener'; li.append(a);}
      else {li.className = 'pending'; li.textContent = name + ' (coming soon)';}
      return li;
    }));
  }
  linkList($('#socials'), SITE.socials);
  linkList($('#legal'), {'Privacy policy': SITE.privacyUrl, 'Terms of use': SITE.termsUrl});
  linkList($('#support'), {'Contact support': SITE.supportUrl});
  linkList($('#support-foot'), {'Contact support': SITE.supportUrl});
  if (SITE.supportHours) {['#hours-foot'].forEach(id => {const h = $(id); if (!h) return; h.textContent = 'Support hours: ' + SITE.supportHours; h.hidden = false;});}

  /* tabs (WAI-ARIA tab pattern: arrows, Home, End) */
  function selectTab(root, id, focus) {
    $$('[role=tab]', root).forEach(t => {const on = t.id === 't-' + id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus();});
    $$('[role=tabpanel]', root).forEach(p => p.hidden = p.id !== 'p-' + id);
  }
  $$('[data-tabs]').forEach(root => {
    const tabs = $$('[role=tab]', root);
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => selectTab(root, t.id.slice(2)));
      t.addEventListener('keydown', e => {
        const k = {ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1}[e.key];
        if (k === undefined) return; e.preventDefault(); selectTab(root, tabs[(k + tabs.length) % tabs.length].id.slice(2), true);
      });
    });
  });
/*   $$('[data-tab]').forEach(a => a.addEventListener('click', () => selectTab($('#devices [data-tabs]') || $('#devices'), a.dataset.tab))); */

  /* screen readout and dual-screen detection */
  const dualH = matchMedia('(horizontal-viewport-segments: 2)'), dualV = matchMedia('(vertical-viewport-segments: 2)');
  function readout() {
    const posture = dualH.matches ? 'dual-screen, side by side' : dualV.matches ? 'dual-screen, stacked' : '';
    $('#now').textContent = 'Your screen right now: ' + innerWidth + ' \u00d7 ' + innerHeight + (posture ? ' (' + posture + ')' : '');
  }
/*   readout(); let rdT; addEventListener('resize', () => {clearTimeout(rdT); rdT = setTimeout(readout, 200);});
  if (dualH.matches || dualV.matches) selectTab($('#devices [data-tabs]'), 'dual'); */

  /* header: menu and scroll progress */
  /* the menu button and panel are Bootstrap's collapse (data-bs-toggle="collapse" in index.html) */
  const mb = $('#menu-btn'), mp = $('#hdr-panel');
  const menu = bootstrap.Collapse.getOrCreateInstance(mp, {toggle: false});
  mp.addEventListener('click', e => {if (e.target.closest('a')) menu.hide();});
  addEventListener('keydown', e => {if (e.key === 'Escape' && mp.classList.contains('show')) {menu.hide(); mb.focus();} });
  const hb = $('#hdr-bar');
  addEventListener('scroll', () => {
    const m = document.documentElement.scrollHeight - innerHeight; hb.style.transform = 'scaleX(' + (m > 0 ? scrollY / m : 0) + ')';
  }, {passive: true});   /* the active menu link is handled in js/scrollspy.js */
  if (SITE.supportHours) {const h = $('#hours'); h.textContent = 'Support hours: ' + SITE.supportHours; h.hidden = false;}
  if (SITE.compatNote) {const c = $('#compat'); c.textContent = SITE.compatNote; c.hidden = false;}
  $$('.store').forEach(a => {
    const url = a.dataset.store === 'ios' ? (SITE.iosUrl || SITE.appUrl) : (SITE.androidUrl || SITE.appUrl);
    if (ok(url)) {a.href = url; a.rel = 'noopener';}
    a.addEventListener('click', e => {
      if (ok(url)) return;
      e.preventDefault(); a.closest('section').querySelector('.status').textContent = "The download link isn't available yet.";
    });
  });
  if (ok(SITE.appUrl) && window.qrcode) {
    try {const q = qrcode(0, 'M'); q.addData(SITE.appUrl); q.make(); $('#qr').innerHTML = q.createSvgTag(4, 0); $('#qr-card').hidden = false;} catch (e) {console.warn('QR failed', e);}
  }

  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const wantsMotion = () => !mq.matches && innerHeight >= 540;
  let motion = false;

  /* ===== 3D phone: Three.js, with a CSS 3D fallback ===== */
  function roundedShape(w, h, r) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  function planeFrom(w, h, r) {
    const g = new THREE.ShapeGeometry(roundedShape(w, h, r), 24);
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5);
    return g;
  }
  function threePhone(host, key) {
    const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 10, 20000), phone = new THREE.Group();
    scene.add(phone, new THREE.AmbientLight(0xffffff, 1.5));
    const lightA = new THREE.DirectionalLight(0xffffff, 2.4); lightA.position.set(-1, 1, 1.4); scene.add(lightA);
    const rim = new THREE.DirectionalLight(0xff7a1a, 2.2); rim.position.set(1.6, -.4, .3); scene.add(rim);
    const D = 70;
    const bodyGeo = new THREE.ExtrudeGeometry(roundedShape(PW - 16, PH - 16, 98), {depth: D - 16, bevelEnabled: true, bevelThickness: 8, bevelSize: 6, bevelSegments: 4, curveSegments: 24});
    bodyGeo.translate(0, 0, -(D - 16) / 2);
    phone.add(new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({color: 0x5a6783, metalness: .55, roughness: .36})));
    let dirty = true;
    const texture = (src, mat) => {
      const im = new Image(); im.crossOrigin = 'anonymous';
      im.onload = () => {const t = new THREE.Texture(im); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); t.needsUpdate = true; mat.map = t; mat.visible = true; mat.needsUpdate = true; dirty = true;};
      im.src = src;
    };
    const screenMat = new THREE.MeshBasicMaterial({transparent: true, toneMapped: false, visible: false});
    const front = new THREE.Mesh(planeFrom(PW, PH, 104), screenMat); front.position.z = D / 2 + 1.5; phone.add(front);
    const back = new THREE.Mesh(planeFrom(PW - 24, PH - 24, 92), new THREE.MeshStandardMaterial({color: 0x06204f, metalness: .35, roughness: .45}));
    back.position.z = -D / 2 - 1.5; back.rotation.y = Math.PI; phone.add(back);
    const logoMat = new THREE.MeshBasicMaterial({transparent: true, toneMapped: false, visible: false});
    const LW = PW * .66, logo = new THREE.Mesh(new THREE.PlaneGeometry(LW, LW * IMG.logo_ar), logoMat); logo.position.z = -D / 2 - 3; logo.rotation.y = Math.PI; phone.add(logo);
    texture(IMG[key], screenMat); texture(IMG.logo, logoMat);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.append(renderer.domElement);
    let W = 0, H = 0, last = '';
    return {
      place(x, y, h, rx, ry, rz) {
        const w = host.clientWidth, hh = host.clientHeight; if (!w || !hh) return;
        if (w !== W || hh !== H) {W = w; H = hh; renderer.setSize(W, H, false); cam.aspect = W / H; cam.position.z = H / 2 / Math.tan(cam.fov * Math.PI / 360); cam.far = cam.position.z + 6000; cam.updateProjectionMatrix(); dirty = true;}
        const sig = [x, y, h, rx, ry, rz].map(v => v.toFixed(3)).join();
        if (sig === last && !dirty) return; last = sig; dirty = false;
        const s = h / PH; phone.scale.setScalar(s); phone.position.set(x - W / 2, H / 2 - y, -(D / 2 + 1.5) * s); phone.rotation.set(rx, ry, rz);
        renderer.render(scene, cam);
      }
    };
  }
  function cssPhone(host, key) {
    const wrap = document.createElement('div'); wrap.className = 'css3d'; wrap.setAttribute('aria-hidden', 'true');
    const obj = document.createElement('div'); obj.className = 'obj'; wrap.append(obj);
    const slabs = [];
    for (let i = 0; i < 9; i++) {const d = document.createElement('div'); d.className = 'slab'; obj.append(d); slabs.push(d);}
    const back = document.createElement('div'); back.className = 'back'; const l = new Image(); l.src = IMG.logo; l.alt = ''; back.append(l); obj.append(back);
    const front = new Image(); front.src = IMG[key]; front.alt = ''; front.className = 'front'; obj.append(front);
    host.append(wrap);
    return {
      place(x, y, h, rx, ry, rz) {
        const w = h * PW / PH, t = h * .043;
        obj.style.width = w + 'px'; obj.style.height = h + 'px';
        wrap.style.perspectiveOrigin = x + 'px ' + y + 'px';
        slabs.forEach((s, i) => {s.style.transform = `translateZ(${-t * (i + .6) / 10}px) scale(.985)`;});
        back.style.transform = `translateZ(${-t}px) rotateY(180deg)`;
        front.style.transform = 'translateZ(0.5px)';
        obj.style.transform = `translate3d(${x - w / 2}px,${y - h / 2}px,0) rotateX(${-rx}rad) rotateY(${ry}rad) rotateZ(${-rz}rad)`;
      }
    };
  }
  function makePhone(host, key) {
    if (window.THREE && location.protocol !== 'file:') {try {return threePhone(host, key);} catch (e) {console.warn('WebGL unavailable, using CSS 3D', e);} }
    return cssPhone(host, key);
  }

  /* drag with inertia; arrow keys for keyboard users */
  function dragger(el) {
    const s = {rx: 0, ry: 0, vx: 0, vy: 0, down: false, idle: 0};
    let px = 0, py = 0;
    el.addEventListener('pointerdown', e => {s.down = true; px = e.clientX; py = e.clientY; s.vx = s.vy = 0; try {el.setPointerCapture(e.pointerId);} catch (_) { } });
    el.addEventListener('pointermove', e => {
      if (!s.down) return;
      s.vy = (e.clientX - px) * .009; s.vx = (e.clientY - py) * .004; px = e.clientX; py = e.clientY;
      s.ry += s.vy; s.rx = clamp(s.rx + s.vx, -.55, .55); s.idle = performance.now(); schedule();
    });
    const up = () => {s.down = false; s.idle = performance.now(); schedule();};
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', e => {
      const k = {ArrowLeft: [0, -.35], ArrowRight: [0, .35], ArrowUp: [-.15, 0], ArrowDown: [.15, 0]}[e.key];
      if (e.key === 'Home') {s.rx = s.ry = 0;} else if (!k) return; else {s.rx = clamp(s.rx + k[0], -.55, .55); s.ry += k[1];}
      e.preventDefault(); s.idle = performance.now(); schedule();
    });
    s.step = () => {
      if (s.down) return;
      if (!mq.matches) {s.ry += s.vy; s.rx = clamp(s.rx + s.vx, -.55, .55); s.vy *= .93; s.vx *= .85;}
      if (!mq.matches && performance.now() - s.idle > 2600) {const home = Math.round(s.ry / TAU) * TAU; s.ry = lerp(s.ry, home, .045); s.rx = lerp(s.rx, 0, .045);}
    };
    s.front = () => s.ry - Math.round(s.ry / TAU) * TAU;
    return s;
  }

  /* ===== elements ===== */
  const wash = $('.wash'), journey = $('.journey'), stage = $('.stage'), bgDark = $('.bg-dark'), hero = $('.hero'), heroCopy = $('.hero-copy'),
    heroSlot = $('.hero-slot'), heroGrab = $('.grab', heroSlot), features = $('.features'), deck = $('.deck'), cards = $$('.card'),
    cardImg = $('.a-phone img'), heading = $('#h-feat'), controls = $('.controls'), dots = $$('.dot'), phrases = $$('.phrases span');
  const N = cards.length;

  const heroHost = document.createElement('div'); heroHost.className = 'p3d'; heroSlot.prepend(heroHost);
  const heroPhone = makePhone(heroHost, 'dash'), endPhone = makePhone($('#phone-end'), 'dash');
  const heroDrag = dragger(heroGrab), endDrag = dragger($('.fi-slot .grab'));

  /* layout position inside the stage, ignoring CSS transforms */
  function offsetIn(el, root) {
    let x = 0, y = 0, n = el;
    while (n && n !== root) {x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent;}
    return {x, y, w: el.offsetWidth, h: el.offsetHeight};
  }

  /* ===== particle ring ===== */
  const ringCanvas = $('.st-stage .ring'), stStage = $('.st-stage');
  const mouse = {x: -9999, y: -9999, nx: 0, ny: 0};
  stStage.addEventListener('pointermove', e => {const r = stStage.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.nx = mouse.x / r.width - .5; mouse.ny = mouse.y / r.height - .5; schedule();});
  stStage.addEventListener('pointerleave', () => {mouse.x = mouse.y = -9999; mouse.nx = mouse.ny = 0;});

  const COUNT = innerWidth < 700 ? 1300 : 2800;
  const seeds = Array.from({length: COUNT}, (_, i) => {
    const rnd = k => {const v = Math.sin((i + 1) * k) * 43758.5453; return v - Math.floor(v);};
    const spread = Math.pow(rnd(78.233), 2) * (rnd(3.17) > .5 ? 1 : -1);
    return {a: rnd(12.9898) * TAU, r: 1 + spread * .24, z: (rnd(39.425) - .5) * .2, ox: 0, oy: 0, pale: i % 9 === 0};
  });
  let ring3 = null, ctx2d = null;
  if (window.THREE) {
    try {
      const renderer = new THREE.WebGLRenderer({canvas: ringCanvas, antialias: true, alpha: true});
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
      const geo = new THREE.BufferGeometry(), pos = new Float32Array(COUNT * 3), col = new Float32Array(COUNT * 3);
      seeds.forEach((s, i) => col.set(s.pale ? [.75, .86, 1] : [1, .5, .1], i * 3));
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const points = new THREE.Points(geo, new THREE.PointsMaterial({size: 2.4 * Math.min(devicePixelRatio, 2), sizeAttenuation: false, vertexColors: true, transparent: true, opacity: .88, depthWrite: false}));
      points.frustumCulled = false; scene.add(points);
      ring3 = {renderer, scene, cam, geo, pos, W: 0, H: 0};
    } catch (e) {console.warn('Ring: WebGL unavailable', e);}
  }
  if (!ring3) ctx2d = ringCanvas.getContext('2d');
  let tiltX = 0, tiltY = 0;
  function drawRing(time) {
    if (!ring3 && !ctx2d) return;
    const W = stStage.clientWidth, H = stStage.clientHeight, dpr = Math.min(devicePixelRatio, 2);
    if (ring3 && (ring3.W !== W || ring3.H !== H)) {ring3.W = W; ring3.H = H; ring3.renderer.setSize(W, H, false); Object.assign(ring3.cam, {left: -W / 2, right: W / 2, top: H / 2, bottom: -H / 2}); ring3.cam.updateProjectionMatrix();}
    if (ctx2d) {if (ringCanvas.width !== Math.round(W * dpr) || ringCanvas.height !== Math.round(H * dpr)) {ringCanvas.width = Math.round(W * dpr); ringCanvas.height = Math.round(H * dpr);} ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0); ctx2d.clearRect(0, 0, W, H);}
    tiltX = lerp(tiltX, mouse.ny, .06); tiltY = lerp(tiltY, mouse.nx, .06);
    const R = Math.min(W * .46, H * .42), spin = mq.matches ? 0 : time * .00009;
    const ax = 1.02 + tiltX * .9, ay = tiltY * .9;
    seeds.forEach((s, i) => {
      const a = s.a + spin * (2 - s.r);
      let x = Math.cos(a) * s.r * R, y = Math.sin(a) * s.r * R, z = s.z * R;
      const y1 = y * Math.cos(ax) - z * Math.sin(ax), z1 = y * Math.sin(ax) + z * Math.cos(ax);
      const x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
      let sx = W / 2 + x2, sy = H / 2 + y1;
      const dx = sx - mouse.x, dy = sy - mouse.y, d = Math.hypot(dx, dy);
      let tx = 0, ty = 0;
      if (d < 140 && !mq.matches) {const f = (1 - d / 140) * 70; tx = dx / (d || 1) * f; ty = dy / (d || 1) * f;}
      s.ox = lerp(s.ox, tx, .12); s.oy = lerp(s.oy, ty, .12); sx += s.ox; sy += s.oy;
      if (ring3) ring3.pos.set([sx - W / 2, H / 2 - sy, 0], i * 3);
      else {ctx2d.fillStyle = s.pale ? '#BFDBFF' : '#FF7F1A'; ctx2d.globalAlpha = .45 + .45 * clamp(.5 + z1 / R); ctx2d.fillRect(sx, sy, 2, 2);}
    });
    if (ring3) {ring3.geo.attributes.position.needsUpdate = true; ring3.renderer.render(ring3.scene, ring3.cam);}
  }

  /* ===== scroll scenes ===== */
  const statement = $('.statement'), stLines = $$('#h-st span'),
    showcase = $('.showcase'), scStage = $('.sc-stage'), track = $('.track'), slides = $$('.slide'),
    finale = $('.finale'), fiStage = $('.fi-stage'), bloom = $('.bloom'), fiSlot = $('.fi-slot'), fiCopy = $('.fi-copy');

  const MORPH = 1.0, HOLD = .3, PER = .55; /* in viewport heights */
  let vh = innerHeight, travel = 0;
  function layout() {
    motion = wantsMotion();
    document.documentElement.classList.toggle('motion', motion);
    bgDark.hidden = wash.hidden = !motion;
    hero.classList.toggle('darkbg', !motion);
    /* motion: phone draws over the whole stage; static: inside the hero slot */
    if (motion) {heroHost.classList.add('layer'); stage.append(heroHost);}
    else {heroHost.classList.remove('layer'); heroSlot.prepend(heroHost);}
    vh = motion ? stage.offsetHeight || innerHeight : innerHeight;
    journey.style.height = motion ? vh * (1 + MORPH + HOLD + PER * (N - 1) + .35) + 'px' : '';
    /* the static row of cards scrolls sideways, so keyboard users need to reach it */
    if (motion) deck.removeAttribute('tabindex'); else deck.tabIndex = 0;
    if (!motion) {
      [heroCopy, heading, controls, features, bloom, fiCopy, track, ...stLines, ...cards].forEach(el => el.removeAttribute('style'));
      cards.forEach(c => c.removeAttribute('aria-current'));
      $$('.plx,.shot img').forEach(el => el.style.transform = '');
      showcase.style.height = '';
    } else {
      travel = Math.max(0, track.scrollWidth - innerWidth);
      showcase.style.height = vh + travel + 'px';
    }
    schedule();
  }
  const topOf = el => el.getBoundingClientRect().top + scrollY;
  const cardScroll = i => topOf(journey) + vh * (MORPH + HOLD * .5 + PER * i);

  function drawJourney() {
    if (!motion) {
      const W = heroHost.clientWidth, H = heroHost.clientHeight;
      heroPhone.place(W / 2, H / 2, Math.min(H * .94, W * .86 * PH / PW), heroDrag.rx + .03, heroDrag.ry - .28, -.04);
      return;
    }
    const s = -journey.getBoundingClientRect().top / vh;
    const m = clamp(s / MORPH), e = smooth(0, 1, m), arc = Math.sin(Math.PI * e);

    /* carousel position, easing into each card */
    const raw = clamp((s - MORPH - HOLD) / PER, 0, N - 1), base = Math.floor(raw);
    const posn = base + smooth(.18, .82, raw - base);
    const active = Math.round(posn);

    bgDark.style.opacity = 1 - smooth(.25, .85, e);
    wash.style.opacity = smooth(.12, .5, e) * (1 - smooth(.55, .97, e));
    heroCopy.style.opacity = 1 - smooth(0, .3, e);
    heroCopy.style.transform = `translateY(${-60 * smooth(0, .4, e)}px)`;
    heroCopy.style.pointerEvents = e > .25 ? 'none' : '';
    heroGrab.style.pointerEvents = e > .25 ? 'none' : '';
    heading.style.opacity = controls.style.opacity = smooth(.78, 1, e);
    controls.style.pointerEvents = e > .85 ? '' : 'none';
    features.style.zIndex = m >= .999 ? 7 : 3;

    /* ring of cards */
    const cw = cards[0].offsetWidth, radius = Math.max(cw * 1.28, Math.min(innerWidth * .34, 470));
    cards.forEach((c, i) => {
      const a = (i - posn) * TAU / N, depth = (Math.cos(a) + 1) / 2;
      let tf = `translate3d(${Math.sin(a) * radius}px,0,${(Math.cos(a) - 1) * radius * .72}px) rotateY(${a * 34 / (TAU / N)}deg)`;
      let op = smooth(.02, .3, depth);
      c.style.setProperty('--veil', (1 - depth) * .82);
      if (i === 0 && e < 1) {tf = `rotateZ(${-9 * arc}deg) rotateY(${-22 * arc}deg) scale(${lerp(1.22, 1, smooth(.4, 1, e))})`; op = smooth(.52, .9, e);}
      else if (e < 1) op *= smooth(.8, 1, e);
      c.style.transform = tf; c.style.opacity = op; c.style.zIndex = Math.round(depth * 100);
      if (i === active) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
    });
    dots.forEach((d, i) => d.setAttribute('aria-current', i === active));

    const span = clamp((s - .45) / (MORPH + HOLD + PER * (N - 1)));
    phrases.forEach((p, i) => {
      const room = Math.max(0, p.offsetWidth - innerWidth), dir = i % 2 ? 1 : -1;
      const from = dir < 0 ? innerWidth * .35 : -room - innerWidth * .35, to = dir < 0 ? -room - innerWidth * .12 : innerWidth * .12;
      p.style.transform = `translateX(${lerp(from, to, span)}px)`;
      p.parentNode.style.opacity = smooth(.65, 1, e);
    });

    /* phone: hero position to the front card's screen */
    const done = m >= .999;
    heroHost.style.visibility = done ? 'hidden' : 'visible';
    cardImg.style.opacity = done ? 1 : 0;
    if (done) return;
    const a = offsetIn(heroSlot, stage), narrow = innerWidth <= 820;
    const ah = Math.min(a.h * .96, a.w * (narrow ? .8 : .88) * PH / PW);
    const ax = a.x + a.w / 2, ay = a.y + a.h / 2;
    /* card art sits in a zero-height deck, shifted up by half the card (CSS translate) */
    const art = offsetIn(cardImg, deck), d = offsetIn(deck, stage);
    const bx = d.x + art.x + art.w / 2, by = d.y + art.y - cards[0].offsetHeight / 2 + art.h / 2;
    const keep = 1 - e;
    heroPhone.place(lerp(ax, bx, e), lerp(ay, by, e), lerp(ah, art.h, e),
      (heroDrag.rx + .04) * keep + .16 * arc, (heroDrag.front() - .3) * keep - .5 * arc, -.05 * keep - .17 * arc);
  }

  function drawStatement() {
    if (!motion) return;
    const r = statement.getBoundingClientRect(), p = clamp((vh * .55 - r.top) / (r.height - vh * .55));
    const k = smooth(0, .62, p), off = (1 - k) * innerWidth * .95;
    stLines[0].style.transform = `translateX(${-off}px)`; stLines[1].style.transform = `translateX(${off}px)`;
  }
  function drawShowcase() {
    if (!motion) return;
    const r = showcase.getBoundingClientRect(), p = travel ? clamp(-r.top / travel) : 0;
    track.style.transform = `translateX(${-p * travel}px)`;
    slides.forEach(sl => {
      const c = clamp((sl.offsetLeft + sl.offsetWidth / 2 - p * travel - innerWidth / 2) / innerWidth, -1.2, 1.2);
      $('.plx', sl).style.transform = `translateX(${c * -110}px)`;
      $('img', sl).style.transform = `translateX(${c * 46}px)`;
    });
  }
  function drawFinale() {
    const W = fiSlot.clientWidth, H = fiSlot.clientHeight;
    let p = 1;
    if (motion) {
      const r = finale.getBoundingClientRect();
      p = clamp((vh * .6 - r.top) / (r.height - vh * .6));
      const g = smooth(0, .62, p), at = innerWidth <= 820 ? '50% 34%' : '27% 52%';
      bloom.style.clipPath = `circle(${lerp(3, 150, g)}% at ${at})`;
      fiCopy.style.opacity = smooth(.45, .72, p);
      fiCopy.style.transform = `translateY(${(1 - smooth(.45, .75, p)) * 44}px)`;
    }
    const k = smooth(0, .75, p);
    endPhone.place(W / 2, H / 2, Math.min(H * .94, W * .82 * PH / PW) * lerp(.62, 1, k), endDrag.rx + .06, endDrag.ry + lerp(-1.1, .26, k), lerp(.28, .07, k));
  }
  $$('.fi-copy .store').forEach(el => el.addEventListener('focus', () => {
    if (motion && +fiCopy.style.opacity < .9) jump(topOf(finale) + finale.offsetHeight - vh, true);
  }));

  /* ===== frame loop: only draws what is on screen ===== */
  const visible = new Map([[journey, true], [statement, false], [showcase, false], [finale, false]]);
  const io = new IntersectionObserver(es => {es.forEach(e => visible.set(e.target, e.isIntersecting)); schedule();});
  visible.forEach((_, el) => io.observe(el));

  let lenis = null, queued = false;
  function frame(t) {
    queued = false;
    if (lenis) lenis.raf(t);
    if (visible.get(journey)) {heroDrag.step(); drawJourney();}
    if (visible.get(statement)) {drawStatement(); drawRing(t);}
    if (visible.get(showcase)) drawShowcase();
    if (visible.get(finale)) {endDrag.step(); drawFinale();}
    if (!mq.matches) schedule();
  }
  function schedule() {if (!queued) {queued = true; requestAnimationFrame(frame);} }

  /* ===== navigation ===== */
  function jump(y, instant) {
    if (lenis) lenis.scrollTo(y, {immediate: !!instant});
    else scrollTo({top: y, behavior: instant || mq.matches ? 'instant' : 'smooth'});
  }
  function targetY(id) {
    if (id === 'home') return 0;
    if (motion && id === 'features') return cardScroll(0);
    if (motion && id === 'get') return topOf(finale) + finale.offsetHeight - vh;
    /* phones: stop just below the fixed header so the section heading is not hidden under it */
    const off = innerWidth <= 900 ? Math.round(document.getElementById('hdr').offsetHeight - document.getElementById('hdr-panel').offsetHeight) : 0;   /* bar height, without the open menu panel */
    return topOf(document.getElementById(id)) - off;
  }
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    if (a.id === 'cta') return;
    const id = a.getAttribute('href').slice(1); if (!document.getElementById(id)) return;
    e.preventDefault(); jump(targetY(id)); history.replaceState(null, '', '#' + id);
    if (a.classList.contains('skip')) {features.tabIndex = -1; features.focus({preventScroll: true});}
  }));
  let current = 0;
  controls.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const now = Math.max(0, cards.findIndex(c => c.hasAttribute('aria-current')));
    current = b.dataset.i !== undefined ? +b.dataset.i : (now + +b.dataset.step + N) % N;
    jump(cardScroll(current));
  });
  controls.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const now = Math.max(0, cards.findIndex(c => c.hasAttribute('aria-current')));
    jump(cardScroll(clamp(now + (e.key === 'ArrowRight' ? 1 : -1), 0, N - 1)));
  });
  /* keyboard focus brings hidden scenes into view */
  const byKeyboard = el => el.matches(':focus-visible');
  controls.addEventListener('focusin', e => {if (motion && byKeyboard(e.target) && +controls.style.opacity < .9) jump(cardScroll(0), true);});
  heroCopy.addEventListener('focusin', e => {if (motion && byKeyboard(e.target) && +heroCopy.style.opacity < .9) jump(0, true);});
  slides.forEach(sl => sl.addEventListener('focus', () => {
    if (!motion || !byKeyboard(sl)) return;
    requestAnimationFrame(() => {scStage.scrollLeft = 0; jump(topOf(showcase) + clamp(sl.offsetLeft - (innerWidth - sl.offsetWidth) / 2, 0, travel), true);});
  }));

  if (window.Lenis && !mq.matches) lenis = new Lenis({lerp: .1, smoothWheel: true});
  addEventListener('scroll', schedule, {passive: true});
  let rt; addEventListener('resize', () => {clearTimeout(rt); rt = setTimeout(layout, 80);});
  mq.addEventListener('change', () => {if (mq.matches && lenis) {lenis.destroy(); lenis = null;} layout();});
  addEventListener('load', layout);
  if (document.fonts) document.fonts.ready.then(layout);
  layout();
})();
