// The sample Mac apps. Each paints itself on its window's canvas and takes pointer, scroll, key and text events.
(function (root) {
  const F = '"Inter var",-apple-system,"Helvetica Neue",Arial,sans-serif';
  const font = (c, size, weight = 400) => { c.font = `${weight} ${size}px ${F}`; };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
  const label = (c, s, x, y, size, color, weight = 400, align = 'left') => {
    font(c, size, weight); c.fillStyle = color; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y); };
  const hit = (r, x, y) => r && x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const shade = (hex, k) => {
    const h = hex.length === 4 ? hex.replace(/[^#]/g, '$&$&') : hex, n = parseInt(h.slice(1), 16), f = v => Math.round(clamp(v * k, 0, 255));
    return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  const TITLE = 40;

  function segmented(c, x, y, names, on, dark) {
    const out = []; let w = 0; font(c, 11.5, 500);
    const ws = names.map(n => Math.ceil(c.measureText(n).width) + 20); w = ws.reduce((a, b) => a + b, 0);
    rr(c, x, y, w, 24, 7); c.fillStyle = dark ? '#3a3a3d' : '#e3e2df'; c.fill();
    let at = x;
    names.forEach((n, i) => {
      if (i === on) { rr(c, at + 2, y + 2, ws[i] - 4, 20, 5.5); c.fillStyle = dark ? '#6b6b70' : '#fff'; c.fill(); }
      label(c, n, at + ws[i] / 2, y + 12.5, 11.5, dark ? '#fff' : '#26282c', i === on ? 600 : 500, 'center');
      out.push({ x: at, y, w: ws[i], h: 24, i }); at += ws[i];
    });
    out.w = w; return out;
  }

  // ───────────────────────── Floor plan
  const W = 8.6, D = 5.8;
  const wood = '#b98d62', oak = '#d2ab7c', linen = '#e9e4da', sage = '#8fa38f', ink = '#4b5563', white = '#f4f3f0', clay = '#c8795a';
  const legs = (w, d, h, t, col) => [[0, 0], [w - t, 0], [0, d - t], [w - t, d - t]].map(([x, y]) => [x, y, 0, t, t, h, col]);
  // parts: x, y, z, width, depth, height, colour (metres)
  const KIT = {
    sofa: { name: 'Sofa', w: 2.2, d: .95, parts: [[0, 0, .1, 2.2, .95, .3, sage], [0, 0, .4, 2.2, .24, .42, '#83978a'], [0, .24, .4, .2, .71, .2, '#83978a'], [2, .24, .4, .2, .71, .2, '#83978a'], [.22, .26, .4, .87, .67, .12, '#a5b7a4'], [1.11, .26, .4, .87, .67, .12, '#a5b7a4']] },
    armchair: { name: 'Armchair', w: .9, d: .85, parts: [[0, 0, .1, .9, .85, .28, clay], [0, 0, .38, .9, .2, .42, '#bb6d4f'], [0, .2, .38, .16, .65, .2, '#bb6d4f'], [.74, .2, .38, .16, .65, .2, '#bb6d4f'], [.17, .21, .38, .56, .62, .1, '#d98d6d']] },
    coffee: { name: 'Coffee table', w: 1.1, d: .6, parts: [...legs(1.1, .6, .34, .06, '#7d5a3a'), [0, 0, .34, 1.1, .6, .05, wood]] },
    dining: { name: 'Dining table', w: 1.6, d: .9, parts: [...legs(1.6, .9, .7, .07, '#8a6542'), [0, 0, .7, 1.6, .9, .05, oak]] },
    chair: { name: 'Chair', w: .46, d: .48, parts: [...legs(.46, .48, .42, .04, '#3f4650'), [0, 0, .42, .46, .48, .05, ink], [0, 0, .47, .46, .05, .42, ink]] },
    rug: { name: 'Rug', w: 2.8, d: 1.9, flat: true, parts: [[0, 0, 0, 2.8, 1.9, .012, '#e4dccb'], [.12, .12, .012, 2.56, 1.66, .004, '#d6cab2']] },
    bed: { name: 'Double bed', w: 1.6, d: 2.1, parts: [[0, 0, 0, 1.6, .08, 1, '#a57c55'], [0, .08, .08, 1.6, 2.02, .22, '#a57c55'], [.04, .1, .3, 1.52, 1.96, .18, white], [.12, .16, .48, .62, .38, .1, '#fff'], [.86, .16, .48, .62, .38, .1, '#fff'], [.02, .66, .48, 1.56, 1.42, .05, '#7f95b0']] },
    night: { name: 'Nightstand', w: .45, d: .4, parts: [[0, 0, .08, .45, .4, .4, oak], [0, 0, .48, .45, .4, .02, wood]] },
    wardrobe: { name: 'Wardrobe', w: 1.7, d: .6, parts: [[0, 0, 0, 1.7, .57, 1.75, linen], [.02, .57, .06, .82, .03, 1.65, '#f2eee6'], [.86, .57, .06, .82, .03, 1.65, '#f2eee6']] },
    shelf: { name: 'Bookshelf', w: 1.2, d: .34, parts: [[0, 0, 0, 1.2, .04, 1.5, '#a9835b'], [0, .04, 0, .04, .3, 1.5, wood], [1.16, .04, 0, .04, .3, 1.5, wood], ...[0, .48, .96, 1.46].map(z => [.04, .04, z, 1.12, .3, .04, wood]), [.08, .06, .04, .4, .2, .28, '#6f87a6'], [.6, .06, .04, .3, .2, .24, clay], [.2, .06, .52, .5, .2, .3, '#e2c275'], [.1, .06, 1, .3, .2, .26, sage], [.7, .06, 1, .34, .2, .3, '#7a6a8c']] },
    tv: { name: 'TV bench', w: 1.7, d: .4, parts: [[0, 0, .08, 1.7, .4, .36, oak], [.25, .16, .5, 1.2, .05, .68, '#1d2025'], [.75, .13, .44, .2, .12, .06, '#2b2f36']] },
    plant: { name: 'Plant', w: .5, d: .5, parts: [[.12, .12, 0, .26, .26, .34, clay]], balls: [[.25, .25, .72, .27, '#5e8a5a'], [.14, .3, .56, .17, '#6d9a66'], [.37, .2, .6, .18, '#527c50']] },
    lamp: { name: 'Floor lamp', w: .4, d: .4, parts: [[.08, .08, 0, .24, .24, .03, '#2f343c'], [.185, .185, .03, .03, .03, 1.2, '#2f343c']], balls: [[.2, .2, 1.36, .2, '#ffe3a3', 1]] },
    tub: { name: 'Bathtub', w: 1.7, d: .75, parts: [[0, 0, 0, 1.7, .75, .5, '#fbfbfa'], [.1, .1, .5, 1.5, .55, .005, '#cfe3ea']] },
    basin: { name: 'Washbasin', w: .7, d: .46, parts: [[0, 0, .1, .7, .46, .66, oak], [0, 0, .76, .7, .46, .08, '#fbfbfa'], [.14, .1, .84, .42, .28, .004, '#cfe3ea']] },
    toilet: { name: 'Toilet', w: .4, d: .66, parts: [[0, 0, 0, .4, .2, .8, '#fbfbfa'], [.03, .2, 0, .34, .46, .4, '#f1f1ef'], [.02, .2, .4, .36, .46, .04, '#fff']] },
  };
  const CATALOG = ['sofa', 'armchair', 'coffee', 'dining', 'chair', 'rug', 'shelf', 'tv', 'plant', 'lamp', 'bed', 'night', 'wardrobe', 'tub', 'basin', 'toilet'];
  // walls: x, y, w, d, openings along the long side [from, to, 'door'|'window']
  const WALLS = [
    { x: -.16, y: -.16, w: W + .32, d: .16, side: 'n', open: [[1.3, 3.7, 'window'], [6.4, 7.9, 'window']] },
    { x: -.16, y: 0, w: .16, d: D, side: 'w', open: [[1.4, 3.4, 'window']] },
    { x: W, y: 0, w: .16, d: D, side: 'e', open: [[1.3, 2.6, 'window']] },
    { x: -.16, y: D, w: W + .32, d: .16, side: 's', open: [[3.9, 4.85, 'door']] },
    { x: 5.3, y: 0, w: .1, d: D, open: [[2.55, 3.4, 'door'], [4.3, 5.1, 'door']] },
    { x: 5.4, y: 3.7, w: 3.2, d: .1, open: [] },
  ];
  const ROOMS = [{ n: 'Living room', x: 0, y: 0, w: 5.3, d: D, f: '#d9bd98' }, { n: 'Bedroom', x: 5.4, y: 0, w: 3.2, d: 3.7, f: '#d9bd98' }, { n: 'Bathroom', x: 5.4, y: 3.8, w: 3.2, d: 2, f: '#d5dcdf', tile: true }];

  class FloorPlan {
    static id = 'floorplan'; static title = 'Floor Plan'; static base = [840, 580];
    constructor() {
      let id = 0; const it = (k, x, y, r = 0) => ({ id: ++id, k, x, y, r });
      this.items = [it('rug', 1.05, 1.55), it('sofa', 1.35, .25), it('coffee', 1.9, 2.1), it('armchair', .2, 2.05, 3), it('tv', 1.6, 5.35, 2), it('plant', .15, .2),
        it('shelf', 4.92, .5, 1), it('dining', 3.35, 3.65), it('chair', 3.55, 3.2), it('chair', 4.4, 3.2), it('chair', 3.55, 4.5, 2), it('chair', 4.4, 4.5, 2), it('lamp', 4.05, .2),
        it('bed', 6.2, .1), it('night', 5.7, .1), it('night', 7.85, .1), it('wardrobe', 6.85, 3.05, 2), it('tub', 6.85, 5, 2), it('basin', 5.75, 3.85), it('toilet', 7.9, 3.85)];
      this.nextID = id; this.sel = 2; this.view = 1; this.az = -.62; this.el = .82; this.spin = false; this.list = 0;
      this.panX = this.panY = 0; this.zoom = 1; this.undo = [];
    }
    size(i) { const k = KIT[i.k]; return i.r % 2 ? [k.d, k.w] : [k.w, k.d]; }
    parts(i) {
      const k = KIT[i.k], turn = ([x, y, z, w, d, h, c]) =>
        i.r === 1 ? [k.d - y - d, x, z, d, w, h, c] : i.r === 2 ? [k.w - x - w, k.d - y - d, z, w, d, h, c] : i.r === 3 ? [y, k.w - x - w, z, d, w, h, c] : [x, y, z, w, d, h, c];
      return k.parts.map(turn).map(p => [p[0] + i.x, p[1] + i.y, ...p.slice(2)]);
    }
    balls(i) {
      const k = KIT[i.k];
      return (k.balls || []).map(([x, y, z, r, c, g]) => { const [a, b] = i.r === 1 ? [k.d - y, x] : i.r === 2 ? [k.w - x, k.d - y] : i.r === 3 ? [y, k.w - x] : [x, y]; return [i.x + a, i.y + b, z, r, c, g]; });
    }
    save() { this.undo.push(JSON.stringify(this.items)); if (this.undo.length > 60) this.undo.shift(); }
    get item() { return this.items.find(i => i.id === this.sel); }

    layout(w, h) {
      const side = w > 560 ? 128 : 0, x = side, bw = w - side, bh = h - TITLE;
      this.rSide = { x: 0, y: TITLE, w: side, h: bh };
      const full = { x, y: TITLE, w: bw, h: bh }, none = null;
      if (this.view === 0) { this.r2 = full; this.r3 = none; }
      else if (this.view === 2) { this.r2 = none; this.r3 = full; }
      else if (bw / bh > 1.0) { const a = Math.round(bw * .52); this.r2 = { x, y: TITLE, w: a, h: bh }; this.r3 = { x: x + a, y: TITLE, w: bw - a, h: bh }; }
      else { const a = Math.round(bh * .5); this.r3 = { x, y: TITLE, w: bw, h: a }; this.r2 = { x, y: TITLE + a, w: bw, h: bh - a }; }
      if (this.r2) {
        const r = this.r2, s = Math.min((r.w - 56) / (W + .32), (r.h - 64) / (D + .32)) * this.zoom;
        this.S = s; this.ox = r.x + r.w / 2 - W * s / 2 + this.panX + 8; this.oy = r.y + r.h / 2 - D * s / 2 + this.panY + 6;
      }
    }
    draw(c, w, h, win) {
      this.layout(w, h);
      c.fillStyle = '#f7f6f3'; c.fillRect(0, 0, w, h);
      if (this.r3) this.draw3(c, this.r3);
      if (this.r2) this.draw2(c, this.r2);
      if (this.rSide.w) this.drawSide(c, this.rSide);
      c.fillStyle = '#efeeea'; c.fillRect(0, 0, w, TITLE); c.fillStyle = '#d9d7d1'; c.fillRect(0, TITLE - 1, w, 1);
      label(c, 'Garden flat', 84, TITLE / 2, 13, '#26282c', 600);
      const names = ['Plan', 'Split', '3D']; this.segs = segmented(c, w - 146, 8, names, this.view);
      this.rSpin = { x: w - 184, y: 8, w: 28, h: 24 };
      rr(c, this.rSpin.x, 8, 28, 24, 7); c.fillStyle = this.spin ? '#3b6cf0' : '#e3e2df'; c.fill();
      c.strokeStyle = this.spin ? '#fff' : '#26282c'; c.lineWidth = 1.5; c.beginPath(); c.arc(w - 170, 20, 5.6, -.4, 4.6); c.stroke();
      c.beginPath(); c.moveTo(w - 171.5, 11.4); c.lineTo(w - 167.8, 14.3); c.lineTo(w - 171.8, 17); c.stroke();
      if (this.ghost) { const g = this.ghost, k = KIT[g.k]; c.globalAlpha = .85; this.symbol(c, { k: g.k, x: 0, y: 0, r: 0 }, g.x - k.w * this.gs / 2, g.y - k.d * this.gs / 2, this.gs); c.globalAlpha = 1; }
    }
    drawSide(c, r) {
      c.save(); c.beginPath(); c.rect(r.x, r.y, r.w, r.h); c.clip();
      c.fillStyle = '#efeeea'; c.fillRect(r.x, r.y, r.w, r.h);
      this.max = Math.max(0, CATALOG.length * 66 + 12 - r.h); this.list = clamp(this.list, 0, this.max);
      CATALOG.forEach((k, n) => {
        const y = r.y + 8 + n * 66 - this.list; if (y > r.y + r.h || y < r.y - 66) return;
        rr(c, r.x + 8, y, r.w - 17, 60, 8); c.fillStyle = '#fbfaf8'; c.fill();
        const K = KIT[k], s = Math.min(64 / K.w, 30 / K.d, 34); this.symbol(c, { k, x: 0, y: 0, r: 0 }, r.x + r.w / 2 - K.w * s / 2, y + 22 - K.d * s / 2, s);
        label(c, K.name, r.x + r.w / 2, y + 50, 10.5, '#55585f', 500, 'center');
      });
      if (this.max) { const t = r.h / (this.max + r.h) * (r.h - 8); rr(c, r.x + r.w - 6, r.y + 4 + (r.h - 8 - t) * this.list / this.max, 3, t, 2); c.fillStyle = 'rgba(0,0,0,.22)'; c.fill(); }
      c.restore(); c.fillStyle = '#d9d7d1'; c.fillRect(r.x + r.w - 1, r.y, 1, r.h);
    }
    symbol(c, i, ox, oy, s) {
      c.lineWidth = 1; const P = this.parts(i).slice().sort((a, b) => a[2] + a[5] - b[2] - b[5]);
      for (const [x, y, z, w, d, h, col] of P) { rr(c, ox + x * s, oy + y * s, w * s, d * s, Math.min(4, s * .06)); c.fillStyle = col; c.fill(); c.strokeStyle = shade(col, .72); c.stroke(); }
      for (const [x, y, , r, col] of this.balls(i)) { c.beginPath(); c.arc(ox + x * s, oy + y * s, r * s, 0, 7); c.fillStyle = col; c.fill(); c.strokeStyle = shade(col, .75); c.stroke(); }
    }
    draw2(c, r) {
      const s = this.S, ox = this.ox, oy = this.oy, X = v => ox + v * s, Y = v => oy + v * s;
      c.save(); c.beginPath(); c.rect(r.x, r.y, r.w, r.h); c.clip();
      c.fillStyle = '#faf9f7'; c.fillRect(r.x, r.y, r.w, r.h);
      c.strokeStyle = '#ebe9e3'; c.lineWidth = 1; c.beginPath();
      const g = s / 2;
      for (let x = r.x + (((ox - r.x) % g) + g) % g; x < r.x + r.w; x += g) { c.moveTo(x, r.y); c.lineTo(x, r.y + r.h); }
      for (let y = r.y + (((oy - r.y) % g) + g) % g; y < r.y + r.h; y += g) { c.moveTo(r.x, y); c.lineTo(r.x + r.w, y); }
      c.stroke();
      for (const R of ROOMS) { c.fillStyle = R.tile ? '#eef3f5' : '#fffdf9'; c.fillRect(X(R.x), Y(R.y), R.w * s, R.d * s); }
      for (const i of this.items.filter(i => KIT[i.k].flat)) this.symbol(c, i, ox, oy, s);
      for (const i of this.items.filter(i => !KIT[i.k].flat)) this.symbol(c, i, ox, oy, s);
      for (const a of WALLS) {
        c.fillStyle = '#383c44'; c.fillRect(X(a.x), Y(a.y), a.w * s, a.d * s);
        const hz = a.w > a.d;
        for (const [f, t, kind] of a.open) {
          const q = hz ? [X(f), Y(a.y), (t - f) * s, a.d * s] : [X(a.x), Y(f), a.w * s, (t - f) * s];
          c.fillStyle = '#fffdf9'; c.fillRect(q[0] - (hz ? 0 : .5), q[1] - (hz ? .5 : 0), q[2] + (hz ? 0 : 1), q[3] + (hz ? 1 : 0));
          c.strokeStyle = '#6f7682'; c.lineWidth = 1;
          if (kind === 'window') { c.strokeRect(...q); c.beginPath(); if (hz) { c.moveTo(q[0], q[1] + q[3] / 2); c.lineTo(q[0] + q[2], q[1] + q[3] / 2); } else { c.moveTo(q[0] + q[2] / 2, q[1]); c.lineTo(q[0] + q[2] / 2, q[1] + q[3]); } c.stroke(); }
          else { const L = (t - f) * s; c.beginPath(); if (hz) { c.moveTo(q[0], q[1]); c.lineTo(q[0], q[1] - L); c.arc(q[0], q[1], L, -Math.PI / 2, 0); } else { c.moveTo(q[0] + q[2], q[1]); c.lineTo(q[0] + q[2] + L, q[1]); c.arc(q[0] + q[2], q[1], L, 0, Math.PI / 2); } c.stroke(); }
        }
      }
      if (s > 26) for (const R of ROOMS) {
        const cx = X(R.x + R.w / 2), cy = Y(R.n === 'Living room' ? 3.28 : R.tile ? 4.42 : 2.42);
        const lx = R.n === 'Living room' ? X(1.3) : R.tile ? X(7.2) : cx, big = clamp(s * .2, 9.5, 14);
        c.save(); c.shadowColor = '#fff'; c.shadowBlur = 5; label(c, R.n, lx, cy + (R.n === 'Living room' ? s * 1.1 : 0), big, '#30343b', 600, 'center');
        label(c, (R.w * R.d).toFixed(1) + ' m²', lx, cy + big + 3 + (R.n === 'Living room' ? s * 1.1 : 0), big - 1.5, '#7b818c', 400, 'center'); c.restore();
      }
      const dim = (x1, y1, x2, y2, t) => {
        c.strokeStyle = '#a3a8b1'; c.lineWidth = 1; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
        const v = x1 === x2; for (const [x, y] of [[x1, y1], [x2, y2]]) { c.moveTo(x - (v ? 4 : 0), y - (v ? 0 : 4)); c.lineTo(x + (v ? 4 : 0), y + (v ? 0 : 4)); } c.stroke();
        c.save(); c.translate((x1 + x2) / 2, (y1 + y2) / 2); if (v) c.rotate(-Math.PI / 2); font(c, 10, 500); const m = c.measureText(t).width + 10; c.fillStyle = '#faf9f7'; c.fillRect(-m / 2, -7, m, 14); label(c, t, 0, .5, 10, '#6d737e', 500, 'center'); c.restore();
      };
      dim(X(0), Y(-.16) - 13, X(W), Y(-.16) - 13, W.toFixed(2) + ' m'); dim(X(-.16) - 13, Y(0), X(-.16) - 13, Y(D), D.toFixed(2) + ' m');
      const i = this.item;
      if (i) {
        const [w, d] = this.size(i), x = X(i.x), y = Y(i.y), pw = w * s, pd = d * s, room = ROOMS.find(R => i.x + w / 2 >= R.x && i.x + w / 2 <= R.x + R.w && i.y + d / 2 >= R.y && i.y + d / 2 <= R.y + R.d);
        if (this.drag && room) {
          c.strokeStyle = '#3b6cf0'; c.lineWidth = 1; c.setLineDash([4, 3]); c.beginPath();
          c.moveTo(X(room.x), y + pd / 2); c.lineTo(x, y + pd / 2); c.moveTo(x + pw / 2, Y(room.y)); c.lineTo(x + pw / 2, y); c.stroke(); c.setLineDash([]);
          const tag = (t, tx, ty) => { font(c, 10.5, 600); const m = c.measureText(t).width + 12; rr(c, tx - m / 2, ty - 9, m, 18, 9); c.fillStyle = '#3b6cf0'; c.fill(); label(c, t, tx, ty + .5, 10.5, '#fff', 600, 'center'); };
          if (i.x - room.x > .25) tag((i.x - room.x).toFixed(2), (X(room.x) + x) / 2, y + pd / 2);
          if (i.y - room.y > .25) tag((i.y - room.y).toFixed(2), x + pw / 2, (Y(room.y) + y) / 2);
        }
        c.strokeStyle = '#3b6cf0'; c.lineWidth = 2; rr(c, x - 3, y - 3, pw + 6, pd + 6, 4); c.stroke();
        this.rTurn = { x: x + pw / 2 - 13, y: y + pd + 5, w: 26, h: 26 };
        c.beginPath(); c.arc(x + pw / 2, y + pd + 18, 9, 0, 7); c.fillStyle = '#3b6cf0'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.beginPath(); c.arc(x + pw / 2, y + pd + 18, 4.2, -.3, 4.5); c.stroke();
      } else this.rTurn = null;
      c.restore();
    }

    draw3(c, r) {
      c.save(); c.beginPath(); c.rect(r.x, r.y, r.w, r.h); c.clip();
      const bg = c.createLinearGradient(0, r.y, 0, r.y + r.h); bg.addColorStop(0, '#dfe6ec'); bg.addColorStop(1, '#f3efe8'); c.fillStyle = bg; c.fillRect(r.x, r.y, r.w, r.h);
      const ca = Math.cos(this.az), sa = Math.sin(this.az), ce = Math.cos(this.el), se = Math.sin(this.el), dist = 15;
      const cx0 = W / 2, cy0 = D / 2, cam = { x: cx0 - sa * ce * dist, y: cy0 + ca * ce * dist, z: .4 + se * dist };
      const raw = (x, y, z) => {
        x -= cx0; y -= cy0; z -= .4; const u = x * ca + y * sa, v = -x * sa + y * ca;
        const dep = dist - (v * ce + z * se), k = dist / dep; return [u * k, (v * se - z * ce) * k, dep]; };
      const cor = [[0, 0], [W, 0], [W, D], [0, D]].flatMap(([x, y]) => [raw(x, y, 0), raw(x, y, 1.9)]);
      const mx = Math.max(...cor.map(p => Math.abs(p[0]))), y0 = Math.min(...cor.map(p => p[1])), y1 = Math.max(...cor.map(p => p[1]));
      const sc = Math.min((r.w - 26) / (2 * mx), (r.h - 34) / (y1 - y0)), X0 = r.x + r.w / 2, Y0 = r.y + r.h / 2 - (y0 + y1) / 2 * sc;
      const P = (x, y, z) => { const p = raw(x, y, z); return [X0 + p[0] * sc, Y0 + p[1] * sc, p[2]]; };
      const quad = (pts, col, line) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = line || col; c.lineWidth = line ? 1 : .7; c.stroke(); };
      const flat = (x, y, w, d, z, col, line) => quad([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], col, line);
      flat(-.5, -.3, W + 1, D + .9, -.12, 'rgba(60,50,40,.10)'); flat(-.16, -.16, W + .32, D + .32, -.02, '#cfcac1');
      for (const R of ROOMS) {
        if (R.tile) for (let x = 0; x < R.w - .01; x += .4) for (let y = 0; y < R.d - .01; y += .4) flat(R.x + x, R.y + y, Math.min(.4, R.w - x), Math.min(.4, R.d - y), 0, (Math.round(x / .4) + Math.round(y / .4)) % 2 ? '#dfe5e7' : '#e9edee');
        else for (let y = 0, n = 0; y < R.d - .01; y += .3, n++) { const h = Math.min(.3, R.d - y), cut = R.w * ((n * 37 % 10) / 14 + .15); flat(R.x, R.y + y, cut, h, 0, ['#d6b48a', '#d0ad82', '#dbbb93', '#cfa97c'][n % 4]); flat(R.x + cut, R.y + y, R.w - cut, h, 0, ['#d2af84', '#dab991', '#cda87b', '#d6b48a'][n % 4]); }
      }
      // daylight through the windows
      quad([P(1.5, .1, .001), P(3.7, .1, .001), P(4.4, 2.5, .001), P(2.2, 2.5, .001)], 'rgba(255,244,214,.38)', 'rgba(255,244,214,0)');
      quad([P(6.5, .1, .001), P(7.9, .1, .001), P(8.4, 1.8, .001), P(7, 1.8, .001)], 'rgba(255,244,214,.34)', 'rgba(255,244,214,0)');

      const boxes = [], balls = [];
      const box = (x, y, z, w, d, h, col, o = {}) => boxes.push({ x0: x, y0: y, z0: z, x1: x + w, y1: y + d, z1: z + h, col, ...o });
      for (const a of WALLS) {
        const near = a.side === 'n' ? cam.y < 0 : a.side === 's' ? cam.y > D : a.side === 'w' ? cam.x < 0 : a.side === 'e' ? cam.x > W : null;
        const top = near === null ? .95 : near ? .14 : 1.9, hz = a.w > a.d, col = near === null ? '#f1eee8' : '#f7f4ee';
        const from = hz ? a.x : a.y, to = from + (hz ? a.w : a.d); let at = from;
        const seg = (f, t, z, h, cc = col, o) => { if (t - f > .001 && h > 0) hz ? box(f, a.y, z, t - f, a.d, h, cc, o) : box(a.x, f, z, a.w, t - f, h, cc, o); };
        for (const [f, t, kind] of a.open) {
          seg(at, f, 0, top);
          if (kind === 'window') { seg(f, t, 0, Math.min(top, .7)); if (top > 1.5) { seg(f, t, .7, .95, '#bfe0f2', { glass: true }); seg(f, t, 1.65, top - 1.65); } }
          at = t;
        }
        seg(at, to, 0, top);
      }
      const rugs = [], solid = [];
      for (const i of this.items) (KIT[i.k].flat ? rugs : solid).push(i);
      for (const i of rugs) for (const [x, y, z, w, d, h, col] of this.parts(i)) flat(x, y, w, d, z + h, col);
      c.save(); for (const i of solid) { const [w, d] = this.size(i); flat(i.x - .05, i.y - .03, w + .16, d + .16, .013, 'rgba(50,35,20,.10)', 'rgba(50,35,20,0)'); flat(i.x - .01, i.y, w + .07, d + .08, .013, 'rgba(50,35,20,.13)', 'rgba(50,35,20,0)'); } c.restore();
      for (const i of solid) {
        const on = i.id === this.sel;
        for (const [x, y, z, w, d, h, col] of this.parts(i)) box(x, y, z, w, d, h, col, { on });
        for (const [x, y, z, q, col, glow] of this.balls(i)) boxes.push({ x0: x - q, y0: y - q, z0: z - q, x1: x + q, y1: y + q, z1: z + q, ball: q, col, glow });
      }
      // a may go under b when a plane between them has the camera on b's side; the order matters only if the reverse is wrong.
      const e = 1e-4, under = (a, b) => a.z1 <= b.z0 + e || (a.x1 <= b.x0 + e && cam.x >= a.x1 - e) || (a.x0 >= b.x1 - e && cam.x <= a.x0 + e) || (a.y1 <= b.y0 + e && cam.y >= a.y1 - e) || (a.y0 >= b.y1 - e && cam.y <= a.y0 + e);
      const first = (a, b) => { const p = under(a, b), q = under(b, a); return p !== q ? p : !p && a.dep > b.dep; };
      for (const b of boxes) {
        const v = b.v = [P(b.x0, b.y0, b.z0), P(b.x1, b.y0, b.z0), P(b.x1, b.y1, b.z0), P(b.x0, b.y1, b.z0), P(b.x0, b.y0, b.z1), P(b.x1, b.y0, b.z1), P(b.x1, b.y1, b.z1), P(b.x0, b.y1, b.z1)];
        b.l = Math.min(...v.map(p => p[0])); b.r = Math.max(...v.map(p => p[0])); b.t = Math.min(...v.map(p => p[1])); b.b = Math.max(...v.map(p => p[1])); b.dep = v.reduce((s, p) => s + p[2], 0); b.m = 0;
      }
      const order = [], visit = b => {
        if (b.m) return; b.m = 1;
        for (const a of boxes) if (a !== b && a.m !== 2 && a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b && first(a, b)) visit(a);
        b.m = 2; order.push(b); };
      boxes.sort((a, b) => b.dep - a.dep).forEach(visit); this.order = order; this.cam = cam;
      for (const b of order) {
        const v = b.v;
        if (b.ball) {
          const p = P((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2), q = b.ball * sc * dist / p[2];
          if (b.glow) { const g = c.createRadialGradient(p[0], p[1], q * .4, p[0], p[1], q * 4); g.addColorStop(0, 'rgba(255,220,140,.5)'); g.addColorStop(1, 'rgba(255,220,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], q * 4, 0, 7); c.fill(); }
          const g = c.createRadialGradient(p[0] - q * .35, p[1] - q * .4, q * .1, p[0], p[1], q); g.addColorStop(0, shade(b.col, 1.22)); g.addColorStop(1, shade(b.col, b.glow ? 1 : .74)); c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], q, 0, 7); c.fill(); continue;
        }
        if (b.glass) c.globalAlpha = .55;
        if (cam.y > b.y1) quad([v[3], v[2], v[6], v[7]], shade(b.col, .86)); if (cam.y < b.y0) quad([v[0], v[1], v[5], v[4]], shade(b.col, .74));
        if (cam.x > b.x1) quad([v[1], v[2], v[6], v[5]], shade(b.col, .78)); if (cam.x < b.x0) quad([v[0], v[3], v[7], v[4]], shade(b.col, .8));
        quad([v[4], v[5], v[6], v[7]], shade(b.col, 1.03)); c.globalAlpha = 1;
      }
      const s = this.item;
      if (s) { const [w, d] = this.size(s); c.lineJoin = 'round'; const q = [P(s.x - .05, s.y - .05, .02), P(s.x + w + .05, s.y - .05, .02), P(s.x + w + .05, s.y + d + .05, .02), P(s.x - .05, s.y + d + .05, .02)]; c.beginPath(); q.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.strokeStyle = 'rgba(59,108,240,.85)'; c.lineWidth = 2; c.stroke(); }
      c.restore();
      if (this.r2) { c.fillStyle = '#d9d7d1'; r.w === this.r2.w ? c.fillRect(r.x, r.y + r.h - 1, r.w, 1) : c.fillRect(r.x, r.y, 1, r.h); }
    }
    at(x, y) {
      const mx = (x - this.ox) / this.S, my = (y - this.oy) / this.S, pad = 5 / this.S;
      const on = i => { const [w, d] = this.size(i); return mx > i.x - pad && my > i.y - pad && mx < i.x + w + pad && my < i.y + d + pad; };
      return [...this.items].reverse().find(i => !KIT[i.k].flat && on(i)) || this.items.find(on); }
    snap(i) {
      const [w, d] = this.size(i), t = .1;
      for (const v of [0, 5.4]) if (Math.abs(i.x - v) < t) i.x = v; for (const v of [5.3, W]) if (Math.abs(i.x + w - v) < t) i.x = v - w;
      for (const v of i.x > 5.2 ? [0, 3.8] : [0]) if (Math.abs(i.y - v) < t) i.y = v; for (const v of i.x > 5.2 ? [3.7, D] : [D]) if (Math.abs(i.y + d - v) < t) i.y = v - d;
      i.x = clamp(i.x, 0, W - w); i.y = clamp(i.y, 0, D - d); }
    turn() { const i = this.item; if (!i) return; this.save(); const [w, d] = this.size(i); i.r = (i.r + 1) % 4; i.x += (w - d) / 2; i.y += (d - w) / 2; this.snap(i); }
    copy() { const i = this.item; if (!i) return; this.save(); const n = { ...i, id: ++this.nextID, x: i.x + .3, y: i.y + .3 }; this.snap(n); this.items.push(n); this.sel = n.id; }
    remove() { if (!this.item) return; this.save(); this.items = this.items.filter(i => i.id !== this.sel); this.sel = 0; }
    back() { const u = this.undo.pop(); if (u) this.items = JSON.parse(u); }
    add(k, mx, my) { this.save(); const K = KIT[k], n = { id: ++this.nextID, k, x: mx - K.w / 2, y: my - K.d / 2, r: 0 }; this.snap(n); this.items.push(n); this.sel = n.id; }
    pointer(t, x, y) {
      if (t === 'down') {
        const s = this.segs && this.segs.find(q => hit(q, x, y)); if (s) { this.view = s.i; return true; }
        if (hit(this.rSpin, x, y)) { this.spin = !this.spin; if (!this.r3) this.view = 1; return true; }
        if (this.rSide.w && hit(this.rSide, x, y)) { const k = CATALOG[Math.floor((y - this.rSide.y - 8 + this.list) / 66)]; if (k) { this.ghost = { k, x, y, sx: x, sy: y }; this.gs = this.r2 ? this.S : 40; } return true; }
        if (this.r2 && hit(this.rTurn, x, y)) { this.turn(); return true; }
        if (hit(this.r2, x, y)) { const i = this.at(x, y); this.sel = i ? i.id : 0; if (i) { this.save(); this.drag = { dx: (x - this.ox) / this.S - i.x, dy: (y - this.oy) / this.S - i.y }; } else this.pan = { x, y }; return true; }
        if (hit(this.r3, x, y)) { this.orbit = { x, y }; return true; }
      } else if (t === 'move') {
        if (this.drag && this.item) { const i = this.item; i.x = (x - this.ox) / this.S - this.drag.dx; i.y = (y - this.oy) / this.S - this.drag.dy; this.snap(i); return true; }
        if (this.orbit) { this.turn3(x - this.orbit.x, y - this.orbit.y); this.orbit = { x, y }; return true; }
        if (this.pan) { this.panX += x - this.pan.x; this.panY += y - this.pan.y; this.pan = { x, y }; return true; }
        if (this.ghost) { this.ghost.x = x; this.ghost.y = y; return true; }
      } else if (t === 'up') {
        if (this.ghost) { const g = this.ghost, still = Math.hypot(x - g.sx, y - g.sy) < 6; if (still) this.add(g.k, 2.6, 2.9); else if (hit(this.r2, x, y)) this.add(g.k, (x - this.ox) / this.S, (y - this.oy) / this.S); }
        this.drag = this.orbit = this.pan = this.ghost = null; return true;
      } else if (t === 'right') {
        const i = hit(this.r2, x, y) && this.at(x, y); if (!i) return; this.sel = i.id; return { menu: this.edit() }; }
    }
    turn3(dx, dy) { this.az -= dx * .008; this.el = clamp(this.el + dy * .005, .35, 1.4); }
    scroll(x, y, dx, dy) {
      if (hit(this.rSide, x, y)) this.list = clamp(this.list - dy, 0, this.max || 0);
      else if (hit(this.r3, x, y)) this.turn3(dx, dy);
      else if (this.r2) { this.panX = clamp(this.panX + dx, -this.r2.w / 2, this.r2.w / 2); this.panY = clamp(this.panY + dy, -this.r2.h / 2, this.r2.h / 2); }
      return true; }
    key(k, m) {
      if (m.cmd && k === 'd') this.copy(); else if (m.cmd && k === 'z') this.back(); else if (m.cmd) return;
      else if (k === 'Backspace' || k === 'Delete') this.remove(); else if (k === 'Escape') this.sel = 0;
      else if (this.item && k.startsWith('Arrow')) { const i = this.item, s = .05; i.x += k === 'ArrowRight' ? s : k === 'ArrowLeft' ? -s : 0; i.y += k === 'ArrowDown' ? s : k === 'ArrowUp' ? -s : 0; const [w, d] = this.size(i); i.x = clamp(i.x, 0, W - w); i.y = clamp(i.y, 0, D - d); }
      else return; return true; }
    text(s) { if (s === 'r' || s === 'R') { this.turn(); return true; } }
    tick(now, dt) { if (this.spin && this.r3) { this.az += dt * .45; return true; } }
    edit() { return [{ t: 'Undo', k: '⌘Z', off: !this.undo.length, f: () => this.back() }, null, { t: 'Rotate 90°', k: 'R', off: !this.item, f: () => this.turn() }, { t: 'Duplicate', k: '⌘D', off: !this.item, f: () => this.copy() }, { t: 'Delete', k: '⌫', off: !this.item, f: () => this.remove() }]; }
    menus() { return [{ t: 'Edit', items: this.edit() }, { t: 'View', items: [...['Plan', 'Split', '3D'].map((t, i) => ({ t, on: this.view === i, f: () => { this.view = i; } })), null, { t: 'Turntable', on: this.spin, f: () => { this.spin = !this.spin; if (!this.view) this.view = 1; } }, { t: 'Centre Plan', f: () => { this.panX = this.panY = 0; } }] }]; }
  }

  // ───────────────────────── Notes
  class Notes {
    static id = 'notes'; static title = 'Notes'; static base = [700, 480];
    constructor() {
      this.notes = [
        'Garden flat, second visit\nCeiling height 2.48 m in the living room, 2.40 m in the bedroom.\nThe sofa fits under the north window. Leave 60 cm to the shelf.\n\nTo check\n– Radiator behind the TV bench\n– Door swing into the bathroom\n– Socket next to the bed\n',
        'Paint and materials\nWalls: warm white, matt.\nFloor: oiled oak, 14 cm boards.\nBathroom: light grey tiles, 40 × 40.\n',
        'Questions for Thursday\nCan the partition move by 20 cm?\nWho measures the kitchen niche?\n'];
      this.n = 0; this.caret = this.notes[0].length; this.y = 0; this.blink = true; this.t = 0;
    }
    lines(c, w) {
      const s = this.notes[this.n], out = []; let i = 0, y = 0;
      s.split('\n').forEach((p, k) => {
        const big = k === 0, lh = big ? 34 : 24; font(c, big ? 22 : 14.5, big ? 700 : 400);
        let a = 0;
        do { let b = p.length;
          if (c.measureText(p.slice(a)).width > w) { b = a + 1; while (b < p.length && c.measureText(p.slice(a, b + 1)).width <= w) b++; const sp = p.lastIndexOf(' ', b); if (b < p.length && sp > a) b = sp + 1; }
          out.push({ s: p.slice(a, b), i: i + a, y, h: lh, big, end: b >= p.length }); y += lh; a = b;
        } while (a < p.length);
        i += p.length + 1;
      });
      out.h = y; return out; }
    draw(c, w, h, win) {
      const sw = w > 520 ? 190 : 0, x = sw + 30, tw = w - x - 30;
      c.fillStyle = '#1e1e20'; c.fillRect(0, 0, w, h);
      c.save(); c.beginPath(); c.rect(sw, TITLE, w - sw, h - TITLE); c.clip();
      const L = this.L = this.lines(c, tw); this.x0 = x; this.y0 = TITLE + 18; this.maxY = Math.max(0, L.h + 50 - (h - TITLE)); if (this.vh !== h - TITLE) { this.vh = h - TITLE; this.follow = true; } if (this.follow) this.reveal(); this.y = clamp(this.y, 0, this.maxY);
      for (const l of L) { const y = this.y0 + l.y - this.y; font(c, l.big ? 22 : 14.5, l.big ? 700 : 400); c.fillStyle = l.big ? '#fff' : '#dcdce0'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(l.s, x, y + l.h / 2);
        if (this.blink && this.caret >= l.i && (this.caret < l.i + l.s.length || (l.end && this.caret === l.i + l.s.length))) { const cx = x + c.measureText(l.s.slice(0, this.caret - l.i)).width; c.fillStyle = '#f6c945'; c.fillRect(cx, y + 3, 2, l.h - 6); } }
      c.restore();
      if (sw) { c.fillStyle = '#29292c'; c.fillRect(0, 0, sw, h); c.fillStyle = '#111'; c.fillRect(sw - 1, 0, 1, h);
        this.notes.forEach((s, i) => { const y = TITLE + 8 + i * 58, p = s.split('\n'); if (i === this.n) { rr(c, 8, y, sw - 17, 52, 7); c.fillStyle = '#8a6d1f'; c.fill(); }
          c.save(); c.beginPath(); c.rect(18, y, sw - 40, 52); c.clip(); label(c, p[0] || 'New note', 18, y + 17, 12.5, '#fff', 600); label(c, p[1] || 'No text', 18, y + 36, 11, i === this.n ? '#f0e6c8' : '#98989f'); c.restore(); }); }
      this.sw = sw; label(c, 'Notes', sw ? sw + 30 : 84, TITLE / 2, 13, '#e8e8ea', 600); }
    show() { this.blink = true; this.t = 0; this.follow = true; }
    // Keeps the caret in sight, after the lines are laid out.
    reveal() { this.follow = false; const l = this.L && this.L.find(l => this.caret >= l.i && this.caret <= l.i + l.s.length); if (l) { if (l.y + l.h * 2 - this.y > this.vh - 30) this.y = l.y + l.h * 2 - this.vh + 30; if (l.y < this.y) this.y = l.y; } }
    pointer(t, x, y, win, c) {
      if (t !== 'down') return;
      if (x < this.sw) { const i = Math.floor((y - TITLE - 8) / 58); if (this.notes[i] != null) { this.n = i; this.caret = this.notes[i].length; this.y = 0; } return true; }
      if (!this.L) return; const yy = y - this.y0 + this.y, l = this.L.find(l => yy < l.y + l.h) || this.L[this.L.length - 1];
      font(c, l.big ? 22 : 14.5, l.big ? 700 : 400); let k = 0; while (k < l.s.length && c.measureText(l.s.slice(0, k + 1)).width - c.measureText(l.s[k]).width / 2 < x - this.x0) k++;
      this.caret = l.i + k; this.blink = true; this.t = 0; return true; }
    scroll(x, y, dx, dy) { this.y = clamp(this.y - dy, 0, this.maxY || 0); return true; }
    text(s) { const n = this.notes[this.n]; this.notes[this.n] = n.slice(0, this.caret) + s + n.slice(this.caret); this.caret += s.length; this.show(); return true; }
    key(k, m) {
      const n = this.notes[this.n];
      if (k === 'Enter') return this.text('\n'); if (k === 'Tab') return this.text('    ');
      if (k === 'Backspace') { if (this.caret) { this.notes[this.n] = n.slice(0, this.caret - 1) + n.slice(this.caret); this.caret--; } }
      else if (k === 'ArrowLeft') this.caret = Math.max(0, this.caret - 1); else if (k === 'ArrowRight') this.caret = Math.min(n.length, this.caret + 1);
      else if (k === 'ArrowUp') this.caret = Math.max(0, n.lastIndexOf('\n', this.caret - 1)); else if (k === 'ArrowDown') { const e = n.indexOf('\n', this.caret); this.caret = e < 0 ? n.length : e + 1; }
      else return; this.show(); return true; }
    tick(now, dt, focus) { this.t += dt; if (!focus) { if (this.blink) { this.blink = false; return true; } return; } if (this.t > .53) { this.t = 0; this.blink = !this.blink; return true; } }
    menus() { return [{ t: 'File', items: [{ t: 'New Note', k: '⌘N', f: () => { this.notes.unshift(''); this.n = 0; this.caret = 0; } }] }, { t: 'Edit', items: [{ t: 'Go to End', f: () => { this.caret = this.notes[this.n].length; this.show(); } }, { t: 'Clear Note', f: () => { this.notes[this.n] = ''; this.caret = 0; } }] }]; }
  }

  // ───────────────────────── Clock
  class Clock {
    static id = 'clock'; static title = 'Clock'; static base = [640, 420];
    constructor() { this.tab = 0; this.sum = 0; this.from = 0; this.laps = []; }
    get ms() { return this.sum + (this.from ? performance.now() - this.from : 0); }
    draw(c, w, h) {
      c.fillStyle = '#161617'; c.fillRect(0, 0, w, h); c.fillStyle = '#262628'; c.fillRect(0, 0, w, TITLE);
      this.segs = segmented(c, w / 2 - 88, 8, ['World Clock', 'Stopwatch'], this.tab, true);
      const H = h - TITLE;
      if (this.tab === 0) {
        const C = [['Lisbon', 'Europe/Lisbon'], ['New York', 'America/New_York'], ['Tokyo', 'Asia/Tokyo']], cw = w / 3, r = Math.min(cw * .38, H * .3), now = Date.now();
        C.forEach(([n, z], i) => {
          const p = new Intl.DateTimeFormat('en-GB', { timeZone: z, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now).split(':').map(Number), s = now / 1000 % 60;
          const x = cw * (i + .5), y = TITLE + H * .42, day = p[0] >= 7 && p[0] < 19;
          c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = day ? '#f5f5f7' : '#2c2c2f'; c.fill(); const fg = day ? '#1c1c1e' : '#f5f5f7';
          for (let k = 0; k < 60; k++) { const a = k * Math.PI / 30, b = k % 5 ? .95 : .9; c.beginPath(); c.moveTo(x + Math.sin(a) * r * b, y - Math.cos(a) * r * b); c.lineTo(x + Math.sin(a) * r * .985, y - Math.cos(a) * r * .985); c.strokeStyle = fg; c.globalAlpha = k % 5 ? .35 : .9; c.lineWidth = k % 5 ? 1 : 1.8; c.stroke(); } c.globalAlpha = 1;
          for (let k = 1; k < 13; k++) label(c, '' + k, x + Math.sin(k * Math.PI / 6) * r * .76, y - Math.cos(k * Math.PI / 6) * r * .76, r * .17, fg, 600, 'center');
          const hand = (a, l, t, col, tail = 0) => { c.strokeStyle = col; c.lineWidth = t; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - Math.sin(a) * r * tail, y + Math.cos(a) * r * tail); c.lineTo(x + Math.sin(a) * r * l, y - Math.cos(a) * r * l); c.stroke(); c.lineCap = 'butt'; };
          hand((p[0] % 12 + p[1] / 60) * Math.PI / 6, .5, r * .06, fg); hand((p[1] + s / 60) * Math.PI / 30, .74, r * .045, fg); hand(s * Math.PI / 30, .86, r * .018, '#ff9f0a', .16);
          c.beginPath(); c.arc(x, y, r * .045, 0, 7); c.fillStyle = '#ff9f0a'; c.fill();
          label(c, n, x, y + r + 24, 14, '#fff', 600, 'center'); label(c, `${String(p[0]).padStart(2, '0')}:${String(p[1]).padStart(2, '0')}`, x, y + r + 44, 12.5, '#9a9aa0', 400, 'center');
        });
      } else {
        const t = this.ms, f = v => String(Math.floor(v)).padStart(2, '0'), str = v => `${f(v / 60000)}:${f(v / 1000 % 60)}.${f(v / 10 % 100)}`, size = Math.min(w * .15, H * .3), y = TITLE + H * .3;
        font(c, size, 250); c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.textAlign = 'left'; const cw = c.measureText('0').width, S = str(t); let x = w / 2 - S.length * cw / 2;
        for (const ch of S) { c.textAlign = 'center'; c.fillText(ch, x + cw / 2, y); x += cw; }
        const by = TITLE + H * .62, b = (x, t, bg, fg) => { c.beginPath(); c.arc(x, by, 34, 0, 7); c.fillStyle = bg; c.fill(); label(c, t, x, by, 13, fg, 500, 'center'); return { x: x - 34, y: by - 34, w: 68, h: 68 }; };
        this.bL = b(w / 2 - 60, this.from ? 'Lap' : 'Reset', '#333336', '#fff'); this.bR = b(w / 2 + 60, this.from ? 'Stop' : 'Start', this.from ? '#4a1614' : '#0f3a1c', this.from ? '#ff6961' : '#3ddc6b');
        this.laps.slice(-3).reverse().forEach((v, i) => { const y = by + 58 + i * 20; if (y < h - 8) label(c, `Lap ${this.laps.length - i}     ${str(v)}`, w / 2, y, 12.5, '#a9a9af', 400, 'center'); });
      } }
    pointer(t, x, y) {
      if (t !== 'down') return; const s = this.segs && this.segs.find(q => hit(q, x, y)); if (s) { this.tab = s.i; return true; }
      if (this.tab && hit(this.bR, x, y)) { if (this.from) { this.sum = this.ms; this.from = 0; } else this.from = performance.now(); return true; }
      if (this.tab && hit(this.bL, x, y)) { if (this.from) this.laps.push(this.ms); else { this.sum = 0; this.laps = []; } return true; } }
    tick() { return this.tab === 0 || !!this.from; }
    menus() { return [{ t: 'View', items: [{ t: 'World Clock', on: !this.tab, f: () => { this.tab = 0; } }, { t: 'Stopwatch', on: !!this.tab, f: () => { this.tab = 1; } }] }]; }
  }

  // ───────────────────────── Calculator
  class Calculator {
    static id = 'calculator'; static title = 'Calculator'; static base = [250, 372]; static fixed = true;
    constructor() { this.d = '0'; this.a = null; this.op = null; this.fresh = true; this.press = null; }
    draw(c, w, h) {
      c.fillStyle = '#2a2a2d'; c.fillRect(0, 0, w, h); let s = this.d; font(c, 44, 300); let z = 44; while (c.measureText(s).width > w - 36 && z > 16) font(c, --z, 300); label(c, s, w - 18, 82, z, '#fff', 300, 'right');
      const K = ['AC', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '='], g = 8, b = (w - 24 - 3 * g) / 4, y0 = 122, bh = (h - y0 - 12 - 4 * g) / 5; let i = 0; this.keys = [];
      for (const k of K) { const col = i % 4, row = Math.floor(i / 4), wide = k === '0', r = { k, x: 12 + col * (b + g), y: y0 + row * (bh + g), w: wide ? b * 2 + g : b, h: bh }; i += wide ? 2 : 1; const o = '÷×−+='.includes(k), f = i <= 4 && !o; rr(c, r.x, r.y, r.w, r.h, bh / 2); c.fillStyle = shade(o ? (this.op === k && this.fresh ? '#c97a0a' : '#ff9f0a') : f ? '#6a6a6e' : '#47474b', this.press === k ? 1.35 : 1); c.fill(); label(c, k, r.x + r.w / 2, r.y + r.h / 2, 19, '#fff', 500, 'center'); this.keys.push(r); } }
    hit(k) {
      const v = parseFloat(this.d), show = n => { this.d = Number.isFinite(n) ? String(+n.toPrecision(10)) : 'Error'; };
      const run = () => { if (this.op && this.a != null) show({ '÷': this.a / v, '×': this.a * v, '−': this.a - v, '+': this.a + v }[this.op]); };
      if (/^[0-9]$/.test(k)) { this.d = this.fresh || this.d === '0' ? k : (this.d + k).slice(0, 14); this.fresh = false; }
      else if (k === '.') { if (this.fresh) this.d = '0.'; else if (!this.d.includes('.')) this.d += '.'; this.fresh = false; }
      else if (k === 'AC') { this.d = '0'; this.a = this.op = null; this.fresh = true; } else if (k === '±') show(-v); else if (k === '%') show(v / 100);
      else if (k === '=') { run(); this.op = this.a = null; this.fresh = true; } else if ('÷×−+'.includes(k)) { if (!this.fresh) run(); this.a = parseFloat(this.d); this.op = k; this.fresh = true; } else return; return true; }
    pointer(t, x, y) { if (t === 'down') { const k = (this.keys || []).find(q => hit(q, x, y)); if (k) { this.press = k.k; this.hit(k.k); return true; } } if (t === 'up' && this.press) { this.press = null; return true; } }
    text(s) { let r; for (const ch of s) r = this.hit({ '*': '×', '/': '÷', '-': '−', ',': '.' }[ch] || ch) || r; return r; }
    key(k) { if (k === 'Enter') return this.hit('='); if (k === 'Escape') return this.hit('AC'); if (k === 'Backspace') { this.d = this.d.length > 1 ? this.d.slice(0, -1) : '0'; return true; } }
    menus() { return [{ t: 'Edit', items: [{ t: 'Clear', k: 'esc', f: () => this.hit('AC') }] }]; }
  }

  function icon(c, id, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s / 64, s / 64); rr(c, 2, 2, 60, 60, 14); c.clip();
    const g = (a, b) => { const q = c.createLinearGradient(0, 0, 0, 64); q.addColorStop(0, a); q.addColorStop(1, b); c.fillStyle = q; c.fillRect(0, 0, 64, 64); };
    if (id === 'floorplan') { g('#5b8cff', '#2f56d8'); c.strokeStyle = '#fff'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); c.moveTo(34, 50); c.lineTo(14, 50); c.lineTo(14, 14); c.lineTo(50, 14); c.lineTo(50, 50); c.lineTo(45, 50); c.moveTo(34, 14); c.lineTo(34, 24); c.moveTo(34, 33); c.lineTo(34, 38); c.lineTo(50, 38); c.stroke(); c.fillStyle = '#ffd479'; c.fillRect(19, 19, 10, 7); }
    else if (id === 'notes') { g('#fff', '#ececee'); c.fillStyle = '#f7c83c'; c.fillRect(0, 0, 64, 20); c.strokeStyle = '#b9b9c0'; c.lineWidth = 2.4; for (const y of [31, 40, 49]) { c.beginPath(); c.moveTo(13, y); c.lineTo(y === 49 ? 36 : 51, y); c.stroke(); } }
    else if (id === 'clock') { g('#1b1b1d', '#050506'); c.fillStyle = '#fff'; c.beginPath(); c.arc(32, 32, 23, 0, 7); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 3.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(22, 25); c.lineTo(32, 32); c.lineTo(44, 22); c.stroke(); c.strokeStyle = '#ff9f0a'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(29, 27); c.lineTo(40, 47); c.stroke(); }
    else { g('#58585c', '#2d2d30'); for (let i = 0; i < 9; i++) { c.fillStyle = i % 3 === 2 ? '#ff9f0a' : '#d6d6da'; c.beginPath(); c.arc(17 + i % 3 * 15, 27 + Math.floor(i / 3) * 12.5, 4.6, 0, 7); c.fill(); } c.fillStyle = '#e9e9ec'; c.fillRect(13, 10, 38, 8); }
    c.restore(); }

  root.MacApps = { list: [Calculator, Clock, FloorPlan, Notes], icon, label, font, rr, hit, clamp, TITLE };
})(window);
