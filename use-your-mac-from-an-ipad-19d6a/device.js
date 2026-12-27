// The iPad: shows the decoded picture, turns touches, a mouse, a pen, the trackpad and keys into Sill's input messages.
(function () {
  const $ = id => document.getElementById(id), el = (t, cls, html) => { const e = document.createElement(t); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = {
    apps: svg('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21"/>'), menus: svg('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 13h7M7 16.500h5"/>'),
    keyboard: svg('<rect x="2" y="5.500" width="20" height="13" rx="2.500"/><path d="M6 9.500h.01M10 9.500h.01M14 9.500h.01M18 9.500h.01M7.500 14.800h9"/>'), desktop: svg('<rect x="3" y="4" width="18" height="12.500" rx="2"/><path d="M12 16.500V20M8 20.500h8"/>'),
    settings: svg('<circle cx="12" cy="12" r="3"/><path d="M12 2.800v2.700M12 18.500v2.700M2.800 12h2.700M18.500 12h2.700M5.500 5.500l1.900 1.900M16.600 16.600l1.900 1.900M18.500 5.500l-1.900 1.900M7.400 16.600l-1.900 1.900"/><circle cx="12" cy="12" r="6.500"/>') };
  const QUALITY = [['Low', 4e6], ['Efficient', 8e6], ['Balanced', 15e6], ['High', 25e6], ['Pro', 40e6], ['Ultra', 80e6]];
  const TEXT = [1, 1.25, 1.5, 1.75], TOUCH_HOLD = 450, SLOP = 8;

  const mac = new Mac($('desktop'), $('cursor')), host = new Host(mac);
  const S = { portrait: null, phone: false, text: 1, kb: false, stats: false, windows: [], apps: [], icons: {}, thumbs: {}, menus: null, active: null, set: {}, focus: 'device', mods: {} };
  const zoom = new StreamZoom(), coast = new ScrollMomentum(), pane = $('pane'), pic = $('picture'), pc = pic.getContext('2d');
  let link = null, pictureFrame = null, picW = 0, picH = 0, redraw = false, pointer = { x: .5, y: .5, shown: false };
  const count = { frames: 0, bytes: 0, rtt: [] };

  const decoder = new PictureDecoder((f, w, h) => { if (pictureFrame) pictureFrame.close(); pictureFrame = f; const fresh = w !== picW || h !== picH; picW = w; picH = h; count.frames++; redraw = true; if (fresh) placePointer(); }, () => send(KIND.keyframeRequest));
  const send = (k, p) => { if (link) link.send(k, p); };
  const input = e => send(KIND.input, e);

  // ── Session
  function connect() {
    if (link) return; $('looking').textContent = 'Connecting…';
    const ch = new MessageChannel(); host.connect(ch.port1); link = new Link(ch.port2, take);
    setTimeout(() => { $('connect').hidden = true; $('session').hidden = false; $('ipad').classList.remove('off'); layoutPicture(); send(KIND.hello, { name: 'iPad', version: '0.7', view: view() }); }, 420);
  }
  function disconnect() {
    closePanel(); send(KIND.goodbye); const l = link; link = null; setTimeout(() => l && l.close(), 50); decoder.stop(); if (pictureFrame) pictureFrame.close(); pictureFrame = null; picW = picH = 0; S.at = null; redraw = true; zoom.reset(); tile();
    $('session').hidden = true; $('connect').hidden = false; $('ipad').classList.add('off'); $('looking').textContent = 'Looking for Macs on this network'; }
  function tile() { const c = $('tile').getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(mac.canvas, 0, 0, 320, 200); }
  function take(m) {
    count.bytes += m.body.length + 14;
    switch (m.kind) {
      case KIND.parameterSets: S.params = m.json(); return decoder.configure(S.params);
      case KIND.frame: return void decoder.feed(m);
      case KIND.windowList: { const l = m.json(), was = JSON.stringify(S.active); S.windows = l.windows; S.active = l.active; S.mac = l.macName; if (was !== JSON.stringify(S.active)) { zoom.reset(); pointer.shown = false; placePointer(); } return bar(); }
      case KIND.thumbnail: { const id = new DataView(m.body.buffer, m.body.byteOffset).getUint32(0); if (S.thumbs[id]) URL.revokeObjectURL(S.thumbs[id]); S.thumbs[id] = URL.createObjectURL(new Blob([m.body.subarray(4)], { type: 'image/jpeg' })); const i = document.querySelector(`.thumb[data-id="${id}"] .s`); if (i) { i.src = S.thumbs[id]; i.hidden = false; } return; }
      case KIND.appIcon: { const n = m.body[0], id = new TextDecoder().decode(m.body.subarray(1, 1 + n)); S.icons[id] = URL.createObjectURL(new Blob([m.body.subarray(1 + n)], { type: 'image/png' })); return; }
      case KIND.appList: S.apps = m.json(); return; case KIND.hostSettings: S.set = m.json(); if (S.open === 'settings') settings(); return;
      case KIND.macMenu: S.menus = m.json(); return;
      case KIND.macPointer: { const p = m.json(); if (p.mac) { pointer = { x: p.x, y: p.y, shown: p.inside }; placePointer(); } return; }
      case KIND.pong: { const d = performance.now() - new DataView(m.body.buffer, m.body.byteOffset).getFloat64(0); count.rtt.push(d); if (count.rtt.length > 9) count.rtt.shift(); return; }
    } }
  const view = () => ({ w: Math.max(80, pane.clientWidth), h: Math.max(60, pane.clientHeight), scale: S.text, density: +(Math.min(2, devicePixelRatio || 1) * Math.min(2, zoom.scale)).toFixed(2) });
  let vt; const viewportLater = () => { clearTimeout(vt); vt = setTimeout(() => send(KIND.viewport, view()), 90); };

  // ── Picture
  function layoutPicture() { const d = Math.min(2, devicePixelRatio || 1), w = Math.round(pane.clientWidth * d), h = Math.round(pane.clientHeight * d); if (w && (pic.width !== w || pic.height !== h)) { pic.width = w; pic.height = h; zoom.resized(size()); redraw = true; } placePointer(); }
  const size = () => ({ w: pane.clientWidth, h: pane.clientHeight });
  function videoRect() { const s = size(), k = picW ? Math.min(s.w / picW, s.h / picH) : 1, w = picW * k || s.w, h = picH * k || s.h; return { x: (s.w - w) / 2, y: (s.h - h) / 2, w, h }; }
  function paint() {
    redraw = false; const s = size(), d = pic.width / s.w; pc.setTransform(1, 0, 0, 1, 0, 0); pc.fillStyle = '#000'; pc.fillRect(0, 0, pic.width, pic.height); if (!pictureFrame) return;
    const r = videoRect(), a = zoom.zoomedPoint({ x: r.x, y: r.y }, s), k = zoom.scale; pc.imageSmoothingQuality = 'high'; if (k === 1 && Math.abs(r.w * d - picW) < 4 && Math.abs(r.h * d - picH) < 4) return pc.drawImage(pictureFrame, Math.round((pic.width - picW) / 2), Math.round((pic.height - picH) / 2)); pc.drawImage(pictureFrame, a.x * d, a.y * d, r.w * k * d, r.h * k * d); }
  const frac = (x, y) => { const p = zoom.unzoomed({ x, y }, size()), r = videoRect(); return { x: Math.max(0, Math.min(1, (p.x - r.x) / r.w)), y: Math.max(0, Math.min(1, (p.y - r.y) / r.h)) }; };
  const ptr = (a, p) => input({ pointer: { _0: a, x: p.x, y: p.y } });
  function scroll(p, dx, dy) { const r = videoRect(); input({ scroll: { x: p.x, y: p.y, dx: dx / zoom.scale / r.w, dy: dy / zoom.scale / r.h } }); }
  const phase = (n, p) => input({ scrollGesture: { _0: n, x: p.x, y: p.y } });
  function fling(p, vx, vy) { coast.start(vx, vy, () => phase('momentumBegan', p), (dx, dy) => scroll(p, dx, dy), () => phase('momentumEnded', p)); }
  function placePointer() { const c = $('padcursor'); c.toggleAttribute('hidden', !pointer.shown); if (!pointer.shown) return; const r = videoRect(), q = zoom.zoomedPoint({ x: r.x + pointer.x * r.w, y: r.y + pointer.y * r.h }, size()); c.style.transform = `translate(${q.x}px,${q.y}px)`; }
  const glow = $('touch'); function touchAt(e, on, held) { const g = document.querySelector('.glass').getBoundingClientRect(); glow.style.transform = `translate(${e.clientX - g.left}px,${e.clientY - g.top}px)`; glow.classList.toggle('on', on); glow.classList.toggle('held', !!held); }
  const speed = () => { const h = []; return { add(e) { h.push([e.timeStamp, e.clientX, e.clientY]); while (h.length > 2 && e.timeStamp - h[0][0] > 90) h.shift(); }, get(e) { if (h.length < 2 || e.timeStamp - h[h.length - 1][0] > 70) return [0, 0]; const a = h[0], b = h[h.length - 1], t = Math.max(8, b[0] - a[0]) / 1000; return [(b[1] - a[1]) / t, (b[2] - a[2]) / t]; } }; };

  // Touch: a tap clicks, a finger scrolls, a hold then drags (or right-clicks), two fingers pinch. A mouse or a pen is the pointer.
  (function () {
    const F = new Map(); let mode = null, timer = 0, v = null, start = null, pair = null;
    const local = e => { const r = pane.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const direct = e => e.pointerType !== 'touch';
    pane.addEventListener('pointerdown', e => {
      if (!link || !picW) return; e.preventDefault(); S.focus = 'device'; coast.stop(); pane.setPointerCapture(e.pointerId); const p = local(e); F.set(e.pointerId, p);
      if (direct(e)) { mode = 'direct'; pointer.shown = false; placePointer(); touchAt(e, true); if (e.button === 2) { ptr('rightDown', frac(p.x, p.y)); ptr('rightUp', frac(p.x, p.y)); mode = 'done'; } else ptr('leftDown', frac(p.x, p.y)); return; }
      touchAt(e, true);
      if (F.size === 1) { mode = 'tap'; start = p; v = speed(); v.add(e); timer = setTimeout(() => { if (mode === 'tap') { mode = 'held'; glow.classList.add('held'); if (navigator.vibrate) navigator.vibrate(8); } }, TOUCH_HOLD); }
      else if (F.size === 2) { clearTimeout(timer); if (mode === 'drag') ptr('leftUp', frac(start.x, start.y)); if (mode === 'scroll') phase('ended', frac(start.x, start.y)); const q = [...F.values()]; pair = { from: q.map(p => ({ ...p })), last: q.map(p => ({ ...p })) }; mode = zoom.zoomed ? 'pinch' : 'two'; } });
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
    pane.addEventListener('pointermove', e => {
      if (!link || !picW) return; const p = local(e), was = F.get(e.pointerId);
      if (direct(e)) { if (mode === 'direct') touchAt(e, true); if (mode !== 'done' && !S.padding) ptr('move', frac(p.x, p.y)); return; }
      if (!was) return; F.set(e.pointerId, p); touchAt(e, F.size === 1, mode === 'held' || mode === 'drag');
      if (F.size === 1) {
        v.add(e); if (mode === 'tap' && dist(p, start) > SLOP) { clearTimeout(timer); mode = 'scroll'; phase('began', frac(start.x, start.y)); }
        if (mode === 'held' && dist(p, start) > 4) { mode = 'drag'; ptr('move', frac(start.x, start.y)); ptr('leftDown', frac(start.x, start.y)); }
        if (mode === 'scroll') scroll(frac(start.x, start.y), p.x - was.x, p.y - was.y); if (mode === 'drag') ptr('move', frac(p.x, p.y)); return; }
      if (!pair) return; const q = [...F.values()].slice(0, 2);
      if (mode === 'two') { const sp = Math.abs(dist(...q) - dist(...pair.from)), tr = dist(mid(...q), mid(...pair.from)); if (sp >= 12 && sp > tr) mode = 'pinch'; else if (tr > SLOP) { mode = 'scroll2'; phase('began', frac(mid(...q).x, mid(...q).y)); } }
      if (mode === 'pinch' && dist(...pair.last) >= 1) { zoom.pinch(dist(...q) / dist(...pair.last), mid(...pair.last), mid(...q), size()); redraw = true; placePointer(); }
      if (mode === 'scroll2') { const a = mid(...pair.last), b = mid(...q); scroll(frac(b.x, b.y), b.x - a.x, b.y - a.y); }
      pair.last = q.map(p => ({ ...p })); });
    const up = e => {
      if (!F.has(e.pointerId)) return; const p = local(e); F.delete(e.pointerId); touchAt(e, false); clearTimeout(timer); if (!link) { mode = null; return; }
      if (direct(e)) { if (mode === 'direct') ptr('leftUp', frac(p.x, p.y)); mode = null; return; }
      if (F.size) return; const q = start && frac(start.x, start.y);
      if (e.type === 'pointercancel') { if (mode === 'drag') ptr('leftUp', frac(p.x, p.y)); mode = null; return; }
      if (mode === 'tap') { ptr('move', q); ptr('leftDown', q); ptr('leftUp', q); } else if (mode === 'held') { ptr('rightDown', q); ptr('rightUp', q); } else if (mode === 'drag') ptr('leftUp', frac(p.x, p.y));
      else if (mode === 'scroll') { phase('ended', q); fling(q, ...v.get(e)); } else if (mode === 'pinch') { zoom.settle(); viewportLater(); redraw = true; placePointer(); } mode = null; pair = null; };
    pane.addEventListener('pointerup', up); pane.addEventListener('pointercancel', up); pane.addEventListener('contextmenu', e => e.preventDefault());
    pane.addEventListener('wheel', e => { e.preventDefault(); if (!link || !picW) return; S.focus = 'device'; const p = local(e);
      if (e.ctrlKey || e.metaKey) { zoom.pinch(Math.exp(-e.deltaY * .01), p, p, size()); zoom.settle(); viewportLater(); redraw = true; placePointer(); } else scroll(frac(p.x, p.y), -e.deltaX, -e.deltaY); }, { passive: false });
  })();

  // The trackpad: drag moves the pointer, a tap clicks, a tap then a drag drags, two fingers scroll.
  (function () {
    const pad = $('pad'), F = new Map(); let moved = 0, most = 0, t0 = 0, lastTap = 0, down = false, v = null;
    pad.addEventListener('pointerdown', e => { if (!link) return; e.preventDefault(); S.focus = 'device'; coast.stop(); pad.setPointerCapture(e.pointerId); if (!F.size) { moved = 0; most = 0; t0 = e.timeStamp; if (e.timeStamp - lastTap < 320) { down = true; ptr('leftDown', pointer); } } F.set(e.pointerId, [e.clientX, e.clientY]); most = Math.max(most, F.size); v = speed(); v.add(e); touchAt(e, true, down); if (!pointer.shown) { pointer.shown = true; ptr('move', pointer); placePointer(); } });
    pad.addEventListener('pointermove', e => { const w = F.get(e.pointerId); if (!w) return; const dx = e.clientX - w[0], dy = e.clientY - w[1]; F.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.hypot(dx, dy); touchAt(e, true, down);
      if (F.size === 2) { v.add(e); return scroll(pointer, dx / 2, dy / 2); } if (moved < 3 || most > 1) return;
      const r = videoRect(), g = Math.min(2.2, 1.15 + Math.hypot(dx, dy) * .05); pointer.x = Math.max(0, Math.min(1, pointer.x + dx * g / r.w)); pointer.y = Math.max(0, Math.min(1, pointer.y + dy * g / r.h)); ptr('move', pointer); placePointer(); });
    const up = e => { if (!F.delete(e.pointerId)) return; touchAt(e, false); if (F.size) { if (most === 2 && moved > 12) fling(pointer, ...v.get(e)); return; }
      if (down) { down = false; ptr('leftUp', pointer); if (moved < 6) lastTap = 0; } else if (moved < 6 && e.timeStamp - t0 < 300) { if (most === 2 || e.button === 2) { ptr('rightDown', pointer); ptr('rightUp', pointer); } else { ptr('leftDown', pointer); ptr('leftUp', pointer); lastTap = e.timeStamp; } } };
    pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up); pad.addEventListener('contextmenu', e => e.preventDefault()); pad.addEventListener('wheel', e => { e.preventDefault(); if (link) scroll(pointer, -e.deltaX, -e.deltaY); }, { passive: false });
  })();

  // ── Keys
  const HID = { Enter: 0x28, Escape: 0x29, Backspace: 0x2a, Tab: 0x2b, ArrowRight: 0x4f, ArrowLeft: 0x50, ArrowDown: 0x51, ArrowUp: 0x52, Delete: 0x4c };
  function key(k, cmd) { const m = cmd ? 1 << 20 : 0, u = HID[k] || (/^[a-z]$/.test(k) ? 4 + k.charCodeAt(0) - 97 : 0); for (const down of [true, false]) input({ key: { hidUsage: u, down, modifiers: m, key: k } }); }
  function press(k) { if (S.mods.cmd && k.length === 1) key(k.toLowerCase(), true); else if (k.length === 1) input({ text: { _0: S.mods.shift ? k.toUpperCase() : k } }); else key(k); if (Object.keys(S.mods).length) { S.mods = {}; caps(); keyboard(); } }
  addEventListener('keydown', e => {
    if (e.target.tagName === 'BUTTON' && (e.key === 'Tab' || ((e.key === 'Enter' || e.key === ' ') && e.target.matches(':focus-visible')))) return;
    const cmd = e.metaKey || e.ctrlKey, k = e.key; if (cmd && !['d', 'z'].includes(k)) return; if (k.length > 1 && !HID[k]) return; if (S.open) { if (k === 'Escape') closePanel(); return; }
    e.preventDefault(); if (S.focus === 'device' && link) { if (k.length === 1 && !cmd) input({ text: { _0: k } }); else key(k, cmd); } else if (k.length === 1 && !cmd) mac.type(k); else mac.key(k, { cmd }); });
  function caps() { const c = $('caps'); c.replaceChildren(...[['esc', 'Escape'], ['tab', 'Tab'], ['cmd'], ['shift'], ['‹', 'ArrowLeft'], ['⌄', 'ArrowDown', 1], ['⌃', 'ArrowUp', 1], ['›', 'ArrowRight']].map(([t, k, w]) => { const b = el('button', 'cap' + (S.mods[t] ? ' on' : '') + (w ? ' wide' : ''), t); b.onpointerdown = e => { e.preventDefault(); if (k) press(k); else { S.mods[t] ? delete S.mods[t] : S.mods[t] = 1; caps(); } }; return b; })); }
  function keyboard() {
    const k = $('keyboard'); k.hidden = !S.kb; $('ipad').classList.toggle('keys', S.kb); if (!S.kb) return;
    const R = S.num ? [[...'1234567890'], [...'-/:;()@+='], ['num', ...'.,?!%*', 'Backspace'], ['num2', 'space', 'Enter']] : [[...'qwertyuiop'], [...'asdfghjkl'], ['shift', ...'zxcvbnm', 'Backspace'], ['num', 'space', '.', 'Enter']];
    k.replaceChildren(...R.map(r => { const d = el('div'); for (const n of r) { const L = { shift: '⇧', Backspace: '⌫', num: S.num ? 'ABC' : '123', num2: 'ABC', space: '', Enter: 'return' }[n], b = el('button', 'k' + (L != null && n !== 'space' ? ' f w' : '') + (n === 'space' ? ' space' : '') + (n === 'shift' && S.mods.shift ? ' on' : '')); b.textContent = L != null ? L : S.mods.shift ? n.toUpperCase() : n; b.setAttribute('aria-label', n); b.dataset.k = n;
      b.onpointerdown = e => { e.preventDefault(); S.focus = 'device'; if (n === 'shift') { S.mods.shift ? delete S.mods.shift : S.mods.shift = 1; keyboard(); } else if (n.startsWith('num')) { S.num = !S.num; keyboard(); } else press(n === 'space' ? ' ' : n); }; d.append(b); } return d; })); }

  // ── Bar and panels
  function button(id, name, fn, top) { const b = el('button', 'btn' + (S.open === id || (id === 'keyboard' && S.kb) || (id === 'desktop' && S.active && S.active.desktop) ? ' on' : ''), (top || ICON[id]) + `<span>${name}</span>`); b.id = 'b-' + id; b.onclick = fn; return b; }
  function bar() {
    const strip = el('div'); strip.id = 'strip';
    for (const w of S.windows) { const b = el('button', 'thumb' + (S.active && S.active.window === w.id ? ' on' : '')); b.dataset.id = w.id; b.dataset.app = w.app; b.setAttribute('aria-label', w.title); const s = el('img', 's'), i = el('img', 'i'); s.alt = i.alt = ''; if (S.thumbs[w.id]) s.src = S.thumbs[w.id]; else s.hidden = true; if (S.icons[w.app]) i.src = S.icons[w.app]; b.append(s, i);
      let t, held; b.onpointerdown = () => { held = false; t = setTimeout(() => { held = true; commands(w, b); }, 450); }; b.onpointerup = b.onpointerleave = () => clearTimeout(t); b.oncontextmenu = e => { e.preventDefault(); clearTimeout(t); held = true; commands(w, b); }; b.onclick = () => { if (!held) { closePanel(); send(KIND.selectSource, { window: w.id }); } }; strip.append(b); }
    const B = $('bar'); const x = $('strip') ? $('strip').scrollLeft : 0;
    B.replaceChildren(button('apps', 'Apps', () => toggle('apps', apps)), strip, button('menus', 'Menus', () => toggle('menus', menus)), button('text', S.text + '×', () => toggle('text', textSize), '<b>Aa</b>'), button('keyboard', 'Keyboard', () => { S.kb = !S.kb; closePanel(); keyboard(); bar(); }), button('desktop', 'Desktop', () => { closePanel(); send(KIND.selectSource, { desktop: true }); }), button('settings', 'Settings', () => toggle('settings', settings))); const on = strip.querySelector('.on'), at = JSON.stringify(S.active); strip.scrollLeft = on && S.at !== at ? on.offsetLeft + on.offsetWidth + 12 - strip.clientWidth : x; if (strip.clientWidth) S.at = at; }
  function toggle(id, fn) { if (S.open === id) return closePanel(); S.open = id; bar(); fn(); }
  function closePanel() { if (!S.open) return; S.open = null; $('panel').hidden = $('shade').hidden = true; bar(); }
  function panel(anchor, width, nodes, dark) {
    const p = $('panel'), g = document.querySelector('.glass').getBoundingClientRect(), a = anchor.getBoundingClientRect(); $('shade').hidden = false; $('shade').classList.toggle('dark', !!dark); const again = !p.hidden; p.hidden = false; p.style.animation = again ? 'none' : ''; p.replaceChildren(...nodes); width = Math.min(width, g.width - 16); p.style.width = width ? width + 'px' : 'auto';
    const w = p.offsetWidth; p.style.left = Math.max(8, Math.min(g.width - w - 8, a.left - g.left + a.width / 2 - w / 2)) + 'px'; const below = g.bottom - a.bottom - 16, above = a.top - g.top - 14; p.style.maxHeight = 'none'; const h = p.offsetHeight, down = h <= below || below >= above; p.style.maxHeight = (down ? below : above) + 'px'; p.style.top = (down ? a.bottom - g.top + 7 : Math.max(8, a.top - g.top - 7 - Math.min(h, above))) + 'px'; }
  $('shade').onpointerdown = e => { e.preventDefault(); closePanel(); };
  function apps() { const row = a => { const n = S.windows.filter(w => w.app === a.bundleID).length, b = el('button', 'row app', `<img alt="" src="${S.icons[a.bundleID] || ''}">${a.name}${n ? `<span>${n} window</span>` : ''}`); b.dataset.app = a.bundleID; b.onclick = () => { closePanel(); send(KIND.launchApp, { bundleID: a.bundleID }); }; return b; }, open = S.apps.filter(a => S.windows.some(w => w.app === a.bundleID)); panel($('b-apps'), 240, [el('h3', '', 'Open now'), ...open.map(row), el('h3', '', 'All apps'), ...S.apps.map(row)], true); }
  function menus() { if (!S.menus) return; const out = []; S.menus.menus.forEach((m, mi) => { out.push(el('h3', '', m.title)); m.items.forEach((i, ii) => { if (!i) return; const b = el('button', 'row item', `<span>${i.on ? '✓ ' : ''}${i.title}</span><kbd>${i.key || ''}</kbd>`); b.disabled = i.off; b.dataset.item = i.title; b.onclick = () => { closePanel(); send(KIND.pressMenuItem, { menu: mi, item: ii, title: i.title }); }; out.push(b); }); }); const h = el('h2', '', S.menus.app); panel($('b-menus'), 220, [h, ...out]); }
  function textSize() { const d = el('div', 'steps'); for (const t of TEXT) { const b = el('button', t === S.text ? 'on' : '', t + '×'); b.onclick = () => { S.text = t; bar(); textSize(); send(KIND.viewport, view()); }; d.append(b); } panel($('b-text'), 0, [d]); }
  function commands(w, b) { S.open = 'cmd'; const d = el('div', 'cmds'); for (const [t, a, c] of [['Close', 'close', '#ff5f57'], ['Minimize', 'minimize', '#febc2e'], ['Full Screen', 'fullScreen', '#28c840']]) { const q = el('button', '', `<i style="background:${c}"></i>${t}`); q.onclick = () => { closePanel(); send(KIND.windowCommand, { id: w.id, action: a }); }; d.append(q); } panel(b, 0, [d]); }
  function settings() {
    const s = S.set, seg = (names, on, fn) => { const d = el('div', 'seg'); names.forEach((n, i) => { const b = el('button', i === on ? 'on' : '', n); b.onclick = () => fn(i); d.append(b); }); return d; }, row = (t, v) => { const r = el('div', 'row', `<span>${t}</span>`); r.append(v); return r; }, group = (...r) => { const g = el('div', 'group'); g.append(...r); return g; };
    const at = QUALITY.findIndex(q => q[1] === s.bitrate), q = el('button', 'val', `${QUALITY[at][0]} — ${s.bitrate / 1e6} Mbps`); q.onclick = () => send(KIND.changeSettings, { bitrate: QUALITY[(at + 1) % QUALITY.length][1] });
    const h = el('h2', '', `<span>${S.mac}</span>`), done = el('button', '', 'Done'); done.onclick = closePanel; h.append(done); const sw = el('button', 'sw' + (S.stats ? ' on' : '')); sw.id = 'sw-stats'; sw.setAttribute('aria-label', 'Stats for Nerds'); sw.onclick = () => { S.stats = !S.stats; $('stats').hidden = !S.stats; settings(); };
    const bye = el('button', 'row', '<span style="color:#ff8a80">Disconnect</span>'); bye.onclick = disconnect;
    panel($('b-settings'), 292, [h, el('small', '', `${picW}×${picH} · ${s.fps} fps · ${S.params ? S.params.name : ''} · Wired`), group(row('Quality', q), row('Resolution', seg(['Retina', 'Standard'], s.retina ? 0 : 1, i => send(KIND.changeSettings, { retina: !i }))), row('Frame Rate', seg(['30 fps', '60 fps'], s.fps === 60 ? 1 : 0, i => send(KIND.changeSettings, { fps: i ? 60 : 30 })))), group(row('Stats for Nerds', sw)), group(bye)]); }

  // ── Page layout
  function layout() {
    const vw = innerWidth, vh = innerHeight, phone = vw < 700 && vh > vw, wide = !phone; S.phone = phone; if (S.portrait === null || phone) S.portrait = phone; const st = $('stage').classList; st.toggle('phone', phone); st.toggle('short', phone && vh < 740);
    const M = $('mac'), I = $('ipad'), p = S.portrait; I.classList.toggle('portrait', p); const css = (e, o) => { for (const k in o) e.style.setProperty(k, o[k]); };
    if (phone) { const mw = Math.min(vw - 16, (vh * .29) * 1.6), mh = (mw - 10) * .625 + 10; css(M, { width: mw + 'px', left: (vw - mw) / 2 + 'px', top: '8px' }); css(I, { width: vw - 12 + 'px', height: vh - mh - 24 + 'px', left: '6px', top: mh + 16 + 'px', '--bez': '7px', '--rad': '30px', '--kh': '38px' }); }
    else {
      let h, w; if (p) { h = Math.min(vh * .92, vw * .56); w = h * .72; } else { w = Math.min(vw * .54, vh * .8 * 1.42); h = w / 1.42; }
      const room = vw - w - vw * .05, mw = Math.min(vw * .53, (vh * .74) * 1.6, room + (p ? 10 : vw * .055)), mh = (mw - 18) * .625 + 18, total = Math.min(vw * .955, mw + w + 24), left = (vw - total) / 2, neck = Math.max(20, mw * .07);
      css(M, { width: mw + 'px', left: left + 'px', top: Math.max(vh * .05, (vh - mh - neck) * (p ? .42 : .24)) + 'px', '--neck': neck + 'px' });
      css(I, { width: w + 'px', height: h + 'px', left: left + total - w + 'px', top: p ? (vh - h) / 2 + 'px' : vh - h - Math.max(vh * .045, (vh - h) * .22) + 'px', '--bez': Math.max(9, w * .021) + 'px', '--rad': Math.max(22, w * .046) + 'px', '--kh': Math.max(24, h * .058) + 'px' });
      $('rotate').style.cssText = p ? 'right:auto;left:-50px;top:auto;bottom:6px' : '';
      const m = { left, width: mw, bottom: parseFloat(M.style.top) + mh + neck }, i = { left: left + total - w, top: parseFloat(I.style.top), height: h }, y0 = m.bottom - 12, x0 = m.left + m.width * .5, x1 = i.left + 4, y1 = i.top + i.height * .8, d = `M${x0} ${y0} C${x0 + 10} ${y0 + 80},${x1 - 120} ${y1 + 40},${x1} ${y1}`; $('cable').querySelectorAll('path').forEach(q => q.setAttribute('d', d));
    }
    mac.screenScale = Math.max(.4, Math.min(2, $('desktop').clientWidth * Math.min(2, devicePixelRatio || 1) / 1280)); mac.dirty = true; mac.place(); layoutPicture(); if (link) viewportLater(); }
  $('rotate').onclick = () => { closePanel(); S.portrait = !S.portrait; $('ipad').animate([{ transform: `rotate(${S.portrait ? -7 : 7}deg) scale(.94)`, opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); layout(); S.at = null; bar(); };
  $('macrow').onclick = connect; mac.onUse = () => { S.focus = 'mac'; };
  addEventListener('resize', () => { closePanel(); layout(); }); new ResizeObserver(() => { layoutPicture(); if (link) viewportLater(); }).observe(pane);
  document.addEventListener('gesturestart', e => e.preventDefault());

  let last = performance.now(), sec = last, tiled = -1e9;
  function loop(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now; mac.frame(now, dt); host.capture(now); host.thumbnails(now); if (!link && now - tiled > 1000) { tiled = now; tile(); } if (redraw) paint();
    if (now - sec > 1000) { const k = (now - sec) / 1000; sec = now; if (link) { const r = [...count.rtt].sort((a, b) => a - b)[count.rtt.length >> 1]; $('stats').textContent = `${Math.round(count.frames / k)} fps · ${r == null ? '–' : r < 10 ? r.toFixed(1) : Math.round(r)} ms · ${(count.bytes * 8 / 1e6 / k).toFixed(1)} Mbps · Wired\n${picW}×${picH} · ${S.params ? S.params.name : ''}`; const b = new Uint8Array(8); new DataView(b.buffer).setFloat64(0, performance.now()); send(KIND.ping, b); } count.frames = count.bytes = 0; const d = new Date(); $('time').textContent = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); $('date').textContent = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); }
    requestAnimationFrame(loop); }
  $('ipad').classList.add('off'); caps(); layout();
  document.fonts.load('600 13px "Inter var"').catch(() => { }).then(() => { for (const w of mac.wins) w.dirty = true; requestAnimationFrame(t => { sec = t - 1001; last = t; loop(t); }); });
  window.sill = { S, mac, host, count, zoom, get codec() { return S.params; } };
})();
