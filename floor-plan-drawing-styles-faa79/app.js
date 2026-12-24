'use strict';
const $ = (s) => document.querySelector(s);
const stage = $('#stage'), cam = $('#cam'), panel = $('#panel'), log = $('#log');
const W = 1260, H = 891;                      // the A3 sheet at 3 px per mm
const state = { style: 'iso-128', override: 'none' };

/* sheets: each is a script file, so the page also opens straight from a folder */
const cache = {}, waiting = {};
window.SHEET = (id, svg) => { cache[id] = svg; };
function load(id) {
  if (cache[id]) return Promise.resolve(cache[id]);
  return waiting[id] ??= new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = `sheets/${id}.js`; s.onload = () => ok(cache[id]);
    s.onerror = () => { delete waiting[id]; s.remove(); no(new Error('Could not load ' + s.src)); };
    document.head.append(s);
  });
}
const sheetId = () => state.style + (state.override === 'none' ? '' : '_' + state.override);

let blobURL, first = true;
async function show() {
  const id = sheetId(), label = state.style + (state.override === 'none' ? '' : ' + ' + state.override);
  let svg;
  try { svg = await load(id); } catch (e) { if (id === sheetId()) log.textContent = e.message; return; }
  if (id !== sheetId()) return;
  const el = document.createElement('div');
  el.className = first ? 'sheet' : 'sheet in';
  el.innerHTML = svg;
  const ground = el.querySelectorAll('svg > rect')[1];
  el.style.setProperty('--paper', ground && ground.getAttribute('width') === '390' ? ground.getAttribute('fill') : '#fff');
  const old = [...cam.children];
  cam.append(el);
  setTimeout(() => old.forEach((o) => o.remove()), first ? 0 : 300);
  const strokes = el.querySelectorAll('[stroke]:not([stroke="none"])').length;
  const line = document.createElement('div');
  line.textContent = `style → ${label}  (${strokes} stroke elements in the export)`;
  log.prepend(line); while (log.children.length > 4) log.lastChild.remove();
  URL.revokeObjectURL(blobURL);
  blobURL = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  $('#svg').href = blobURL; $('#svg').download = `ground-floor-${id}.svg`;
  $('#pdf').href = `sheets/${id}.pdf`; $('#pdf').download = `ground-floor-${id}.pdf`;
  stage.dataset.ready = id;
  if (first) { first = false; ['ink-sketch', 'graphite', 'napkin'].forEach((s) => load(s).catch(() => {})); }
}

/* dropdowns */
function dropdown(root, labelId, key, items) {
  const btn = document.createElement('button'), ul = document.createElement('ul');
  btn.type = 'button'; btn.id = key + '-btn';
  btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-labelledby', `${labelId} ${btn.id}`);
  ul.setAttribute('role', 'listbox'); ul.setAttribute('aria-labelledby', labelId); ul.tabIndex = -1;
  let at = 0;
  const lis = items.map(([value, text], i) => {
    const li = document.createElement('li');
    li.textContent = text; li.id = `${key}-${value}`; li.dataset.value = value; li.setAttribute('role', 'option');
    li.onpointermove = () => mark(i); li.onclick = () => pick(i);
    ul.append(li); return li;
  });
  const mark = (i) => { at = (i + lis.length) % lis.length; lis.forEach((l, k) => l.classList.toggle('on', k === at)); ul.setAttribute('aria-activedescendant', lis[at].id); };
  const sync = () => lis.forEach((l, i) => { const on = items[i][0] === state[key]; l.setAttribute('aria-selected', on); if (on) { btn.textContent = items[i][1]; at = i; } });
  const open = (on) => { ul.hidden = !on; btn.setAttribute('aria-expanded', on); if (on) { sync(); mark(at); ul.focus(); } };
  const pick = (i) => { const changed = state[key] !== items[i][0]; state[key] = items[i][0]; sync(); open(false); btn.focus({ preventScroll: true }); if (changed) show(); };
  btn.onclick = () => open(ul.hidden);
  btn.onkeydown = (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(true); } };
  ul.onkeydown = (e) => {
    const k = { ArrowDown: () => mark(at + 1), ArrowUp: () => mark(at - 1), Home: () => mark(0), End: () => mark(-1), Enter: () => pick(at), ' ': () => pick(at), Escape: () => { open(false); btn.focus(); }, Tab: () => open(false) }[e.key];
    if (k) { if (e.key !== 'Tab') e.preventDefault(); k(); }
  };
  ul.addEventListener('focusout', (e) => { if (e.relatedTarget !== btn) open(false); });
  root.append(btn, ul); open(false); sync();
}
dropdown($('#style'), 'l1', 'style', [['iso-128', 'ISO 128 Monochrome'], ['ink-sketch', 'Freehand Ink'], ['graphite', 'Soft Graphite on Trace'], ['napkin', 'Napkin Sketch']]);
dropdown($('#override'), 'l2', 'override', [['none', 'none'], ['blue-ink', 'Blue ink'], ['clay-walls', 'Clay walls'], ['no-furniture', 'No furniture']]);

