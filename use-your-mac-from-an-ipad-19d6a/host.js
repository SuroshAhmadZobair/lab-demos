// The Mac: its desktop and windows, and Sill's host side (capture, encode, send; take input back).
(function (root) {
  const { list: APPS, icon, label, font, rr, hit, clamp, TITLE } = MacApps;
  const SW = 1280, SH = 800, BAR = 26;

  class Win {
    constructor(app, id, x, y) {
      this.app = new app(); this.cls = app; this.id = id; [this.w, this.h] = app.base; this.x = x; this.y = y; this.dirty = true;
      this.canvas = document.createElement('canvas'); this.c = this.canvas.getContext('2d'); this.min = false; this.hot = false;
    }
    get rect() { return { x: this.x, y: this.y, w: this.w, h: this.h }; }
    paint(scale) {
      const W = Math.round(this.w * scale / 2) * 2, H = Math.round(this.h * scale / 2) * 2, c = this.c;
      if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
      c.setTransform(W / this.w, 0, 0, H / this.h, 0, 0); c.clearRect(0, 0, this.w, this.h);
      c.save(); rr(c, 0, 0, this.w, this.h, 11); c.clip(); this.app.draw(c, this.w, this.h, this); c.restore();
      ['#ff5f57', '#febc2e', '#28c840'].forEach((q, i) => { c.beginPath(); c.arc(20 + i * 20, TITLE / 2, 6, 0, 7); c.fillStyle = q; c.fill(); });
      this.dirty = false; this.version = (this.version || 0) + 1;
    }
  }

  class Mac {
    constructor(canvas, cursor) {
      this.canvas = canvas; this.c = canvas.getContext('2d'); this.cursor = cursor; this.name = 'Studio Mac';
      this.wins = []; this.next = 0; this.screenScale = 1; this.pointer = { x: 700, y: 470 }; this.dirty = true; this.seen = 0; this.ver = 0;
      this.open(APPS[1], 590, 300); this.open(APPS[3], 520, 60); this.open(APPS[2], 40, 46);
      this.wallpaper(); this.bindMouse(); this.place();
    }
    open(app, x, y) { const w = new Win(app, ++this.next, x, y); this.wins.push(w); this.dirty = true; return w; }
    get front() { return [...this.wins].reverse().find(w => !w.min); }
    raise(w) { w.min = false; this.wins = this.wins.filter(q => q !== w).concat(w); this.menu = null; this.dirty = true; this.changed(); }
    changed() { this.dirty = true; if (this.host) this.host.sendList(); }
    launch(id) { let w = this.wins.find(w => w.cls.id === id); if (!w) { const a = APPS.find(a => a.id === id); if (!a) return; w = this.open(a, 420 + this.wins.length * 24, 130 + this.wins.length * 18); } this.raise(w); return w; }
    command(w, action) {
      if (action === 'close') { this.wins = this.wins.filter(q => q !== w); } else if (action === 'minimize') w.min = true;
      else if (action === 'fullScreen') { if (w.saved) { Object.assign(w, w.saved); w.saved = null; } else if (!w.cls.fixed) { w.saved = w.rect; Object.assign(w, { x: 0, y: BAR, w: SW, h: SH - BAR }); } w.dirty = true; }
      this.changed(); if (this.host) this.host.sourceGone(w); }

    wallpaper() {
      const k = 2, q = this.wall = document.createElement('canvas'); q.width = SW * k; q.height = SH * k; const c = q.getContext('2d'); c.scale(k, k);
      let g = c.createLinearGradient(0, 0, 0, SH); [[0, '#1c2a55'], [.35, '#51558f'], [.58, '#c07f92'], [.74, '#f2b28a'], [1, '#f7d3a0']].forEach(s => g.addColorStop(...s)); c.fillStyle = g; c.fillRect(0, 0, SW, SH);
      g = c.createRadialGradient(930, 500, 10, 930, 500, 420); g.addColorStop(0, 'rgba(255,236,200,.95)'); g.addColorStop(.12, 'rgba(255,222,170,.55)'); g.addColorStop(1, 'rgba(255,200,150,0)'); c.fillStyle = g; c.fillRect(0, 0, SW, SH);
      [['#a56f8d', 520, 50, .006, 1], ['#75577f', 585, 60, .0048, 2.4], ['#483f69', 660, 52, .0062, 4.1], ['#262a4c', 735, 40, .0055, .6]].forEach(([col, y, a, f, p]) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, SH); for (let x = 0; x <= SW; x += 6) c.lineTo(x, y + Math.sin(x * f + p) * a + Math.sin(x * f * 2.7 + p * 3) * a * .35 + Math.sin(x * f * 7 + p) * a * .06); c.lineTo(SW, SH); c.fill(); });
    }
    barMenus() { const w = this.front; return w ? w.app.menus() : []; }
    paintDesktop(c, k) {
      const W = c.canvas.width, H = c.canvas.height; let q = this.back; if (!q || q.width !== W || q.height !== H) { q = this.back = document.createElement('canvas'); q.width = W; q.height = H; const b = q.getContext('2d'); b.imageSmoothingQuality = 'high'; b.drawImage(this.wall, 0, 0, W, H); }
      c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(q, 0, 0); c.setTransform(W / SW, 0, 0, H / SH, 0, 0); c.imageSmoothingQuality = 'high';
      const front = this.front;
      for (const w of this.wins) { if (w.min) continue;
        c.save(); c.shadowColor = `rgba(0,0,0,${w === front ? .5 : .3})`; c.shadowBlur = (w === front ? 40 : 20) * k; c.shadowOffsetY = (w === front ? 16 : 8) * k; c.fillStyle = '#222'; rr(c, w.x + .5, w.y + .5, w.w - 1, w.h - 1, 11); c.fill(); c.restore();
        c.drawImage(w.canvas, w.x, w.y, w.w, w.h); c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 1; rr(c, w.x, w.y, w.w, w.h, 11); c.stroke(); }
      c.fillStyle = 'rgba(24,26,42,.62)'; c.fillRect(0, 0, SW, BAR);
      let x = 18; const put = (t, wt) => { font(c, 13, wt); const tw = c.measureText(t).width; label(c, t, x, BAR / 2 + .5, 13, '#fff', wt); const r = { x: x - 9, y: 0, w: tw + 18, h: BAR }; x += tw + 20; return r; };
      put(front ? front.cls.title : 'Finder', 700); const M = this.barMenus(); this.barRects = M.map((m, i) => { if (this.menu && this.menu.bar === i) { font(c, 13, 500); rr(c, x - 9, 2, c.measureText(m.t).width + 18, BAR - 4, 5); c.fillStyle = 'rgba(255,255,255,.22)'; c.fill(); } return put(m.t, 500); });
      const d = new Date(); label(c, d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) + '  ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), SW - 16, BAR / 2 + .5, 13, '#fff', 500, 'right');
      const on = this.host && this.host.live, sx = SW - 176; c.strokeStyle = on ? '#9bb7ff' : '#fff'; c.fillStyle = on ? '#9bb7ff' : '#fff'; c.lineWidth = 1.4; rr(c, sx, 7, 15, 10, 2); c.stroke(); rr(c, sx + 8, 11, 10, 8, 2); c.fill();
      const n = APPS.length, iw = 50, dw = n * (iw + 10) + 14, dx = (SW - dw) / 2, dy = SH - 72; rr(c, dx, dy, dw, 64, 19); c.fillStyle = 'rgba(255,255,255,.2)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.26)'; c.stroke();
      this.dock = APPS.map((a, i) => { const r = { x: dx + 12 + i * (iw + 10), y: dy + 6, w: iw, h: iw, id: a.id }; icon(c, a.id, r.x, r.y, iw); if (this.wins.some(w => w.cls === a)) { c.beginPath(); c.arc(r.x + iw / 2, dy + 59.5, 1.8, 0, 7); c.fillStyle = '#fff'; c.fill(); } return r; });
      if (this.menu) this.paintMenu(c, this.menu);
    }
    paintMenu(c, m) {
      const W = 190, H = m.items.reduce((s, i) => s + (i ? 25 : 11), 10); m.x = clamp(m.x, 4, SW - W - 4); m.y = clamp(m.y, BAR, SH - H - 4);
      c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 24; c.shadowOffsetY = 8; rr(c, m.x, m.y, W, H, 8); c.fillStyle = '#2b2c31'; c.fill(); c.restore(); c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 1; rr(c, m.x + .5, m.y + .5, W - 1, H - 1, 8); c.stroke();
      let y = m.y + 5; m.rects = []; m.box = { x: m.x, y: m.y, w: W, h: H };
      for (const i of m.items) { if (!i) { c.fillStyle = 'rgba(255,255,255,.13)'; c.fillRect(m.x + 12, y + 5, W - 24, 1); y += 11; continue; }
        const r = { x: m.x + 5, y, w: W - 10, h: 25, i }; m.rects.push(r); const h = !i.off && hit(r, this.pointer.x, this.pointer.y); if (h) { rr(c, r.x, r.y, r.w, r.h, 5); c.fillStyle = '#3b6cf0'; c.fill(); }
        const col = i.off ? '#7a7c84' : '#fff'; if (i.on) label(c, '✓', m.x + 12, y + 13, 12, col, 600); label(c, i.t, m.x + 27, y + 13, 13, col); if (i.k) label(c, i.k, m.x + W - 14, y + 13, 12, i.off ? '#7a7c84' : h ? '#fff' : '#a4a7b0', 400, 'right'); y += 25; } }

    // Every pointer event comes through here in the Mac's points: its own mouse and a device's alike.
    point(t, x, y, from) {
      this.pointer = { x: clamp(x, 0, SW), y: clamp(y, 0, SH) }; this.showCursor(from);
      if (this.menu) {
        this.dirty = true; const b = this.barRects && this.menu.bar != null ? this.barRects.findIndex(r => hit(r, x, y)) : -1;
        if (t === 'down') { const r = this.menu.rects && this.menu.rects.find(r => hit(r, x, y)); if (r) { if (!r.i.off) { this.menu = null; r.i.f(); const f = this.front; if (f) f.dirty = true; this.menusChanged(); } return; }
          const was = this.menu.bar; this.menu = null; if (b >= 0 && b !== was) this.openBar(b); return; }
        if (t === 'move') { if (b >= 0 && b !== this.menu.bar) this.openBar(b); return; } return;
      }
      if (t === 'move' || t === 'up') {
        const g = this.grab; if (!g) return; if (g.move) { g.win.x = clamp(x - g.dx, -g.win.w + 90, SW - 60); g.win.y = clamp(y - g.dy, BAR, SH - 60); this.dirty = true; }
        else if (g.win.app.pointer && g.win.app.pointer(t, x - g.win.x, y - g.win.y, g.win, g.win.c)) g.win.dirty = true;
        if (t === 'up') { this.grab = null; this.menusChanged(); } return; }
      if (t === 'down') { const b = (this.barRects || []).findIndex(r => hit(r, x, y)); if (b >= 0) return this.openBar(b); }
      const w = [...this.wins].reverse().find(w => !w.min && hit(w.rect, x, y));
      if (!w) { const d = t === 'down' && (this.dock || []).find(r => hit(r, x, y)); if (d) this.launch(d.id); return; }
      if (w !== this.front) this.raise(w);
      const lx = x - w.x, ly = y - w.y;
      if (t === 'down') { const l = Math.floor((lx - 10) / 20); if (ly < TITLE && lx > 10 && l < 3) return this.command(w, ['close', 'minimize', 'fullScreen'][l]); }
      const r = w.app.pointer && w.app.pointer(t, lx, ly, w, w.c); if (r) w.dirty = true;
      if (r && r.menu) { this.menu = { x: x + 2, y: y + 2, items: r.menu, win: w }; this.dirty = true; return; }
      if (t === 'down') this.grab = { win: w, move: !r && ly < TITLE && !w.saved, dx: lx, dy: ly }; }
    openBar(i) { const m = this.barMenus()[i], r = this.barRects[i]; this.menu = { bar: i, x: r.x, y: BAR, items: m.items }; this.dirty = true; }
    wheel(x, y, dx, dy) { const w = [...this.wins].reverse().find(w => !w.min && hit(w.rect, x, y)); if (w && w.app.scroll && w.app.scroll(x - w.x, y - w.y, dx, dy)) w.dirty = true; }
    key(k, m) { if (k === 'Escape' && this.menu) { this.menu = null; this.dirty = true; return true; } const w = this.front; if (w && w.app.key && w.app.key(k, m)) { w.dirty = true; this.menusChanged(); return true; } }
    type(s) { const w = this.front; if (w && w.app.text && w.app.text(s)) { w.dirty = true; return true; } }
    menusChanged() { if (this.host) this.host.menusLater(); }
    showCursor(from) { const s = this.canvas.clientWidth / SW; this.cursor.style.transform = `translate(${this.pointer.x * s}px,${this.pointer.y * s}px)`; if (this.host) this.host.pointerMoved(from); }
    place() { this.showCursor(); }
    bindMouse() {
      const at = e => { const r = this.canvas.getBoundingClientRect(); return [(e.clientX - r.left) * SW / r.width, (e.clientY - r.top) * SH / r.height]; }, el = this.canvas;
      el.addEventListener('pointerdown', e => { e.preventDefault(); this.onUse && this.onUse(); el.setPointerCapture(e.pointerId); this.point(e.button === 2 ? 'right' : 'down', ...at(e), 'mac'); });
      el.addEventListener('pointermove', e => this.point('move', ...at(e), 'mac')); el.addEventListener('pointerup', e => { if (e.button !== 2) this.point('up', ...at(e), 'mac'); });
      el.addEventListener('pointercancel', e => this.point('up', ...at(e), 'mac')); el.addEventListener('contextmenu', e => e.preventDefault());
      el.addEventListener('wheel', e => { e.preventDefault(); this.wheel(...at(e), -e.deltaX, -e.deltaY); }, { passive: false }); }

    frame(now, dt) {
      const f = this.front; for (const w of this.wins) { if (w.min) continue; if (w.app.tick && w.app.tick(now, dt, w === f)) { if (w.cls.id !== 'clock' || !(this.half = !this.half)) w.dirty = true; } if (w.dirty) { w.paint(this.host && this.host.win === w ? this.host.scale() : Math.max(1, this.screenScale)); this.dirty = true; } }
      const m = Math.floor(Date.now() / 60000); if (m !== this.minute) { this.minute = m; this.dirty = true; }
      if (this.dirty) { const k = this.host && this.host.source && this.host.source.desktop ? Math.max(this.host.scale(), this.screenScale) : this.screenScale, W = Math.round(SW * k / 2) * 2, H = Math.round(SH * k / 2) * 2; if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; } this.paintDesktop(this.c, k); this.dirty = false; this.ver++; } }
  }

  // Sill's host: one device, one source at a time.
  class Host {
    constructor(mac) { this.mac = mac; mac.host = this; this.icons = this.makeIcons(); this.quality = 15e6; this.fps = 60; this.retina = true; this.source = null; this.live = false; this.thumbs = {}; this.view = { w: 820, h: 560, scale: 1, density: 1 };
      this.enc = new PictureEncoder({ parameterSets: p => this.send(KIND.parameterSets, p), frame: (b, key, ts) => this.send(KIND.frame, b, key, ts / 1e6), restarted: () => { this.lastSent = null; } }); }
    connect(port) { this.link = new Link(port, m => this.take(m)); }
    send(...a) { if (this.link) this.link.send(...a); }
    // The icons are made once, ahead of time; the picture never waits for them.
    makeIcons() { return Promise.all(APPS.map(async a => { const q = document.createElement('canvas'); q.width = q.height = 128; icon(q.getContext('2d'), a.id, 0, 0, 128); const b = await new Promise(r => q.toBlob(r)), id = new TextEncoder().encode(a.id), png = new Uint8Array(await b.arrayBuffer()), out = new Uint8Array(1 + id.length + png.length); out[0] = id.length; out.set(id, 1); out.set(png, 1 + id.length); return out; })); }
    greet() {
      this.live = true; this.mac.dirty = true; this.send(KIND.macInfo, { macName: this.mac.name });
      this.send(KIND.appList, APPS.map(a => ({ bundleID: a.id, name: a.title }))); this.settings();
      const f = this.mac.front, link = this.link; this.select(f ? { window: f.id } : { desktop: true });
      this.icons.then(l => { if (this.link !== link || !this.live) return; for (const i of l) this.send(KIND.appIcon, i); this.sendList(); }); }
    settings() { this.send(KIND.hostSettings, { bitrate: this.quality, fps: this.fps, retina: this.retina }); }
    get win() { return this.source && this.source.window && this.mac.wins.find(w => w.id === this.source.window); }
    select(s) {
      this.source = s; const w = this.win; if (w) { this.fit(w); this.mac.raise(w); } this.sendList(); this.thumbs = {}; this.restart(); }
    sourceGone(w) { if (!this.live || !this.source || this.source.window !== w.id) return; if (this.win && !w.min) { this.fit(w); return this.restart(); } const f = this.mac.front; this.select(f ? { window: f.id } : { desktop: true }); }
    // The window takes the shape of the device's picture, smaller for larger text.
    fit(w) {
      if (w.cls.fixed || w.saved) return; const a = this.view.w / this.view.h, base = w.cls.id === 'floorplan' ? 850 : 760; let W = base / this.view.scale, H = W / a; const max = SH - BAR - 92; if (H > max) { H = max; W = H * a; } if (H < 230) { H = 230; W = Math.min(SW - 40, H * a); }
      w.w = Math.round(W); w.h = Math.round(H); w.x = clamp(w.x, 8, Math.max(8, SW - w.w - 8)); w.y = clamp(w.y, BAR + 10, Math.max(BAR + 10, SH - w.h - 78)); w.dirty = true; }
    restart() {
      clearTimeout(this.rt); this.rt = setTimeout(() => { if (!this.live) return; this.mac.dirty = true; for (const w of this.mac.wins) w.dirty = true;
        const s = this.size(); this.cfg = s.join(); this.enc.configure(...s, this.quality, this.fps); }, 30); }
    // Retina sends one pixel for each pixel of the device's picture, Standard about half of them.
    scale() { const w = this.win || { w: SW, h: SH }, v = this.view; return Math.min(2.4, Math.min(v.w / w.w, v.h / w.h) * v.density) * (this.retina ? 1 : .7); }
    size() { const w = this.win, k = w ? this.scale() : Math.max(this.scale(), this.mac.screenScale), e = v => Math.round(v * k / 2) * 2; return w ? [e(w.w), e(w.h)] : [e(SW), e(SH)]; }
    sendList() { if (!this.live) return; this.send(KIND.windowList, { macName: this.mac.name, windows: [...this.mac.wins].filter(w => !w.min).sort((a, b) => a.id - b.id).map(w => ({ id: w.id, title: w.cls.title, app: w.cls.id })), active: this.source, version: '0.7' }); this.menusLater(); }
    menusLater() { clearTimeout(this.mt); this.mt = setTimeout(() => { if (!this.live) return; const w = this.win || this.mac.front; this.menus = w ? w.app.menus() : []; this.menuWin = w; this.send(KIND.macMenu, { app: w ? w.cls.title : 'Finder', menus: this.menus.map(m => ({ title: m.t, items: m.items.map(i => i ? { title: i.t, key: i.k, off: !!i.off, on: !!i.on } : null) })) }); }, 60); }
    pointerMoved(from) { if (!this.live) return; const r = this.rect(), p = this.mac.pointer, x = (p.x - r.x) / r.w, y = (p.y - r.y) / r.h, inside = x >= 0 && y >= 0 && x <= 1 && y <= 1; this.send(KIND.macPointer, { x: +x.toFixed(4), y: +y.toFixed(4), inside, mac: from === 'mac' }); }
    rect() { const w = this.win; return w ? w.rect : { x: 0, y: 0, w: SW, h: SH }; }
    take(m) {
      const M = this.mac;
      switch (m.kind) {
        case KIND.hello: { const h = m.json(); this.view = h.view; return this.greet(); }
        case KIND.ping: return this.send(KIND.pong, m.body.slice());
        case KIND.selectSource: return this.select(m.json());
        case KIND.launchApp: { const w = M.launch(m.json().bundleID); if (w) this.select({ window: w.id }); return; }
        case KIND.viewport: { this.view = m.json(); const w = this.win; if (w) this.fit(w); if (this.size().join() !== this.cfg) this.restart(); M.dirty = true; return; }
        case KIND.windowCommand: { const c = m.json(), w = M.wins.find(w => w.id === c.id); if (w) M.command(w, c.action); return; }
        case KIND.changeSettings: { const c = m.json(); if (c.bitrate) this.quality = c.bitrate; if (c.fps) this.fps = c.fps; if (c.retina != null) this.retina = c.retina; this.settings(); return this.restart(); }
        case KIND.pressMenuItem: { const p = m.json(), i = this.menus[p.menu] && this.menus[p.menu].items[p.item]; if (i && i.t === p.title && !i.off) { i.f(); this.menuWin.dirty = true; this.menusLater(); } return; }
        case KIND.keyframeRequest: this.lastSent = null; return this.enc.requestKeyframe();
        case KIND.goodbye: return this.stop();
        case KIND.input: return this.input(m.json());
      } }
    input(e) {
      const M = this.mac, r = this.rect(), X = v => r.x + v * r.w, Y = v => r.y + v * r.h, w = this.win;
      if (e.pointer) { const p = e.pointer, t = { move: 'move', leftDown: 'down', leftUp: 'up', rightDown: 'right' }[p._0]; if (t) { if (w && t !== 'move' && t !== 'up' && w !== M.front && !M.menu) M.raise(w); M.point(t, X(p.x), Y(p.y), 'device'); } }
      else if (e.scroll) { const s = e.scroll; M.wheel(X(s.x), Y(s.y), s.dx * r.w, s.dy * r.h); }
      else if (e.text) M.type(e.text._0); else if (e.key && e.key.down) M.key(e.key.key, { cmd: !!(e.key.modifiers & 1 << 20) }); }
    // A popup menu of the streamed window shows in its picture.
    picture() {
      const w = this.win; if (!w) return this.mac.canvas; const m = this.mac.menu; if (!m) return w.canvas;
      const q = this.over || (this.over = document.createElement('canvas')); q.width = w.canvas.width; q.height = w.canvas.height; const c = q.getContext('2d'); c.drawImage(w.canvas, 0, 0); c.setTransform(q.width / w.w, 0, 0, q.height / w.h, -w.x * q.width / w.w, -w.y * q.height / w.h); this.mac.paintMenu(c, m); return q; }
    // As ScreenCaptureKit does, a frame only when the source repainted (and a few after, so a still picture turns sharp).
    capture(now) {
      this.enc.watch(); if (!this.live || !this.enc.ready || now - (this.last || 0) < 1000 / this.fps - 4) return;
      const w = this.win, v = (w ? 'w' + w.version + (this.mac.menu ? 'm' + this.mac.ver : '') : 'd' + this.mac.ver); if (v !== this.lastSent) { this.lastSent = v; this.settle = 5; } else if (this.settle > 0 && now - this.last > 60) this.settle--; else return;
      const pic = this.picture(), s = this.size(); if (pic.width !== s[0] || pic.height !== s[1]) return; this.last = now; this.enc.encode(pic); }
    thumbnails(now) {
      if (!this.live || now - (this.lastThumb || 0) < 900) return; this.lastThumb = now;
      for (const w of this.mac.wins) { if (w.min || this.thumbs[w.id] === w.version) continue; this.thumbs[w.id] = w.version; const q = document.createElement('canvas'), k = Math.max(152 / w.w, 100 / w.h); q.width = 152; q.height = 100; const c = q.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(w.canvas, (152 - w.w * k) / 2, 0, w.w * k, w.h * k);
        q.toBlob(async b => { const j = new Uint8Array(await b.arrayBuffer()), out = new Uint8Array(4 + j.length); new DataView(out.buffer).setUint32(0, w.id); out.set(j, 4); this.send(KIND.thumbnail, out); }, 'image/jpeg', .8); } }
    stop() { this.live = false; this.source = null; this.cfg = null; this.enc.stop(); this.mac.dirty = true; if (this.link) { this.link.close(); this.link = null; } }
  }
  Object.assign(root, { Mac, Host });
})(window);
