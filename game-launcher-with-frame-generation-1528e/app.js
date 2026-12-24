// SPDX-License-Identifier: GPL-3.0-or-later
// The launcher. Presets, sizes and wording follow Profiles.swift and Studio.swift in github.com/zidhuship/silvex.
(async function () {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const OUT = [360, 432, 540, 720, 936, 1080], RATES = [0, 20, 24, 30, 40, 60];
const PRESETS = [{ name: 'Native 40', out: 1080, scale: 40, sharp: 40, fg: 1, rate: 40 }, { name: 'Smooth 1080', out: 1080, scale: 45, sharp: 35, fg: 2, rate: 0 }, { name: 'Quality 1080', out: 1080, scale: 60, sharp: 30, fg: 2, rate: 0 }, { name: 'Low Memory', out: 720, scale: 60, sharp: 35, fg: 1, rate: 30 }, { name: 'Detail 1080', out: 1080, scale: 66, sharp: 30, fg: 2, rate: 0 }];
const most = o => o === 1080 ? 66 : o === 936 ? 76 : 100, tall = () => innerWidth < innerHeight;
let auto = { name: 'Low Power', out: 360, scale: 60, sharp: 35, fg: 2, rate: 0 }, slow = true, chosen = 0, cfg = { ...auto }, last = null, playing = false, E = null, base = 30;
const wide = o => Math.round(o * 16 / 9 / 2) * 2, px = (n, p) => Math.min(Math.floor(n / 16), Math.round(n * p / 1600)) * 16;
const dims = c => { const s = Math.min(c.scale, most(c.out)), d = { rw: px(wide(c.out), s), rh: px(c.out, s), ow: wide(c.out), oh: c.out }; return tall() ? { rw: d.rh, rh: d.rw, ow: d.oh, oh: d.ow } : d; };
const rate = () => cfg.rate || (slow ? 20 : 30), same = (a, b) => ['out', 'scale', 'sharp', 'fg', 'rate'].every(k => a[k] === b[k]);

/* ---- launcher ---- */
const pick = (el, items, on, act) => { el.textContent = ''; for (const [v, t] of items) { const b = document.createElement('button'); b.textContent = t; b.className = v === on ? 'on' : ''; b.setAttribute('aria-pressed', v === on); b.onclick = () => act(v); el.append(b); } };
const bars = (el, n) => { el.textContent = ''; for (let i = 0; i < 12; i++) { const b = document.createElement('i'); if (i % n === 0) b.className = 'r'; el.append(b); } };
const setPreset = i => { chosen = i; cfg = { ...(i ? PRESETS[i - 1] : auto) }; draw(); }, change = (k, v) => { cfg[k] = v; cfg.scale = Math.min(cfg.scale, most(cfg.out)); chosen = PRESETS.findIndex(p => same(p, cfg)) + 1 || -1; draw(); };
const FG = [[1, 'Off'], [2, '2x'], [3, '3x'], [4, '4x']];
function draw() {
  $$('.presets').forEach(el => pick(el, [[0, 'Automatic'], ...PRESETS.map((p, i) => [i + 1, p.name])], chosen, setPreset)); const d = dims(cfg), R = rate(), name = chosen < 0 ? 'Your own' : cfg.name, up = `Up to ${R * cfg.fg} FPS`;
  $('#c-why').textContent = chosen === 0 ? 'Graphics, chosen for this device' : 'Graphics'; $('#c-name').textContent = name; $('#c-size').textContent = `${d.rw} × ${d.rh} to ${cfg.out}p, ${cfg.fg > 1 ? cfg.fg + 'x frames' : 'no made frames'}`;
  $('#why').textContent = chosen === 0 ? `Silvex chose ${cfg.name} ${slow ? 'because this device has no fast graphics chip' : 'for this device'}. Change anything below to override it.` : 'You chose this. Pick Automatic to let Silvex decide again.';
  $('#f-up').textContent = $('#g-up').textContent = up; bars($('#f-bars'), cfg.fg); bars($('#g-bars'), cfg.fg); $('#g-note').textContent = cfg.fg > 1 ? `${R} rendered, the rest made in between` : 'Every frame is rendered by the game';
  $('#g-render').textContent = `${d.rw} × ${d.rh}`; $('#g-out').textContent = `${d.ow} × ${d.oh}`; const [a, b] = $('#nest').children, box = $('#nest'), k = Math.min((box.clientWidth || 236) / d.ow, (box.clientHeight || 133) / d.oh) * (.62 + .38 * cfg.out / 1080); for (const [e, w, h] of [[a, d.ow, d.oh], [b, d.rw, d.rh]]) { e.style.width = w * k + 'px'; e.style.height = h * k + 'px'; }
  pick($('#p-out'), OUT.map(o => [o, o + 'p']), cfg.out, v => change('out', v)); pick($('#p-rate'), RATES.map(r => [r, r || 'Auto']), cfg.rate, v => change('rate', v)); pick($('#p-fg'), FG, cfg.fg, v => change('fg', v)); pick($('#p-live'), FG, cfg.fg, v => change('fg', v));
  $('#fg-note').textContent = cfg.fg === 1 ? 'Only rendered frames' : `${cfg.fg - 1} generated for each rendered frame`; $('#r-scale').max = most(cfg.out); $('#r-scale').value = cfg.scale; $('#o-scale').textContent = cfg.scale + '%'; $('#r-sharp').value = cfg.sharp; $('#o-sharp').textContent = cfg.sharp + '%';
  $('#split .l').textContent = `Game only, ${d.rw} × ${d.rh}`; $('#split .r').textContent = `Silvex, ${d.ow} × ${d.oh}` + (cfg.fg > 1 ? `, ${cfg.fg}x` : '');
}
const go = p => { $('#app').dataset.page = p; $$('nav button').forEach(b => b.classList.toggle('on', b.dataset.go === p)); draw(); };
$$('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go)); $('#r-scale').oninput = e => change('scale', +e.target.value); $('#r-sharp').oninput = e => change('sharp', +e.target.value); $('#hudon').onchange = e => $('#hud').hidden = !e.target.checked;
const keep = () => { const s = $('#scene'), c = E.canvas; s.width = c.width; s.height = c.height; s.getContext('2d').drawImage(c, 0, 0); $('#backdrop').classList.add('on'); };

/* ---- the game ---- */
const keys = {}, G = { tick: 0, next: 0, cost: 0, real: 0, lastReal: 0, fence: null, made: false, shown: [], split: 0, start: 0, sum: [0, 0] };
function play() {
  playing = true; E.reset(); for (let i = 0; i < 40; i++) E.step(.05); Object.assign(G, { tick: 1, next: 0, cost: base * (cfg.out / auto.out) ** 2, hist: [], real: 1 / rate(), lastReal: 0, fence: null, shown: [], start: performance.now(), sum: [0, 0], hud: 0 }); const d = dims(cfg); E.size(d.rw, d.rh, d.ow, d.oh); E.render(cfg.sharp / 100); E.step(.03); E.render(cfg.sharp / 100);
  $('#app').hidden = true; $('#game').hidden = false; $('#game').classList.toggle('full', $('#full').checked); if ($('#full').checked) document.documentElement.requestFullscreen?.().catch(() => { }); $('#view').prepend(E.canvas); compare(false); draw(); loop();
}
function quit() {
  if (!playing) return; playing = false; E.show(1, 0); keep(); const s = (performance.now() - G.start) / 1000, r = G.sum[0] / s, m = (G.sum[0] + G.sum[1]) / s; last = { s, r, m }; if (document.fullscreenElement) document.exitFullscreen().catch(() => { });
  $('#l-fps').textContent = `${Math.round(m)} FPS on screen`; $('#l-more').textContent = `${Math.round(r)} rendered by the game, ${s < 60 ? 'under a minute' : Math.round(s / 60) + ' min'}`; $('#m-real').textContent = Math.round(r) + ' FPS'; $('#m-shown').textContent = Math.round(m) + ' FPS'; $('#u-real').style.width = Math.min(100, r / 60 * 100) + '%'; $('#u-shown').style.width = Math.min(100, m / 60 * 100) + '%';
  $('#game').hidden = true; $('#app').hidden = false; go('play');
}
const later = f => slow ? setTimeout(f, 2) : requestAnimationFrame(f);
function loop() {
  if (!playing) return; const gl = E.gl, now = performance.now();
  if (G.fence) { const s = gl.clientWaitSync(G.fence, 0, 0); if (s === gl.TIMEOUT_EXPIRED) return later(loop); gl.deleteSync(G.fence); G.fence = null; const c = now - G.began; G.hist.push(c); if (G.hist.length > 2 * Math.max(4, cfg.fg)) G.hist.shift(); if (G.hist.length > 5) G.cost = [...G.hist].sort((a, b) => a - b)[G.hist.length * .6 | 0]; G.shown.push([now, G.made]); G.sum[G.made ? 1 : 0]++; } // counted once the picture is really finished
  if (now < G.next - 1) return later(loop);
  const M = cfg.fg, d = dims(cfg), P = Math.max(1000 / (rate() * M), G.cost * 1.04); G.next = now - G.next > P ? now + P : G.next + P; G.began = now;
  if (E.rw !== d.rw || E.rh !== d.rh || E.ow !== d.ow || E.oh !== d.oh) { E.size(d.rw, d.rh, d.ow, d.oh); E.render(cfg.sharp / 100); G.tick = M; G.hist = []; }
  const t = Math.min(1, G.tick / M); G.made = E.show(t, G.split);
  if (t >= 1) { // the newest real picture is up: render the next one behind it
    if (G.lastReal) { const i = clamp((now - G.lastReal) / 1000, .008, .16); G.real += (i - G.real) * .2; } G.lastReal = now; G.tick = 1;
    E.input.t = (keys.w || keys.arrowup || G.touch ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0); E.input.s = clamp((keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0) + (G.touch ? G.steer : 0), -1, 1); if (!E.input.t && E.input.s) E.input.t = .8; E.step(G.real); E.render(cfg.sharp / 100); map();
  } else G.tick++;
  G.fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
  if (now - G.hud > 400) { G.hud = now; const L = G.shown = G.shown.filter(x => now - x[0] < 1500), s = Math.min(1.5, Math.max(.4, (now - G.start) / 1000)), m = L.filter(x => x[1]).length; $('#h-name').textContent = M > 1 ? 'Silvex FG' : 'Silvex FPS'; $('#h-fps').textContent = Math.round(L.length / s); $('#h-real').textContent = Math.round((L.length - m) / s); $('#h-made').textContent = Math.round(m / s); }
  later(loop);
}
function map() {
  const c = $('#map'), g = c.getContext('2d'), b = E.b, k = .40; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#3d7f86'; g.fillRect(0, 0, 288, 160); g.translate(144, 104); g.rotate(b.yaw + Math.PI); g.scale(k, k); g.translate(-b.x, -b.z);
  g.strokeStyle = '#ffffff30'; g.lineWidth = 34; g.beginPath(); for (let i = 0; i <= 40; i++) { const p = E.route(i / 40 * 6.2832); g.lineTo(p[0], p[1]); } g.stroke(); g.fillStyle = '#a9b48c'; for (const s of ISLES) { g.save(); g.translate(s[0], s[1]); g.rotate(-Math.atan2(s[0], s[1])); g.beginPath(); g.ellipse(0, 0, s[2] * .54, s[2] * .16, 0, 0, 7); g.fill(); g.restore(); }
  const a = b.yaw + Math.PI, dx = (E.pp[0] - b.x) * k, dy = (E.pp[1] - b.z) * k, x = 144 + dx * Math.cos(a) - dy * Math.sin(a), y = 104 + dx * Math.sin(a) + dy * Math.cos(a); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#ff4f9a'; g.beginPath(); g.arc(clamp(x, 10, 278), clamp(y, 10, 150), 7, 0, 7); g.fill(); g.fillStyle = '#111'; g.beginPath(); g.arc(144, 104, 11, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(144, 97); g.lineTo(149, 110); g.lineTo(144, 107); g.lineTo(139, 110); g.fill();
}
const compare = on => { G.split = on ? .5 : 0; $('#split').hidden = !on; $('#split').style.left = '50%'; $('#cmp').setAttribute('aria-pressed', on); };
const slide = x => { const r = $('#view').getBoundingClientRect(), f = clamp((x - r.left) / r.width, .04, .96); $('#split').style.left = f * 100 + '%'; const c = E.canvas, z = Math.max(r.width / c.width, r.height / c.height); G.split = .5 + (f - .5) * r.width / (c.width * z); }; // the canvas is cropped to cover the window
$('#cmp').onclick = () => compare(!G.split); $('#quit').onclick = quit; $('#split').onpointerdown = e => { e.target.setPointerCapture(e.pointerId); G.drag = 1; e.stopPropagation(); }; $('#split').onpointermove = e => G.drag && slide(e.clientX); $('#split').onpointerup = $('#split').onpointercancel = () => G.drag = 0;
$('#view').addEventListener('pointerdown', e => { if (!E || e.target !== E.canvas) return; e.target.setPointerCapture(e.pointerId); G.at = e.clientX; G.look = E.lookT; if (e.pointerType === 'touch') { G.touch = 1; G.steer = 0; } else G.mouse = 1; });
$('#view').addEventListener('pointermove', e => { if (G.touch) G.steer = clamp((e.clientX - G.at) / 70, -1, 1); else if (G.mouse) E.lookT = G.look - (e.clientX - G.at) * .005; }); for (const n of ['pointerup', 'pointercancel']) $('#view').addEventListener(n, () => { G.touch = G.mouse = 0; if (E) E.lookT = 0; });
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (!playing || e.metaKey || e.ctrlKey) return; if (k === 'escape') return quit(); if (k === 'c') return compare(!G.split); if ('1234'.includes(k)) return change('fg', +k); keys[k] = 1; if (k.startsWith('arrow') || k === ' ') e.preventDefault(); }); addEventListener('keyup', e => keys[e.key.toLowerCase()] = 0); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; });
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && playing) $('#game').classList.remove('full'); }); document.addEventListener('visibilitychange', () => { G.lastReal = 0; G.next = 0; }); addEventListener('resize', draw); $('#go').onclick = play;