/* pan and zoom */
let view = { x: 0, y: 0, k: 1 }, moved = false, raf = 0;
const apply = () => { cam.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.k})`; };
const clampK = (k) => Math.min(12, Math.max(0.15, k));
function fit() {
  const phone = innerWidth <= 720, r = panel.getBoundingClientRect();
  const w = phone ? innerWidth : r.left, h = phone ? r.top : innerHeight, pad = phone ? 8 : 24;
  // a phone opens on the plan itself, a laptop on the whole sheet
  const b = phone ? { x: 138, y: 96, w: 862, h: 600 } : { x: 0, y: 0, w: W, h: H };
  const k = Math.min((w - 2 * pad) / b.w, (h - 2 * pad) / b.h);
  return { k, x: (w - b.w * k) / 2 - b.x * k, y: (h - b.h * k) / 2 - b.y * k };
}
function zoomed(px, py, f, v = view) { const k = clampK(v.k * f), s = k / v.k; return { k, x: px - (px - v.x) * s, y: py - (py - v.y) * s }; }
function glide(to) {
  cancelAnimationFrame(raf);
  const from = { ...view }, t0 = performance.now();
  const step = (t) => { const u = Math.min(1, Math.max(0, (t - t0) / 260)), e = 1 - (1 - u) ** 3; for (const c of ['x', 'y', 'k']) view[c] = from[c] + (to[c] - from[c]) * e; apply(); if (u < 1) raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step);
}
const middle = () => { const r = panel.getBoundingClientRect(); return innerWidth <= 720 ? [innerWidth / 2, r.top / 2] : [r.left / 2, innerHeight / 2]; };
stage.addEventListener('wheel', (e) => {
  e.preventDefault(); cancelAnimationFrame(raf); moved = true;
  view = zoomed(e.clientX, e.clientY, Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : e.ctrlKey ? 0.01 : 0.0016))); apply();
}, { passive: false });
const pts = new Map();  
stage.addEventListener('pointerdown', (e) => { cancelAnimationFrame(raf); pts.set(e.pointerId, [e.clientX, e.clientY]); stage.setPointerCapture(e.pointerId); stage.classList.add('drag'); });
stage.addEventListener('pointermove', (e) => {
  const p = pts.get(e.pointerId); if (!p) return;
  const before = [...pts.values()].map((q) => [...q]);
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  const after = [...pts.values()], mid = (a) => a.length > 1 ? [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2] : a[0];
  const m0 = mid(before), m1 = mid(after); moved = true;
  view.x += m1[0] - m0[0]; view.y += m1[1] - m0[1];
  if (after.length > 1) { const d = (a) => Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) || 1; view = zoomed(m1[0], m1[1], d(after) / d(before)); }
  apply();
});
for (const n of ['pointerup', 'pointercancel']) stage.addEventListener(n, (e) => { pts.delete(e.pointerId); if (!pts.size) stage.classList.remove('drag'); });
stage.addEventListener('dragstart', (e) => e.preventDefault());
stage.addEventListener('dblclick', (e) => { moved = true; glide(zoomed(e.clientX, e.clientY, 2)); });
stage.addEventListener('keydown', (e) => {
  const d = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key];
  if (d) { e.preventDefault(); moved = true; view.x += d[0]; view.y += d[1]; apply(); }
  else if (e.key === '+' || e.key === '=') { moved = true; glide(zoomed(...middle(), 1.5)); }
  else if (e.key === '-') { moved = true; glide(zoomed(...middle(), 1 / 1.5)); }
  else if (e.key === '0') { moved = false; glide(fit()); }
});
$('#zoom').addEventListener('click', (e) => {
  const z = e.target.dataset.z; if (!z) return;
  if (z === 'fit') { moved = false; glide(fit()); } else { moved = true; glide(zoomed(...middle(), z === 'in' ? 1.6 : 1 / 1.6)); }
});
addEventListener('resize', () => { if (!moved) { view = fit(); apply(); } });

show().then(() => { if (!moved) { view = fit(); apply(); } });
view = fit(); apply();
