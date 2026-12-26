(() => {
  const NAMES = SCREENS.names, TOP = SCREENS.top; // TOP[side][i] = 'dark' | 'light' status-bar ink
  const canvas = document.getElementById('stage'), ctx = canvas.getContext('2d', { alpha: false });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dialog = document.getElementById('pair');
  const PW = 414, PH = 868, PAD = 60, ZOOM = 1.04; // phone incl. bezel, room for its shadow
  let W, H, D, S, cols, lens, tiles, wash, ground, off, octx, shade;
  const imgs = { plain: [], skill: [] };

  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const rr = (c, x, y, w, h, r) => { c.roundRect(x, y, w, h, Math.max(0, r)); };

  function statusBar(c, ink) {
    c.fillStyle = '#0b0b0d'; c.beginPath(); rr(c, 135, 11, 120, 33, 17); c.fill();
    c.fillStyle = ink === 'light' ? '#fff' : '#111';
    c.font = '600 16px "Instrument Sans",system-ui,sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'center';
    c.fillText('05:12', 66, 29);
    for (let i = 0; i < 4; i++) { c.beginPath(); rr(c, 300 + i * 5, 32 - i * 2.6, 3.4, 3 + i * 2.6, 1); c.fill(); }
    c.beginPath(); rr(c, 328, 22.5, 25, 12.5, 4); c.globalAlpha *= .4; c.fill(); c.globalAlpha /= .4;
    c.beginPath(); rr(c, 330, 24.5, 17, 8.5, 2.4); c.fill();
  }

  function tile(img, ink, plain) {
    const k = S * D * (plain ? 1 : ZOOM), t = document.createElement('canvas');
    t.width = Math.ceil((PW + PAD * 2) * k); t.height = Math.ceil((PH + PAD * 2) * k);
    const c = t.getContext('2d'); c.imageSmoothingQuality = 'high'; c.scale(k, k); c.translate(PAD, PAD);
    c.save(); c.shadowColor = plain ? 'rgba(30,32,40,.20)' : 'rgba(20,22,30,.42)'; c.shadowBlur = 34 * k; c.shadowOffsetY = 20 * k;
    c.fillStyle = plain ? '#77797e' : '#0c0d0f'; c.beginPath(); rr(c, 0, 0, PW, PH, 62); c.fill(); c.restore();
    c.lineWidth = 2; c.strokeStyle = plain ? '#a4a6ab' : '#5b5e65'; c.beginPath(); rr(c, 1, 1, PW - 2, PH - 2, 61); c.stroke();
    c.beginPath(); rr(c, 12, 12, 390, 844, 50); c.clip();
    c.fillStyle = '#fff'; c.fillRect(12, 12, 390, 844);
    if (plain) c.globalAlpha = .56;
    c.drawImage(img, 12, 12, 390, 844);
    c.translate(12, 12); statusBar(c, ink);
    return t;
  }

  function layout() {
    W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * D; canvas.height = H * D;
    const small = W <= 760;
    const pw = small ? W * .46 : Math.max(200, Math.min(W * .152, H * .30));
    S = pw / PW;
    const gap = pw * (small ? .11 : .14), step = pw + gap, x0 = small ? -pw * .30 : W * .383;
    const n = Math.ceil((W - x0) / step) + (small ? 0 : 0);
    const prev = cols;
    cols = Array.from({ length: n }, (_, i) => ({
      x: x0 + i * step, i: i % 4, v: (i % 2 ? -1 : 1) * [20, 27, 23, 25][i % 4] * (small ? .8 : 1),
      y: prev && prev[i] ? prev[i].y : [-.35, -.32, -.5, .4][i % 4] * PH * S
    }));
    tiles = { plain: imgs.plain.map((m, i) => tile(m, TOP.plain[i], true)), skill: imgs.skill.map((m, i) => tile(m, TOP.skill[i], false)) };
    const lw = pw * (small ? 1.36 : 1.44), lh = small ? pw * 1.75 : pw * 1.98;
    const old = lens;
    lens = { w: lw, h: lh, r: lw * .14, x: old ? Math.min(old.x, W) : cols[Math.min(1, n - 1)].x + pw * .75, y: old ? Math.min(old.y, H) : H * .55, vx: 0, vy: 0 };
    lens.stageH = small ? H - 150 : H;
    off = document.createElement('canvas'); off.width = Math.ceil(lw * 1.1 * D * ZOOM); off.height = Math.ceil(lh * 1.1 * D * ZOOM); octx = off.getContext('2d', { alpha: false });
    shade = document.createElement('canvas'); shade.width = (lw + 140) * D; shade.height = (lh + 140) * D;
    const sc = shade.getContext('2d'); sc.scale(D, D); sc.shadowColor = 'rgba(25,28,38,.30)'; sc.shadowBlur = 44 * D; sc.shadowOffsetY = 22 * D; sc.fillStyle = '#eee';
    sc.beginPath(); rr(sc, 70, 70, lw, lh, lens.r); sc.fill();
    ground = document.createElement('canvas'); ground.width = canvas.width; ground.height = canvas.height;
    const g = ground.getContext('2d'); g.scale(D, D); g.fillStyle = '#fafafa'; g.fillRect(0, 0, W, H);
    g.strokeStyle = '#ececee'; g.lineWidth = 1; const q = small ? 26 : 29;
    for (let x = q * .2; x < W; x += q) for (let y = q * .3; y < H; y += q) { g.beginPath(); rr(g, x, y, q - 6, q - 6, 6); g.stroke(); }
    const f = g.createLinearGradient(0, 0, W, 0); f.addColorStop(0, '#fafafa'); f.addColorStop(small ? .01 : .1, 'rgba(250,250,250,.95)'); f.addColorStop(small ? .2 : .4, 'rgba(250,250,250,0)');
    g.fillStyle = f; g.fillRect(0, 0, W, H);
    wash = ctx.createLinearGradient(small ? 0 : x0 - pw * .1, 0, small ? pw * .6 : x0 + pw * 1.15, 0);
    wash.addColorStop(0, small ? 'rgba(250,250,250,.7)' : 'rgba(250,250,250,.96)'); wash.addColorStop(1, 'rgba(250,250,250,0)');
  }

  // Every visible phone, as {i, x, y}
  function* phones() {
    const span = PH * S * 1.075;
    for (const c of cols) {
      let y = c.y % span; if (y > 0) y -= span;
      for (; y < H; y += span) yield { i: c.i, x: c.x, y };
    }
  }
  const put = (c, set, p) => c.drawImage(tiles[set][p.i], p.x - PAD * S, p.y - PAD * S, (PW + PAD * 2) * S, (PH + PAD * 2) * S);

  function draw() {
    ctx.setTransform(D, 0, 0, D, 0, 0);
    ctx.drawImage(ground, 0, 0, W, H);
    const list = [...phones()];
    for (const p of list) put(ctx, 'plain', p);
    ctx.fillStyle = wash; ctx.fillRect(0, 0, W, H);

    // What the glass sees: the same phones in the same places, from the other build
    const { w, h, r, x, y } = lens, G = D * ZOOM, ow = off.width / G, oh = off.height / G;
    octx.setTransform(G, 0, 0, G, 0, 0); octx.fillStyle = '#f5f5f6'; octx.fillRect(0, 0, ow, oh);
    octx.translate(ow / 2 - x, oh / 2 - y);
    for (const p of list) if (p.x < x + ow / 2 + 40 && p.x + PW * S > x - ow / 2 - 40 && p.y < y + oh / 2 + 40 && p.y + PH * S > y - oh / 2 - 40) put(octx, 'skill', p);

    ctx.save(); ctx.translate(x, y); ctx.rotate(lens.tilt || 0);
    ctx.drawImage(shade, -w / 2 - 70, -h / 2 - 70, w + 140, h + 140);

    // Bevel: nested rings, each bending the view harder toward the rim
    const rim = Math.min(20, w * .066), N = Math.round(Math.min(26, rim * D));
    for (let k = 0; k <= N; k++) {
      const d = rim * k / N, t = 1 - k / N, z = ZOOM + .17 * t * t;
      ctx.save(); ctx.beginPath(); rr(ctx, -w / 2 + d, -h / 2 + d, w - 2 * d, h - 2 * d, r - d);
      if (k < N) { const e = rim * (k + 1) / N + .7; rr(ctx, -w / 2 + e, -h / 2 + e, w - 2 * e, h - 2 * e, r - e); }
      ctx.clip('evenodd');
      ctx.scale(z, z); ctx.drawImage(off, -ow / 2, -oh / 2, ow, oh);
      if (k < N) { ctx.fillStyle = `rgba(255,255,255,${.26 * t * t})`; ctx.fillRect(-w, -h, w * 2, h * 2); }
      ctx.restore();
    }
    // Light on the edge
    const edge = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    edge.addColorStop(0, 'rgba(255,255,255,.95)'); edge.addColorStop(.3, 'rgba(255,255,255,.25)'); edge.addColorStop(.7, 'rgba(255,255,255,.2)'); edge.addColorStop(1, 'rgba(255,255,255,.9)');
    ctx.strokeStyle = edge; ctx.lineWidth = 1.6; ctx.beginPath(); rr(ctx, -w / 2 + .8, -h / 2 + .8, w - 1.6, h - 1.6, r); ctx.stroke();
    ctx.strokeStyle = 'rgba(40,44,56,.22)'; ctx.lineWidth = .8; ctx.beginPath(); rr(ctx, -w / 2 - .4, -h / 2 - .4, w + .8, h + .8, r); ctx.stroke();
    ctx.restore();
  }

  let hand = null, handUntil = 0, last = 0, clock = 0;
  function step(now) {
    requestAnimationFrame(step);
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (dialog.open) return;
    clock += dt;
    if (!still) for (const c of cols) c.y += c.v * dt;
    let tx, ty;
    if (hand && (hand.held || now < handUntil)) { tx = hand.x; ty = hand.y; }
    else if (still) { tx = lens.x; ty = lens.y; }
    else {
      const a = Math.max(cols[0].x + lens.w * .5, lens.w * .5 + 8), b = W - lens.w * .5 - 8;
      tx = (a + b) / 2 - Math.cos(clock * .42) * (b - a) / 2 * .96;
      ty = lens.stageH * (.52 + .17 * Math.sin(clock * .67));
    }
    const s = 1 - Math.exp(-dt * (hand && hand.held ? 16 : 5.5)), px = lens.x;
    lens.x += (tx - lens.x) * s; lens.y += (ty - lens.y) * s;
    const want = Math.max(-.05, Math.min(.05, (lens.x - px) / Math.max(dt, .008) * .00009));
    lens.tilt = (lens.tilt || 0) + (want - (lens.tilt || 0)) * Math.min(1, dt * 6);
    draw();
  }

  let down = null;
  const at = e => { hand = { x: e.clientX, y: e.clientY, held: true }; };
  canvas.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; try { canvas.setPointerCapture(e.pointerId); } catch {} if (e.pointerType !== 'touch') at(e); });
  canvas.addEventListener('pointermove', e => { if (e.pointerType === 'touch' && down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 7) return; at(e); });
  canvas.addEventListener('pointerup', e => {
    if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 7) {
      // Phones keep moving, so a tap in the gap counts for the nearest one
      const out = (v, a, len) => Math.max(a - v, 0, v - a - len);
      const miss = p => Math.hypot(out(e.clientX, p.x, PW * S), out(e.clientY, p.y, PH * S));
      const p = [...phones()].sort((a, b) => miss(a) - miss(b))[0];
      if (p && miss(p) < 36) open(p.i);
    }
    down = null; if (e.pointerType === 'touch' && hand) { hand.held = false; handUntil = performance.now() + 2500; }
  });
  canvas.addEventListener('pointerleave', () => { if (hand && !down) { hand.held = false; handUntil = performance.now() + 900; } });

  // Both builds, live
  const pressed = (sel, key, val) => document.querySelectorAll(sel).forEach(b => b.setAttribute('aria-pressed', b.dataset[key] === String(val)));
  function fit() {
    const small = W <= 760, box = dialog.querySelector('.phones').getBoundingClientRect();
    const k = Math.min((box.height - (small ? 14 : 60)) / PH, (small ? box.width - 24 : box.width * .4) / PW, 1);
    dialog.querySelectorAll('.slot').forEach(s => { s.style.width = PW * k + 'px'; s.style.height = PH * k + 'px'; s.firstElementChild.style.transform = `scale(${k})`; });
  }
  function show(i) {
    pressed('[data-tab]', 'tab', i);
    for (const side of ['plain', 'skill']) {
      const f = dialog.querySelector(`[data-side=${side}]`);
      f.querySelector('iframe').src = `${side}/${NAMES[i]}.html`;
      const c = document.createElement('canvas'); c.width = 780; c.height = 100; const g = c.getContext('2d'); g.scale(2, 2); statusBar(g, TOP[side][i]);
      f.querySelector('.status').style.backgroundImage = `url(${c.toDataURL()})`;
    }
  }
  const which = v => { dialog.dataset.show = v; pressed('[data-which]', 'which', v); };
  function open(i) { which('skill'); show(i); if (!dialog.open) dialog.showModal(); fit(); }
  document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => open(+b.dataset.open));
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => show(+b.dataset.tab));
  document.querySelectorAll('[data-which]').forEach(b => b.onclick = () => { which(b.dataset.which); fit(); });
  dialog.querySelector('.close').onclick = () => dialog.close();

  Promise.all(['plain', 'skill'].flatMap(s => NAMES.map((n, i) => load(`shots/${s}-${n}.jpg`).then(m => { imgs[s][i] = m; }))).concat(document.fonts.load('600 16px "Instrument Sans"')))
    .then(() => { layout(); addEventListener('resize', () => { layout(); if (dialog.open) fit(); }); requestAnimationFrame(step); });
})();