/* ---- start ---- */
go('play'); await new Promise(r => setTimeout(r, 30));
try {
  const c = document.createElement('canvas'); c.id = 'gl'; E = new SilvexEngine(c); await E.load(); c.addEventListener('webglcontextlost', e => { e.preventDefault(); playing = false; location.reload(); });
  // Time one real and one made frame, then take the largest picture that leaves room to spare.
  const s = dims(auto); E.size(s.rw, s.rh, s.ow, s.oh); const one = () => { E.step(.04); E.render(.35); E.show(.5, 0); E.show(1, 0); E.finish(); }; one(); one(); let ms = 1e9; for (let i = 0; i < 3; i++) { const t = performance.now(); one(); ms = Math.min(ms, performance.now() - t); }
  slow = ms > 9 || /swiftshader|llvmpipe|software/i.test(E.gpu); const room = slow ? 40 : 20; for (const [name, out, scale] of [['Smooth 1080', 1080, 45], ['Smooth 936', 936, 45], ['Smooth 720', 720, 60], ['Smooth 540', 540, 45], ['Low Power', 432, 50]]) if (ms * (out / 360) ** 2 * .8 < room) { auto = { name, out, scale, sharp: 35, fg: 2, rate: 0 }; break; }
  base = ms * (auto.out / 360) ** 2 * .8 / 2; if (chosen === 0) cfg = { ...auto }; E.reset(); const w = tall() ? [272, 480, 540, 960] : [480, 272, 960, 540]; E.size(...w); for (let i = 0; i < 90; i++) E.step(.05); for (let i = 0; i < 14; i++) { E.step(.004); E.render(.4); } E.show(1, 0); keep(); draw(); $('#ready').textContent = 'Ready to play'; $('#go').disabled = false; document.body.dataset.ready = 1; window.silvex = { G, get engine() { return E; }, get cfg() { return cfg; }, ms };
} catch (e) { $('#ready').textContent = e.message; console.error(e); }
})();
