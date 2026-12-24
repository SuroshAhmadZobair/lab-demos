// SPDX-License-Identifier: GPL-3.0-or-later
// A frame's way to the screen, after Silvex by Sidharth S (github.com/zidhuship/silvex):
// small render -> temporal upscale -> Silvex "Smart" frame generation (sm_field, sm_median, sm_fragment) -> display.
(function () {
'use strict';
const PI = Math.PI, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;

/* ---------- small maths ---------- */
const M4 = {
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  persp(f, asp, n, fr) { const t = 1 / Math.tan(f / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, 2 * fr * n / (n - fr), 0]); },
  look(e, c) { let z = norm(sub(e, c)), x = norm(cross([0, 1, 0], z)), y = cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]); },
  // yaw about y (0 looks along +z), then pitch, then roll
  pose(p, yaw, pitch, roll, s = 1) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cr = Math.cos(roll), sr = Math.sin(roll);
    return new Float32Array([(cy * cr + sy * sp * sr) * s, cp * sr * s, (-sy * cr + cy * sp * sr) * s, 0, (-cy * sr + sy * sp * cr) * s, cp * cr * s, (sy * sr + cy * sp * cr) * s, 0, sy * cp * s, -sp * s, cy * cp * s, 0, p[0], p[1], p[2], 1]);
  }
};
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const SUN = norm([0.05, 0.40, 1]);

/* ---------- meshes: position 3, normal 3, colour 3, gloss 1 ---------- */
class Mesh {
  constructor() { this.v = []; }
  tri(a, b, c, col, g = 0.2, na, nb, nc) { const n = norm(cross(sub(b, a), sub(c, a))); for (const [p, q] of [[a, na || n], [b, nb || n], [c, nc || n]]) this.v.push(p[0], p[1], p[2], q[0], q[1], q[2], col[0], col[1], col[2], g); }
  quad(a, b, c, d, col, g) { this.tri(a, b, c, col, g); this.tri(a, c, d, col, g); }
  box(c, s, col, g, ry = 0, rx = 0) {
    const P = [], cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    for (let i = 0; i < 8; i++) { let x = (i & 1 ? 1 : -1) * s[0] / 2, y = (i & 2 ? 1 : -1) * s[1] / 2, z = (i & 4 ? 1 : -1) * s[2] / 2; [y, z] = [y * cx - z * sx, y * sx + z * cx]; P.push([c[0] + x * cy + z * sy, c[1] + y, c[2] - x * sy + z * cy]); }
    for (const [a, b, d, e] of [[0, 1, 5, 4], [2, 6, 7, 3], [0, 2, 3, 1], [4, 5, 7, 6], [0, 4, 6, 2], [1, 3, 7, 5]]) this.quad(P[a], P[b], P[d], P[e], col, g);
  }
  // superellipse rings along an axis: rings = [[cx,cy,cz, rx,ry], ...] stacked along z or y
  loft(rings, col, g, axis = 'z', pow = 2, seg = 14) {
    const pt = (r, k) => { const a = k / seg * 2 * PI, c = Math.cos(a), s = Math.sin(a), e = 2 / pow, x = Math.sign(c) * Math.abs(c) ** e * r[3], y = Math.sign(s) * Math.abs(s) ** e * r[4]; return axis === 'z' ? [r[0] + x, r[1] + y, r[2]] : [r[0] + x, r[1], r[2] - y]; };
    const grid = rings.map(r => Array.from({ length: seg + 1 }, (_, k) => pt(r, k)));
    const nor = (i, k) => { const a = grid[Math.max(0, i - 1)][k], b = grid[Math.min(rings.length - 1, i + 1)][k], c = grid[i][(k + seg - 1) % seg], d = grid[i][(k + 1) % seg]; return norm(cross(sub(d, c), sub(b, a))); };
    for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < seg; k++) { const n = [nor(i, k), nor(i, (k + 1) % seg), nor(i + 1, (k + 1) % seg), nor(i + 1, k)]; const [a, b, c, d] = [grid[i][k], grid[i][k + 1], grid[i + 1][k + 1], grid[i + 1][k]]; this.tri(a, b, c, col, g, n[0], n[1], n[2]); this.tri(a, c, d, col, g, n[0], n[2], n[3]); }
    for (const [i, f] of [[0, 1], [rings.length - 1, 0]]) { const r = rings[i], c = [r[0], r[1], r[2]]; for (let k = 0; k < seg; k++) f ? this.tri(c, grid[i][k + 1], grid[i][k], col, g) : this.tri(c, grid[i][k], grid[i][k + 1], col, g); }
  }
  ball(c, r, col, g, sq = 1) { const R = []; for (let i = 0; i <= 8; i++) { const a = -PI / 2 + PI * i / 8; R.push([c[0], c[1] + Math.sin(a) * r * sq, c[2], Math.max(.001, Math.cos(a) * r), Math.max(.001, Math.cos(a) * r)]); } this.loft(R, col, g, 'y'); }
  rod(a, b, r, col, g) { const d = norm(sub(b, a)), u = norm(cross(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), w = cross(d, u), n = 8; const P = (o, k) => { const t = k / n * 2 * PI; return [0, 1, 2].map(i => o[i] + (u[i] * Math.cos(t) + w[i] * Math.sin(t)) * r); }; for (let k = 0; k < n; k++) this.quad(P(a, k), P(a, k + 1), P(b, k + 1), P(b, k), col, g); }
}

function person(m, x, y, z, shirt, cap, lean) {
  const dark = [.05, .05, .07], skin = [.36, .22, .15];
  m.loft([[x - .11, y, z, .09, .10], [x - .11, y + .5, z + .02, .10, .11], [x - .1, y + .92, z, .12, .13]], dark, .1, 'y'); m.loft([[x + .11, y, z, .09, .10], [x + .11, y + .5, z + .02, .10, .11], [x + .1, y + .92, z, .12, .13]], dark, .1, 'y');
  m.loft([[x, y + .85, z, .19, .13], [x, y + 1.08, z + lean * .3, .19, .13], [x, y + 1.35, z + lean * .7, .25, .15], [x, y + 1.5, z + lean, .22, .13], [x, y + 1.58, z + lean, .08, .08]], shirt, .1, 'y');
  m.ball([x, y + 1.72, z + lean + .02], .125, skin, .2, 1.18); m.loft([[x, y + 1.72, z + lean, .135, .145], [x, y + 1.80, z + lean, .138, .148], [x, y + 1.88, z + lean, .10, .11], [x, y + 1.90, z + lean, .01, .01]], cap, .1, 'y'); m.box([x, y + 1.745, z + lean + .19], [.19, .02, .16], cap, .1);
  for (const s of [-1, 1]) { m.rod([x + s * .25, y + 1.45, z + lean], [x + s * .30, y + 1.17, z + lean + .10], .06, shirt, .1); m.rod([x + s * .30, y + 1.17, z + lean + .10], [x + s * .16, y + 1.12, z + lean + .42], .048, skin, .1); }
}
function boatMesh() {
  const m = new Mesh(), hull = [.62, .63, .62], deck = [.50, .48, .43], inn = [.27, .27, .26], blk = [.025, .027, .03], teal = [.05, .30, .34];
  const N = 22, L = 7.6, st = [];
  for (let i = 0; i <= N; i++) { const s = i / N, z = -L / 2 + s * L, w = 1.22 * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, (s - .42) / .58), 2.5)), .75) + .02, h = .80 + .42 * s * s; st.push({ z: z + (s > .9 ? 0 : 0), w, h, k: -.42 + .62 * Math.pow(Math.max(0, (s - .62) / .38), 2), c: -.02 + .55 * Math.pow(Math.max(0, (s - .5) / .5), 2) }); }
  for (let i = 0; i < N; i++) for (const q of [-1, 1]) {
    const a = st[i], b = st[i + 1], f = (p0, p1, p2, p3, c, g) => q > 0 ? m.quad(p0, p1, p2, p3, c, g) : m.quad(p3, p2, p1, p0, c, g);
    const A = [[0, a.k, a.z], [q * a.w * .84, a.c, a.z], [q * a.w * .97, a.c + .30, a.z], [q * a.w, a.h, a.z]], B = [[0, b.k, b.z], [q * b.w * .84, b.c, b.z], [q * b.w * .97, b.c + .30, b.z], [q * b.w, b.h, b.z]];
    f(A[0], B[0], B[1], A[1], [.10, .12, .13], .5); f(A[1], B[1], B[2], A[2], teal, .8); f(A[2], B[2], B[3], A[3], hull, .8);
    const iw = r => Math.max(0, r.w - .21), fa = Math.min(a.h - .02, i > 15 ? a.h - .10 : .20), fb = Math.min(b.h - .02, i > 14 ? b.h - .10 : .20);
    f(A[3], B[3], [q * iw(b), b.h + .025, b.z], [q * iw(a), a.h + .025, a.z], deck, .7);
    f([q * iw(a), a.h + .025, a.z], [q * iw(b), b.h + .025, b.z], [q * iw(b) * .97, fb, b.z], [q * iw(a) * .97, fa, a.z], inn, .2);
    f([q * iw(a) * .97, fa, a.z], [q * iw(b) * .97, fb, b.z], [0, fb, b.z], [0, fa, a.z], i % 2 ? [.33, .31, .28] : [.36, .34, .30], .25);
    m.rod([q * a.w * 1.0, a.h - .05, a.z], [q * b.w * 1.0, b.h - .05, b.z], .035, [.06, .06, .07], .4);
  }
  const s0 = st[0]; m.quad([-s0.w, s0.h, s0.z], [-s0.w * .84, s0.c, s0.z], [s0.w * .84, s0.c, s0.z], [s0.w, s0.h, s0.z], hull, .7); m.tri([-s0.w * .84, s0.c, s0.z], [0, s0.k, s0.z], [s0.w * .84, s0.c, s0.z], [.1, .12, .13], .4);
  m.box([0, .72, -3.42], [1.9, .22, .5], deck, .6); m.box([0, .50, -2.75], [1.55, .55, .62], [.55, .53, .48], .4); m.box([0, .82, -2.75], [1.5, .12, .60], [.30, .24, .18], .3); m.box([0, 1.02, -3.02], [1.5, .38, .10], [.30, .24, .18], .3, 0, -.15);
  // outboards
  for (const q of [-1, 1]) { const x = q * .44, z = -4.12; m.loft([[x, .62, z, .20, .28], [x, .74, z, .25, .36], [x, 1.02, z - .02, .26, .37], [x, 1.24, z, .24, .32], [x, 1.34, z + .02, .17, .24], [x, 1.36, z + .02, .02, .02]], blk, 1, 'y', 3.2, 18); m.loft([[x, -.7, z, .05, .16], [x, .2, z, .08, .17], [x, .66, z, .12, .22]], [.05, .05, .055], .7, 'y', 2.4); m.box([x, .66, z + .32], [.24, .34, .3], blk, .5); m.box([x + q * .253, 1.03, z], [.012, .08, .40], [.75, .75, .72], .5); }
  // console, windscreen, seats
  m.loft([[0, .20, .55, .50, .42], [0, .95, .55, .48, .40], [0, 1.22, .68, .44, .26]], [.60, .59, .55], .6, 'y', 4, 20); m.quad([-.46, 1.18, .82], [.46, 1.18, .82], [.38, 1.68, .56], [-.38, 1.68, .56], [.05, .09, .11], 1.4); m.quad([-.38, 1.68, .56], [.38, 1.68, .56], [.46, 1.18, .82], [-.46, 1.18, .82], [.05, .09, .11], 1.4); m.rod([-.38, 1.68, .56], [.38, 1.68, .56], .02, [.7, .7, .7], 1);
  m.rod([-.46, 1.18, .82], [-.38, 1.68, .56], .018, [.7, .7, .7], 1); m.rod([.46, 1.18, .82], [.38, 1.68, .56], .018, [.7, .7, .7], 1);
  m.box([0, .52, -.98], [.98, .62, .46], [.56, .54, .50], .4); m.box([0, .87, -.98], [1, .12, .5], [.32, .25, .19], .3); m.rod([-.44, .9, -1.2], [-.44, 1.3, -1.26], .022, [.7, .7, .7], 1); m.rod([.44, .9, -1.2], [.44, 1.3, -1.26], .022, [.7, .7, .7], 1); m.box([0, 1.24, -1.25], [.95, .24, .08], [.32, .25, .19], .3);
  for (const q of [-1, 1]) for (const i of [3, 11, 17]) { const r = st[i]; m.rod([q * (r.w - .1), r.h + .08, r.z - .13], [q * (r.w - .1), r.h + .08, r.z + .13], .022, [.7, .7, .7], 1.2); m.box([q * (r.w - .1), r.h + .05, r.z], [.05, .06, .1], [.7, .7, .7], 1); }
  for (const q of [-1, 1]) for (let i = 14; i < 21; i++) { const a = st[i], b = st[i + 1]; const y = .30; if (i < 20) m.rod([q * (a.w - .06), a.h + y, a.z], [q * (b.w - .06), b.h + y, b.z], .018, [.75, .75, .75], 1.2); if (i % 2 == 0) m.rod([q * (a.w - .06), a.h, a.z], [q * (a.w - .06), a.h + y, a.z], .016, [.75, .75, .75], 1.2); }
  person(m, -.20, .20, -.30, [.55, .53, .50], [.09, .10, .14], .10); person(m, .34, .20, -.22, [.42, .13, .10], [.55, .50, .40], .02);
  return m;
}
function planeMesh() {
  const m = new Mesh(), w = [.50, .50, .48], r = [.62, .07, .05], d = [.05, .05, .06];
  m.loft([[0, .25, -5, .05, .1], [0, .2, -3.5, .28, .36], [0, .1, -1, .62, .75], [0, .1, 1, .68, .85], [0, 0, 2.4, .58, .66], [0, 0, 3.2, .42, .46], [0, 0, 3.4, .1, .1]], w, .6);
  m.loft([[0, .75, -.6, .3, .15], [0, .8, .4, .55, .35], [0, .6, 1.6, .5, .2]], d, 1); m.box([0, 1.12, .6], [13.4, .16, 1.7], w, .6); m.box([5.9, 1.125, .6], [1.6, .17, 1.72], r, .6); m.box([-5.9, 1.125, .6], [1.6, .17, 1.72], r, .6);
  m.box([0, .35, -4.6], [4.4, .1, .95], w, .6); m.box([0, 1.15, -4.7], [.1, 1.7, 1], r, .6, 0, .2);
  for (const q of [-1, 1]) { m.loft([[q * 1.45, -1.75, -3, .06, .06], [q * 1.45, -1.8, -1.5, .30, .28], [q * 1.45, -1.8, 1.6, .34, .32], [q * 1.45, -1.65, 3.2, .06, .08]], w, .6); m.rod([q * .4, -.5, 1.2], [q * 1.45, -1.6, 1.4], .06, d); m.rod([q * .4, -.5, -.8], [q * 1.45, -1.6, -1], .06, d); m.rod([q * .6, -.3, .6], [q * 3.8, 1.05, .6], .05, w); }
  m.box([0, 0, 3.5], [2.5, .13, .05], d, .3, 0, 0); return m;
}
function buoyMesh(col) { const m = new Mesh(); m.loft([[0, -.4, 0, .75, .75], [0, .15, 0, .85, .85], [0, .4, 0, .72, .72], [0, .45, 0, .3, .3]], col, .6, 'y'); for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .4; m.rod([Math.cos(a) * .5, .4, Math.sin(a) * .5], [Math.cos(a) * .16, 2.2, Math.sin(a) * .16], .045, col, .5); } m.box([0, 1.7, 0], [.55, .7, .55], col, .5, .4); m.ball([0, 2.45, 0], .17, [.9, .85, .6], 1); return m; }
function bridgeMesh() {
  const m = new Mesh(), c = [.44, .43, .41], z = x => 720 + 60 * Math.sin(x * .0026), top = x => 13 + 17 * Math.exp(-(x + 40) * (x + 40) / 40000);
  for (let x = -760; x < 760; x += 20) { const a = [x, top(x), z(x)], b = [x + 20, top(x + 20), z(x + 20)]; const P = (p, y, d) => [p[0], p[1] + y, p[2] + d]; m.quad(P(a, 1.3, -6), P(b, 1.3, -6), P(b, -2, -6), P(a, -2, -6), c, .1); m.quad(P(a, -2, -6), P(b, -2, -6), P(b, -2, 6), P(a, -2, 6), [.22, .22, .22], .1); if (x % 40 == 0) { const h = a[1] - 2; m.box([x, h / 2 - 1, a[2]], [3.6, h + 2, 9], c, .1); m.box([x, h - 1, a[2]], [5, 2, 13], c, .1); m.box([x, 1, a[2]], [7, 3, 13], [.34, .33, .31], .1); } if (x % 80 == 0) { m.rod(P(a, 0, 0), P(a, 11, 0), .22, [.2, .2, .2]); m.box([x, a[1] + 11, a[2]], [.4, .3, 6], [.2, .2, .2], .1); } }
  for (let i = 0; i < 16; i++) { const x = -640 + rnd() * 1280; m.box([x, top(x) + 2.4, z(x) - 3], [3 + rnd() * 6, 2.4, 2.4], [rnd() * .5, rnd() * .5, rnd() * .5], .7); }
  return m;
}
// Tree lines: upright strips with a drawn canopy, uv in the normal slot
const ISLES = [[-330, 560, 230, 15, 0], [-70, 690, 180, 13, .3], [270, 610, 260, 16, .6], [560, 420, 300, 19, .1], [-590, 330, 320, 20, .45], [-690, -60, 380, 21, .7], [680, -40, 400, 20, .25], [-470, -480, 420, 22, .5], [430, -520, 480, 22, .8], [0, -690, 460, 21, .15], [-150, 330, 54, 9, .35], [190, 250, 46, 9, .62], [-210, 40, 60, 10, .85], [240, -90, 66, 10, .05], [-60, -300, 60, 10, .4], [-900, 700, 500, 17, .2], [900, 760, 520, 17, .55]];
function islesMesh() {
  const v = [], sand = new Mesh();
  for (const [x, z, w, h, o] of ISLES) {
    const a = Math.atan2(x, z), rx = Math.cos(a), rz = -Math.sin(a), n = 12, small = w < 80;
    for (const [dz, hh, oo] of [[10, 1.12, .37], [0, .86, 0]]) for (let i = 0; i < n; i++) {
      const P = (k, y) => { const s = k / n - .5, bend = -(1 - 4 * s * s) * w * .10 + dz; return [x + rx * s * w + Math.sin(a) * bend, y, z + rz * s * w + Math.cos(a) * bend]; }, taper = k => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(k / n * 2 - 1), 3)), .6) * h * hh + .02, u = k => o + oo + k / n * w / (h * 26), b = 0.0;
      const p0 = P(i, b), p1 = P(i + 1, b), p2 = P(i + 1, taper(i + 1) * 1.3), p3 = P(i, taper(i) * 1.3);
      for (const [p, uu, vv] of [[p0, u(i), 0], [p1, u(i + 1), 0], [p2, u(i + 1), 1], [p0, u(i), 0], [p2, u(i + 1), 1], [p3, u(i), 1]]) v.push(...p, uu, vv, 0, dz ? .55 : 1, small ? 1 : 0, 0, 0);
    }
    sand.loft([[x, -.2, z, w * .54, w * .16], [x, .35, z, w * .50, w * .13], [x, .6, z, w * .40, w * .08], [x, .62, z, .1, .1]], [.50, .44, .33], .05, 'y', 2, 28);
  }
  return [v, sand];
}
function treeCanvas() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 128; const g = c.getContext('2d');
  const blob = (x, y, r, l) => { for (const d of [0, 2048, -2048]) { g.fillStyle = `rgb(${18 + l * 46 | 0},${30 + l * 62 | 0},${16 + l * 26 | 0})`; g.beginPath(); g.arc(x + d, y, r, 0, 7); g.fill(); } };
  for (let i = 0; i < 2048; i += 26) { const h = 34 + 34 * rnd() + 16 * Math.sin(i * .006); for (let k = 0; k < 130; k++) { const t = rnd(), a = rnd() * 6.3, R = 24 * Math.sqrt(rnd()); const y = 128 - h * (.25 + .75 * t); blob(i + Math.cos(a) * R * (1.25 - t * .6), y + Math.sin(a) * R * .5, 1.4 + rnd() * 3.2, clamp(t * .75 + rnd() * .3 - .18, 0, 1)); } }
  g.fillStyle = 'rgb(14,20,12)'; for (let i = 0; i < 2048; i += 3) g.fillRect(i, 128 - 10 - rnd() * 12, 4, 30);
  for (let i = 0; i < 34; i++) { const x = rnd() * 2048, top = 128 - 74 - rnd() * 44, lean = (rnd() - .5) * 22; g.strokeStyle = 'rgb(44,40,30)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 128); g.quadraticCurveTo(x, (top + 128) / 2, x + lean, top); g.stroke(); for (let k = 0; k < 11; k++) { const a = -PI * (k / 10) * 1.16 + .25, l = 13 + rnd() * 8; g.strokeStyle = `rgb(${24 + rnd() * 34 | 0},${44 + rnd() * 48 | 0},24)`; g.lineWidth = 3; g.beginPath(); g.moveTo(x + lean, top); g.quadraticCurveTo(x + lean + Math.cos(a) * l * .7, top + Math.sin(a) * l * .8 - 3, x + lean + Math.cos(a) * l, top + Math.sin(a) * l * .45 + 7); g.stroke(); } }
  return c;
}
function waveTile() { // slopes of 46 whole waves, so the tile repeats
  const n = 256, H = new Float32Array(n * n), sx = new Float32Array(n * n), sz = new Float32Array(n * n), T = new Float32Array(n), W = [];
  for (let i = 0; i < n; i++) T[i] = Math.sin(i / n * 2 * PI);
  for (let i = 0; i < 46; i++) { const k = 2 + Math.pow(rnd(), 1.7) * 26, a = (rnd() - .5) * 2.6 + 1.2; W.push([Math.round(Math.cos(a) * k), Math.round(Math.sin(a) * k), rnd() * n | 0, 1 / Math.pow(k, 1.12)]); }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let h = 0, dx = 0, dz = 0; for (const [a, b, p, am] of W) { const i = (a * x + b * y + p) & (n - 1), s = T[i], c = T[(i + n / 4) & (n - 1)], q = 1 + s * .5; h += s * am; dx += a * c * am * q; dz += b * c * am * q; } const j = y * n + x; H[j] = h; sx[j] = dx; sz[j] = dz; }
  let r = 0; for (let i = 0; i < n * n; i++) r += sx[i] * sx[i] + sz[i] * sz[i]; r = Math.sqrt(r / n / n / 2); const o = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) { o[i * 4] = clamp(128 + sx[i] / r * 36, 0, 255); o[i * 4 + 1] = clamp(128 + sz[i] / r * 36, 0, 255); o[i * 4 + 2] = clamp(128 + H[i] * 90, 0, 255); }
  // foam in the fourth channel: ragged cells
  const pts = Array.from({ length: 150 }, () => [rnd() * n, rnd() * n]);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let a = 1e9, b = 1e9; for (const p of pts) { let dx = Math.abs(p[0] - x), dy = Math.abs(p[1] - y); dx = Math.min(dx, n - dx); dy = Math.min(dy, n - dy); const d = dx * dx + dy * dy; if (d < a) { b = a; a = d; } else if (d < b) b = d; } const e = Math.sqrt(b) - Math.sqrt(a); o[(y * n + x) * 4 + 3] = clamp(255 - e * 26 + (o[(((y * 5) & 255) * n + ((x * 5) & 255)) * 4 + 2] - 128) * .7, 0, 255); }
  return o;
}

/* ---------- shaders ---------- */
const HEAD = '#version 300 es\nprecision highp float;precision highp sampler2D;\n';
const FULL = HEAD + 'out vec2 uv;void main(){vec2 p=vec2(gl_VertexID<<1&2,gl_VertexID&2);uv=p;gl_Position=vec4(p*2.-1.,.99999,1);}';
const SKYF = `uniform sampler2D sky;const vec3 SUN=vec3(${SUN.map(x => x.toFixed(5))});const float PI=3.14159265;
vec3 skyAt(vec3 d,float l){float el=asin(clamp(d.y,.0005,1.));vec3 c=textureLod(sky,vec2(atan(d.x,d.z)/(2.*PI)+.5,1.-sqrt(el/(PI*.5))),l).rgb;c=c*c*3.;float s=max(dot(d,SUN),0.);c=mix(c,c*c*1.35,.45);return c*1.25+vec3(1.,.88,.68)*(.22*pow(s,10.)+.75*pow(s,70.));}
vec3 film(vec3 c){c*=.60;c=max(mix(vec3(dot(c,vec3(.25,.6,.15))),c,1.14),0.);c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
vec3 haze(vec3 c,vec3 d,float r){float f=1.-exp(-r*.00052);return mix(c,skyAt(normalize(vec3(d.x,.05,d.z)),5.),f*.82);}`;
const OUT = 'layout(location=0) out vec4 o;layout(location=1) out vec4 mv;';
const MESHV = HEAD + `layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 c;uniform mat4 VP,PV,M,PM;uniform vec2 jit;out vec3 N,W;out vec4 C,now,was;
void main(){vec4 w=M*vec4(p,1);W=w.xyz;N=mat3(M)*n;C=c;now=VP*w;was=PV*(PM*vec4(p,1));gl_Position=now;gl_Position.xy+=jit*now.w;}`;
const MOT = 'mv=vec4((was.xy/was.w-now.xy/now.w)*.5,gl_FragCoord.z,1);';
const MESHF = HEAD + SKYF + OUT + `in vec3 N,W;in vec4 C,now,was;uniform vec3 eye;
void main(){vec3 d=W-eye;float r=length(d);d/=r;vec3 n=normalize(N);if(dot(n,d)>0.)n=-n;float s=max(dot(n,SUN),0.),u=n.y*.5+.5;
vec3 a=C.rgb;vec3 l=mix(vec3(.05,.10,.09),vec3(.30,.38,.50),u)*.62+vec3(1.,.88,.70)*2.9*s;vec3 q=reflect(d,n);float f=.04+.96*pow(1.-max(dot(n,-d),0.),5.);
vec3 c=a*l+C.a*(skyAt(vec3(q.x,abs(q.y),q.z),4.)*f*.55+vec3(1.,.9,.72)*pow(max(dot(q,SUN),0.),60.)*1.6*step(.01,s+.2));
o=vec4(film(haze(c,d,r)),1);${MOT}}`;
const TREEF = HEAD + SKYF + OUT + `in vec3 N,W;in vec4 C,now,was;uniform vec3 eye;uniform sampler2D tree;
void main(){vec4 t=texture(tree,vec2(N.x,1.-N.y));float a=smoothstep(.25,.6,t.a);if(a<.03)discard;vec3 d=W-eye;float r=length(d);d/=r;vec3 c=pow(t.rgb/max(t.a,.2),vec3(2.2))*C.r*1.9+vec3(.10,.12,.03)*pow(max(dot(d,SUN),0.),4.)*t.g*.8;
o=vec4(film(haze(c,d,r)),a);${MOT}}`;
const SKYFS = HEAD + SKYF + OUT + `in vec2 uv;uniform mat4 IV,PV;uniform vec3 eye;uniform vec2 jit;
void main(){vec2 q=uv*2.-1.-jit;vec4 f=IV*vec4(q,1,1);vec3 d=normalize(f.xyz/f.w-eye);vec3 c=skyAt(d,0.);float s=dot(d,SUN);c+=vec3(1.,.95,.85)*(smoothstep(.9994,.9999,s)*14.+3.*pow(max(s,0.),600.));
o=vec4(film(c),1);vec4 w=PV*vec4(eye+d*4000.,1);mv=vec4(((w.xy/w.w)-q)*.5,1,1);}`;
const WATERV = HEAD + `layout(location=0) in vec2 g;uniform mat4 VP,PV;uniform vec3 eye;uniform vec2 jit;out vec3 W;out vec4 now,was;void main(){W=vec3(eye.x+g.x,0.,eye.z+g.y);now=VP*vec4(W,1);was=PV*vec4(W,1);gl_Position=now;gl_Position.xy+=jit*now.w;}`;
const WATF = `uniform sampler2D wav;uniform float T;uniform vec4 boat;uniform vec4 wk;
vec2 slope(vec2 p,float r,out float h){vec4 a=texture(wav,p/46.+vec2(.010,.013)*T),b=texture(wav,p.yx/15.3+vec2(-.021,.017)*T),c=texture(wav,(p*mat2(.8,.6,-.6,.8))/4.7+vec2(.05,-.043)*T);h=a.b*.6+b.b*.4;
vec2 s=(a.rg-.502)*.40+(b.gr-.502)*.42+(c.rg-.502)*.34*exp(-r*.022);return s*wk.x;}`;
const WATERF = HEAD + SKYF + OUT + WATF + `in vec3 W;in vec4 now,was;uniform vec3 eye;
float shade(vec2 p){vec2 q=p-boat.xy;float c=boat.z,s=boat.w;q=vec2(q.x*s-q.y*c,q.x*c+q.y*s);return 1.-smoothstep(.55,1.35,length(vec2(q.x/1.25,(abs(q.y)>2.9?abs(q.y)-2.9:0.)/1.3)));}
void main(){vec3 d=W-eye;float r=length(d);d/=r;float h;vec2 s=slope(W.xz,r,h);float gz=-d.y;
vec3 n=normalize(vec3(-s.x,1.,-s.y));vec3 q=reflect(d,n);q.y=abs(q.y)+.015;q=normalize(q);
float f=.02+.98*pow(1.-max(dot(n,-d),0.),5.);f=min(f,.62)*mix(1.,.80,smoothstep(20.,500.,r));
float toSun=max(dot(normalize(d.xz),normalize(SUN.xz)),0.);float pat=texture(wav,W.xz/430.).b;
vec3 body=mix(vec3(.016,.150,.108),vec3(.012,.092,.112),smoothstep(30.,520.,r));body=mix(body,vec3(.045,.25,.165),smoothstep(.42,.72,pat)*.6);
body*=.72+.75*clamp(h*1.5-.3,0.,1.)+.5*toSun*clamp(.5-dot(s,normalize(SUN.xz))*2.2,0.,1.);
float sh=1.-.62*max(shade(W.xz-SUN.xz*-1.3),shade(W.xz+vec2(0.,.2)));
vec3 c=body*sh*(1.-f)*1.12+skyAt(q,2.4+min(r*.004,1.5))*f*mix(.45,1.,sh);
vec3 H=normalize(SUN-d);vec2 e=-H.xz/H.y-s*1.05;float v=.0034+min(r*.000022,.010);c+=vec3(1.,.90,.70)*exp(-dot(e,e)/v)*min(.035/v,7.)*sh*(.45+.55*smoothstep(0.,.12,gz+.05));
o=vec4(film(haze(c,d,r)),1);${MOT}}`;
const WAKEV = HEAD + `layout(location=0) in vec4 a;layout(location=1) in vec2 b;uniform mat4 VP,PV;uniform vec2 jit;out vec3 W;out vec4 now,was;out vec3 K;void main(){W=vec3(a.x,.03,a.y);K=vec3(a.z,a.w,b.x);now=VP*vec4(W,1);was=PV*vec4(W,1);gl_Position=now;gl_Position.xy+=jit*now.w;}`;
const WAKEF = HEAD + SKYF + OUT + WATF + `in vec3 W;in vec4 now,was;in vec3 K;uniform vec3 eye;
void main(){vec3 d=W-eye;float r=length(d);d/=r;float u=abs(K.x),age=K.y;float n1=texture(wav,W.xz/7.5).a,n2=texture(wav,W.zx/2.6+.3).a,big=texture(wav,W.xz/29.).b;
float edge=exp(-pow((u-.80+(big-.5)*.25)/.13,2.)),mid=exp(-pow(u/.42,2.))*exp(-age*.75);
float k=(edge*exp(-age*.26)*1.05+mid*1.25+.20*exp(-age*.35)*(1.-smoothstep(.7,.9,u)))*K.z;float t=n1*.62+n2*.38;
float a=smoothstep(1.-k,1.-k+.26,t*.92+.04)*smoothstep(1.,.93,u);a=clamp(a,0.,1.)*.93;if(a<.01)discard;
vec3 c=mix(vec3(.40,.52,.47),vec3(1.02,.98,.90),smoothstep(.15,.95,a*n2+.18))*(.72+.45*n1);o=vec4(film(haze(c,d,r)),a);${MOT}}`;
const SPRAYV = HEAD + `layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform mat4 VP,PV;uniform vec2 jit;uniform vec3 R,U;out vec2 q;out float k;out vec4 now,was;void main(){vec3 c=R*b.x+U*b.y;q=b.xy/max(a.w,.001);k=b.z;vec3 w=a.xyz+c;now=VP*vec4(w,1);was=PV*vec4(w,1);gl_Position=now;gl_Position.xy+=jit*now.w;}`;
const SPRAYF = HEAD + OUT + `in vec2 q;in float k;in vec4 now,was;void main(){float a=smoothstep(1.,.1,dot(q,q))*k;if(a<.01)discard;o=vec4(.93,.95,.93,a);${MOT}}`;

// Temporal upscale: the jittered small picture gathered into the full-size one along its motion.
const UPF = HEAD + `in vec2 uv;out vec4 o;uniform sampler2D cur,his,mot;uniform vec2 jit;uniform float reset;
void main(){vec2 s=vec2(textureSize(cur,0)),px=1./s;vec2 g=(uv+jit*.5)*s;vec2 c0=floor(g)+.5;vec3 lo=vec3(9),hi=vec3(-9),sum=vec3(0);float ws=0.,near=0.;
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 p=c0+vec2(x,y);vec3 c=texelFetch(cur,clamp(ivec2(p),ivec2(0),ivec2(s)-1),0).rgb;vec2 dd=p-g;float w=exp(-dot(dd,dd)*2.6);sum+=c*w;ws+=w;near=max(near,w);lo=min(lo,c);hi=max(hi,c);}
vec3 c=sum/ws;vec3 k=texture(mot,uv).xyz;for(int i=0;i<4;i++){vec3 j=texture(mot,uv+vec2(i<2?1.:-1.,(i&1)==0?1.:-1.)*px).xyz;if(j.z<k.z)k=j;}vec2 v=k.xy;vec2 h=uv+v;vec3 p=texture(his,h).rgb;vec3 m=(hi-lo)*.06;p=clamp(p,lo-m,hi+m);
float a=mix(.07,.24,near)+min(length(v*s)*.012,.10);if(reset>.5||any(lessThan(h,vec2(0)))||any(greaterThan(h,vec2(1))))a=1.;o=vec4(mix(p,c,a),1);}`;
const SHARPF = HEAD + `in vec2 uv;out vec4 o;uniform sampler2D src;uniform float amt;
void main(){vec2 px=1./vec2(textureSize(src,0));vec3 c=texture(src,uv).rgb;if(amt<=0.){o=vec4(c,1);return;}vec3 a=texture(src,uv+vec2(px.x,0)).rgb,b=texture(src,uv-vec2(px.x,0)).rgb,d=texture(src,uv+vec2(0,px.y)).rgb,e=texture(src,uv-vec2(0,px.y)).rgb;
vec3 lo=min(c,min(min(a,b),min(d,e))),hi=max(c,max(max(a,b),max(d,e)));vec3 w=sqrt(clamp(min(lo,1.-hi)/max(hi,.001),0.,1.))*-mix(.0,.19,amt);o=vec4(clamp(((a+b+d+e)*w+c)/(1.+4.*w),0.,1.),1);}`;

// ---- Silvex's own shaders, smooth.patch, Metal to GLSL line for line ----
const SM = HEAD + `in vec2 uv;out vec4 o;uniform float t;
vec3 tone(vec3 c){return sqrt(max(c,0.));}
float diff(vec3 x,vec3 y){vec3 d=abs(tone(x)-tone(y));return(d.r+d.g+d.b)*.3333;}
bool outside(vec2 p){return any(lessThan(p,vec2(0)))||any(greaterThan(p,vec2(1)));}
float cross5(sampler2D a,sampler2D b,vec2 pa,vec2 pb,vec2 px,float s){vec2 k=px*s;float e=min(diff(textureLod(a,pa,0.).rgb,textureLod(b,pb,0.).rgb),.25);
for(int i=0;i<4;i++){vec2 q=vec2(i==0||i==2?1.:-1.,i<2?1.:-1.)*k;e+=min(diff(textureLod(a,pa+q,0.).rgb,textureLod(b,pb+q,0.).rgb),.25);}
return e*.2+(outside(pa)||outside(pb)?.03:0.);}
`;
const FIELDF = SM + `uniform sampler2D a,b,m,ma;
void main(){vec2 px=1./vec2(textureSize(b,0));vec2 v0=textureLod(m,uv,0.).xy;vec2 v=textureLod(m,uv-(1.-t)*v0,0.).xy;
float e=cross5(a,b,uv+t*v,uv-(1.-t)*v,px,3.)-.004;float first=e;
vec2 r[8]=vec2[8](vec2(1,0),vec2(-1,0),vec2(0,1),vec2(0,-1),vec2(.7,.7),vec2(-.7,.7),vec2(.7,-.7),vec2(-.7,-.7));vec2 c0=uv-(1.-t)*v;
if(first>.006)for(int i=0;i<18;++i){vec2 u;if(i==16)u=v0;else if(i==17)u=textureLod(ma,uv+t*v0,0.).xy;else u=textureLod(m,c0+r[i&7]*px*(i<8?8.:26.),0.).xy;
vec2 d=abs(u-v)/px;if(d.x+d.y<.75)continue;float x=cross5(a,b,uv+t*u,uv-(1.-t)*u,px,3.);if(x<e){e=x;v=u;}}
o=vec4(v/px,max(e,0.),1);}`;
const MEDF = HEAD + `out vec4 o;uniform sampler2D f;void main(){ivec2 p=ivec2(gl_FragCoord.xy),hi=textureSize(f,0)-1;vec3 s[9];int n=0;float e=0.;
for(int y=-1;y<=1;++y)for(int x=-1;x<=1;++x){s[n]=texelFetch(f,clamp(p+ivec2(x,y),ivec2(0),hi),0).xyz;e+=s[n].z;n++;}
float best=1e9;vec2 v=s[4].xy;for(int i=0;i<9;++i){float d=i==4?-.5:0.;for(int j=0;j<9;++j)d+=length(s[i].xy-s[j].xy);if(d<best){best=d;v=s[i].xy;}}o=vec4(v,e/9.,1);}`;
const MAKEF = SM + `uniform sampler2D a,b,m,ma,fp,fl,raw;uniform vec2 split;uniform vec2 rj;
vec3 made(){vec3 b0=textureLod(b,uv,0.).rgb;if(t>=.995)return b0;vec3 a0=textureLod(a,uv,0.).rgb;if(t<=.005)return a0;
vec2 px=1./vec2(textureSize(b,0));float still=cross5(a,b,uv,uv,px,1.5);if(still<.004)return mix(a0,b0,t);
vec2 cell=vec2(textureSize(fp,0));vec2 g=uv*cell-.5,q=floor(g);vec2 v=textureLod(fp,uv,0.).xy*px;
float e=cross5(a,b,uv+t*v,uv-(1.-t)*v,px,1.5)-.003;vec2 lo=v,hi=v;vec2 us[4];
for(int i=0;i<4;++i){us[i]=textureLod(fp,(q+vec2(i&1,i>>1)+.5)/cell,0.).xy*px;lo=min(lo,us[i]);hi=max(hi,us[i]);}
vec2 spread=(hi-lo)/px;if(spread.x+spread.y<3.)v=textureLod(fl,uv,0.).xy*px;
else for(int i=0;i<4;++i){float x=cross5(a,b,uv+t*us[i],uv-(1.-t)*us[i],px,1.5);if(x<e){e=x;v=us[i];}}
if(still<e*.6)v=vec2(0);
vec2 pa=uv+t*v,pb=uv-(1.-t)*v;vec3 ca=textureLod(a,pa,0.).rgb,cb=textureLod(b,pb,0.).rgb;
float da=length((textureLod(ma,pa,0.).xy-v)/px),db=length((textureLod(m,pb,0.).xy-v)/px);float scale=2.+.35*length(v/px);
float wa=(1.-t)*exp(-da/scale)+1e-4,wb=t*exp(-db/scale)+1e-4;if(outside(pa))wa*=1e-3;if(outside(pb))wb*=1e-3;
float w=wb/(wa+wb);float hard=smoothstep(.03,.12,diff(ca,cb));w=mix(t,mix(w,smoothstep(.3,.7,w),.5),hard);vec3 mk=mix(ca,cb,w);
float lost=smoothstep(.01,.04,textureLod(fl,uv,0.).z);float cut=smoothstep(.034,.038,textureLod(fl,vec2(.5),16.).z);
float s=mix(t,t<.5?0.:1.,cut);lost=max(lost,cut);return mix(mk,mix(a0,b0,s),lost);}
void main(){if(gl_FragCoord.x<split.x){o=vec4(textureLod(raw,uv+rj*.5,0.).rgb,1);return;}o=vec4(made(),1);}`;

/* ---------- engine ---------- */
class Engine {
  constructor(canvas) {
    this.canvas = canvas; const gl = this.gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) throw new Error('This browser has no WebGL 2 with float targets.');
    gl.getExtension('EXT_color_buffer_half_float'); const I = gl.getExtension('WEBGL_debug_renderer_info'); this.gpu = I ? gl.getParameter(I.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    this.vao0 = gl.createVertexArray(); this.P = {}; for (const [k, v, f] of [['mesh', MESHV, MESHF], ['tree', MESHV, TREEF], ['sky', FULL, SKYFS], ['water', WATERV, WATERF], ['wake', WAKEV, WAKEF], ['spray', SPRAYV, SPRAYF], ['up', FULL, UPF], ['sharp', FULL, SHARPF], ['field', FULL, FIELDF], ['median', FULL, MEDF], ['make', FULL, MAKEF]]) this.P[k] = this.program(v, f, k);
    const sm = (f) => { const s = gl.createSampler(); gl.samplerParameteri(s, gl.TEXTURE_MIN_FILTER, f === 'mip' ? gl.LINEAR_MIPMAP_NEAREST : f); gl.samplerParameteri(s, gl.TEXTURE_MAG_FILTER, f === 'mip' ? gl.LINEAR : f); gl.samplerParameteri(s, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.samplerParameteri(s, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return s; };
    this.S = { lin: sm(gl.LINEAR), pt: sm(gl.NEAREST), mip: sm('mip') };
    const bm = m => this.mesh(m.v); seed = 7; this.G = { boat: bm(boatMesh()), plane: bm(planeMesh()), red: bm(buoyMesh([.60, .07, .05])), green: bm(buoyMesh([.05, .36, .16])), bridge: bm(bridgeMesh()) }; const [tv, sand] = islesMesh(); this.G.trees = this.mesh(tv); this.G.sand = bm(sand);
    this.waterGrid(); this.dyn(); this.wave = this.tex(256, 256, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, waveTile(), true, true); this.tree = this.image(treeCanvas(), true); this.sky = null;
    this.buoys = []; for (let i = 0; i < 26; i++) { const a = i / 13 | 0, k = i % 13; const t = k / 13 * 2 * PI, p = this.route(t); this.buoys.push({ x: p[0] + p[2] * (a ? 1 : -1) * 13, z: p[1] + p[3] * (a ? 1 : -1) * 13, k: a ? 'green' : 'red' }); }
    this.seq = 0; this.reset();
  }
  async load() { const im = new Image(); im.src = window.SKY; await im.decode(); this.sky = this.image(im, false); }
  route(t) { // a closed channel; t=0 heads into the sun
    const f = t => [230 * Math.sin(t) * .72 - 165 + 165 * Math.cos(t * 1), 265 * Math.sin(t) + 60 * Math.sin(2 * t)]; const a = f(t), b = f(t + .002), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0], a[1], (b[1] - a[1]) / l, -(b[0] - a[0]) / l, Math.atan2(b[0] - a[0], b[1] - a[1])];
  }
  reset() { const r = this.route(0); this.b = { x: r[0], z: r[1], yaw: r[4], v: 11, turn: 0, u: 0 }; this.time = 0; this.trail = []; this.drops = []; this.look = 0; this.lookT = 0; this.aim = 0; this.cy = r[4]; this.planeU = .42; this.input = { t: 0, s: 0, idle: 9 }; for (let i = 60; i > 0; i--) this.trail.push({ x: r[0] - Math.sin(r[4]) * i * .85, z: r[1] - Math.cos(r[4]) * i * .85, yaw: r[4], age: i * .078, f: 1, n: 0 }); this.fresh = true; this.prev = null; this.step(0.001); }
  step(dt) {
    const b = this.b, i = this.input; this.time += dt; const auto = i.idle > 1.5; if (!i.t && !i.s) i.idle += dt; else i.idle = 0;
    // The plane keeps a lead along the channel
    let best = 1e9; for (let k = -6; k <= 12; k++) { const u = b.u + k * .012, p = this.route(u), d = Math.hypot(p[0] - b.x, p[1] - b.z); if (d < best) { best = d; this.nu = u; } } b.u = this.nu; this.planeU += (b.u + .47 + .05 * Math.sin(this.time * .4) - this.planeU) * Math.min(1, dt * 1.5);
    let thr = i.t, st = i.s; if (auto) { const p = this.route(b.u + .085); let e = Math.atan2(p[0] - b.x, p[1] - b.z) - b.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); st = clamp(-e * 2.2 + .30 * Math.sin(this.time * .75), -1, 1); thr = 1; }
    b.v += (thr * (thr > 0 ? 15 : 5) - b.v) * Math.min(1, dt * .55); b.turn += (st * -.62 * clamp(b.v / 9, -.6, 1) - b.turn) * Math.min(1, dt * 2.4); b.yaw += b.turn * dt; b.x += Math.sin(b.yaw) * b.v * dt; b.z += Math.cos(b.yaw) * b.v * dt; const R = Math.hypot(b.x, b.z); if (R > 520) { b.x *= 520 / R; b.z *= 520 / R; }
    for (const s of ISLES) { const dx = b.x - s[0], dz = b.z - s[1], d = Math.hypot(dx / (s[2] * .54 + 4), dz / (s[2] * .16 + 5)); if (d < 1) { b.x = s[0] + dx / d; b.z = s[1] + dz / d; b.v *= .9; } }
    const T = this.trail, sx = b.x - Math.sin(b.yaw) * 3.7, sz = b.z - Math.cos(b.yaw) * 3.7; for (const p of T) p.age += dt; const l = T[T.length - 1]; const gap = Math.hypot(sx - l.x, sz - l.z); if (gap > .8) T.push({ x: sx, z: sz, yaw: b.yaw, age: 0, f: clamp(Math.abs(b.v) / 9, 0, 1) }); while (T.length > 90) T.shift();
    const sp = clamp((b.v - 6) / 8, 0, 1), make = sp * dt * 95; this.dd = (this.dd || 0) + make; while (this.dd > 1) { this.dd--; const q = rnd() < .5 ? -1 : 1, c = Math.cos(b.yaw), s = Math.sin(b.yaw), f = rnd() * 1.4 + .2, lx = q * (1.15 - f * .12), stern = rnd() < .35; const ox = stern ? (rnd() - .5) * 1.3 : lx, oz = stern ? -4.3 : f; this.drops.push({ p: [b.x + c * ox + s * oz, .15, b.z - s * ox + c * oz], v: [c * q * (1 + rnd() * 2) + s * b.v * .62, 1 + rnd() * 1.9, -s * q * (1 + rnd() * 2) + c * b.v * .62], a: 0, r: .04 + rnd() * .13 }); }
    for (const d of this.drops) { d.a += dt; d.v[1] -= 8 * dt; for (let k = 0; k < 3; k++) d.p[k] += d.v[k] * dt; d.r += dt * .22; } this.drops = this.drops.filter(d => d.p[1] > -.05 && d.a < 1.3).slice(-110);
    this.look += (this.lookT - this.look) * Math.min(1, dt * 8); let e = b.yaw - this.cy; e = Math.atan2(Math.sin(e), Math.cos(e)); this.cy += e * Math.min(1, dt * 2.6);
    // Narrow screens: turn the camera a little so the plane stays in view
    let w = 0; if (this.tall && this.pp) { w = Math.atan2(this.pp[0] - b.x, this.pp[1] - b.z) - this.cy; w = Math.atan2(Math.sin(w), Math.cos(w)); w = clamp(w - clamp(w, -.12, .12), -.4, .4); } this.aim += (w - this.aim) * Math.min(1, dt * 2);
  }
  camera(asp) {
    const b = this.b, t = this.time, tall = this.tall = asp < 1, y = this.cy + this.look + this.aim, D = tall ? 14.5 : 13.2, bob = .10 * Math.sin(t * 1.9) + .05 * Math.sin(t * 3.1); const e = [b.x - Math.sin(y) * D, (tall ? 5.3 : 4.8) + bob * .5, b.z - Math.cos(y) * D], c = [b.x + Math.sin(y) * 14, tall ? 1.2 : 1.7, b.z + Math.cos(y) * 14];
    const V = M4.look(e, c), P = M4.persp((tall ? 64 : 50) * PI / 180, asp, .3, 5000); const f = norm(sub(c, e)), r = norm(cross(f, [0, 1, 0])); return { e, VP: M4.mul(P, V), r, u: cross(r, f) };
  }
  poses() {
    const b = this.b, t = this.time, sp = clamp(b.v / 14, 0, 1); const o = { boat: M4.pose([b.x, .02 + .16 * sp + .07 * Math.sin(t * 2.1), b.z], b.yaw, -.075 * sp + .028 * Math.sin(t * 2.5 + 1), b.turn * .30 + .03 * Math.sin(t * 1.7)) };
    const p = this.route(this.planeU), q = this.route(this.planeU + .1); let k = q[4] - p[4]; k = Math.atan2(Math.sin(k), Math.cos(k)); o.plane = M4.pose([p[0], 25 + 3 * Math.sin(t * .5), p[1]], p[4], -.05 + .05 * Math.cos(t * .5), -k * 1.4 + .14 * Math.sin(t * .7), 1.7); this.pp = p; this.buoys.forEach((u, i) => o['y' + i] = M4.pose([u.x, .06 * Math.sin(t * 1.6 + i), u.z], i, .10 * Math.sin(t * 1.3 + i), .09 * Math.sin(t * 1.1 + i * 2))); return o;
  }

  size(rw, rh, ow, oh) { // render size, output size
    if (this.rw === rw && this.rh === rh && this.ow === ow && this.oh === oh) return; const gl = this.gl; Object.assign(this, { rw, rh, ow, oh }); for (const t of this.old || []) gl.deleteTexture(t); for (const f of this.oldF || []) gl.deleteFramebuffer(f); if (this.depth) gl.deleteRenderbuffer(this.depth); this.old = []; this.oldF = [];
    const T = (w, h, i, f, y, mip) => { const t = this.tex(w, h, i, f, y, null, mip, false); this.old.push(t); return t; }, F = (...t) => { const f = this.fbo(...t); this.oldF.push(f); return f; }, C = [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE], X = [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT];
    this.depth = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, this.depth); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, rw, rh);
    this.slot = [0, 1].map(() => { const raw = T(rw, rh, ...C), mot = T(rw, rh, ...X), his = T(ow, oh, ...C), col = T(ow, oh, ...C); const f = F(raw, mot); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.depth); return { raw, mot, his, col, scene: f, up: F(his), sharp: F(col), jit: [0, 0] }; });
    const fw = Math.max(1, ow >> 3), fh = Math.max(1, oh >> 3); this.fw = fw; this.fh = fh; this.f0 = T(fw, fh, ...X); this.f1 = T(fw, fh, ...X, true); this.ff0 = F(this.f0); this.ff1 = F(this.f1); this.canvas.width = ow; this.canvas.height = oh; this.fresh = true; this.prev = null;
  }
  render(sharp) { // one real frame
    const gl = this.gl, asp = this.ow / this.oh, n = ++this.seq, S = this.slot[n & 1], H = this.slot[(n + 1) & 1]; const cam = this.camera(asp), pos = this.poses(); if (!this.prev) this.prev = { cam, pos }; const pv = this.prev;
    const hal = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = i / b | 0; } return r; }, k = n % 16 + 1, jit = [(hal(k, 2) - .5) * 2 / this.rw, (hal(k, 3) - .5) * 2 / this.rh]; S.jit = jit;
    gl.bindFramebuffer(gl.FRAMEBUFFER, S.scene); gl.viewport(0, 0, this.rw, this.rh); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT);
    const use = (name) => { const p = this.P[name]; gl.useProgram(p.id); for (let i = 0; i < 8; i++) gl.bindSampler(i, null); const m = (u, v) => p.u[u] && gl.uniformMatrix4fv(p.u[u], false, v); m('VP', cam.VP); m('PV', pv.cam.VP); if (p.u.eye) gl.uniform3fv(p.u.eye, cam.e); if (p.u.jit) gl.uniform2fv(p.u.jit, jit); this.bind(p, 'sky', 0, this.sky); this.bind(p, 'wav', 1, this.wave); this.bind(p, 'tree', 2, this.tree); if (p.u.T) gl.uniform1f(p.u.T, this.time); if (p.u.wk) gl.uniform4f(p.u.wk, 1, 0, 0, 0); return p; };
    const ID = M4.pose([0, 0, 0], 0, 0, 0); let p = use('mesh'); const draw = (g, m, q) => { gl.uniformMatrix4fv(p.u.M, false, m); gl.uniformMatrix4fv(p.u.PM, false, q); gl.bindVertexArray(g.vao); gl.drawArrays(gl.TRIANGLES, 0, g.n); };
    draw(this.G.boat, pos.boat, pv.pos.boat); draw(this.G.plane, pos.plane, pv.pos.plane); this.buoys.forEach((b, i) => { if (Math.hypot(b.x - cam.e[0], b.z - cam.e[2]) < 420) draw(this.G[b.k], pos['y' + i], pv.pos['y' + i]); }); draw(this.G.bridge, ID, ID); draw(this.G.sand, ID, ID);
    p = use('water'); gl.uniform4f(p.u.boat, this.b.x, this.b.z, Math.sin(this.b.yaw), Math.cos(this.b.yaw)); gl.bindVertexArray(this.wg.vao); gl.drawArrays(gl.TRIANGLES, 0, this.wg.n);
    p = use('sky'); gl.uniformMatrix4fv(p.u.IV, false, invert(cam.VP)); gl.bindVertexArray(this.vao0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); p = use('tree'); draw(this.G.trees, ID, ID); this.wakeData(); use('wake'); gl.bindVertexArray(this.wk.vao); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -6); gl.drawArrays(gl.TRIANGLES, 0, this.wk.n); gl.disable(gl.POLYGON_OFFSET_FILL);
    if (this.sprayData()) { p = use('spray'); gl.uniform3fv(p.u.R, cam.r); gl.uniform3fv(p.u.U, cam.u); gl.bindVertexArray(this.sv.vao); gl.drawArrays(gl.TRIANGLES, 0, this.sv.n); } gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    p = this.pass('up', S.up, this.ow, this.oh); this.bind(p, 'cur', 0, S.raw, this.S.lin); this.bind(p, 'his', 1, H.his, this.S.lin); this.bind(p, 'mot', 2, S.mot, this.S.pt); gl.uniform2fv(p.u.jit, jit); gl.uniform1f(p.u.reset, this.fresh ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    p = this.pass('sharp', S.sharp, this.ow, this.oh); this.bind(p, 'src', 0, S.his, this.S.lin); gl.uniform1f(p.u.amt, sharp); gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.prev = { cam, pos }; this.cam = cam; this.wasFresh = this.fresh; this.fresh = false;
  }
  // A picture for the display at time t between the last two real frames; t = 1 is the newest itself.
  show(t, split) {
    const gl = this.gl, B = this.slot[this.seq & 1], A = this.slot[(this.seq + 1) & 1]; if (this.wasFresh) t = 1; const made = t > .005 && t < .995; let p;
    if (made) { p = this.pass('field', this.ff0, this.fw, this.fh); this.bind(p, 'a', 0, A.col, this.S.lin); this.bind(p, 'b', 1, B.col, this.S.lin); this.bind(p, 'm', 2, B.mot, this.S.pt); this.bind(p, 'ma', 3, A.mot, this.S.pt); gl.uniform1f(p.u.t, t); gl.drawArrays(gl.TRIANGLES, 0, 3); p = this.pass('median', this.ff1, this.fw, this.fh); this.bind(p, 'f', 0, this.f0, this.S.pt); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindTexture(gl.TEXTURE_2D, this.f1); gl.generateMipmap(gl.TEXTURE_2D); }
    p = this.pass('make', null, this.ow, this.oh); this.bind(p, 'a', 0, A.col, this.S.lin); this.bind(p, 'b', 1, B.col, this.S.lin); this.bind(p, 'm', 2, B.mot, this.S.pt); this.bind(p, 'ma', 3, A.mot, this.S.pt); this.bind(p, 'fp', 4, this.f1, this.S.pt); this.bind(p, 'fl', 5, this.f1, this.S.mip); this.bind(p, 'raw', 6, B.raw, this.S.lin); gl.uniform1f(p.u.t, t); gl.uniform2f(p.u.split, (split || 0) * this.ow, 0); gl.uniform2fv(p.u.rj, B.jit); gl.drawArrays(gl.TRIANGLES, 0, 3); return made;
  }
  finish() { const gl = this.gl; gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); }

  /* plumbing */
  pass(n, f, w, h) { const gl = this.gl, p = this.P[n]; gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.viewport(0, 0, w, h); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(p.id); gl.bindVertexArray(this.vao0); return p; }
  bind(p, n, u, t, s) { const gl = this.gl; if (!p.u[n]) return; gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.bindSampler(u, s || null); gl.uniform1i(p.u[n], u); }
  program(v, f, name) { const gl = this.gl, id = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(name + ': ' + gl.getShaderInfoLog(h)); gl.attachShader(id, h); } gl.linkProgram(id); if (!gl.getProgramParameter(id, gl.LINK_STATUS)) throw new Error(name + ': ' + gl.getProgramInfoLog(id)); const u = {}; for (let i = 0; i < gl.getProgramParameter(id, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(id, i); u[a.name] = gl.getUniformLocation(id, a.name); } return { id, u }; }
  tex(w, h, i, f, y, data, mip, rep) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, i, w, h, 0, f, y, data); this.params(mip, rep); if (mip) gl.generateMipmap(gl.TEXTURE_2D); return t; }
  image(im, rep) { const gl = this.gl, t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im); this.params(true, true); gl.generateMipmap(gl.TEXTURE_2D); return t; }
  params(mip, rep) { const gl = this.gl, w = rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); }
  fbo(...t) { const gl = this.gl, f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); t.forEach((x, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x, 0)); gl.drawBuffers(t.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); return f; }
  buffer(data, layout, stride, dyn) { const gl = this.gl, vao = gl.createVertexArray(), buf = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); let o = 0; layout.forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride * 4, o * 4); o += n; }); gl.bindVertexArray(null); return { vao, buf, n: (data.length || 0) / stride }; }
  mesh(v) { return this.buffer(new Float32Array(v), [3, 3, 4], 10); }
  waterGrid() { const R = [0, 6, 14, 30, 70, 160, 400, 1000, 4500], N = 32, v = []; for (let i = 0; i < R.length - 1; i++) for (let k = 0; k < N; k++) { const P = (r, j) => [Math.cos(j / N * 2 * PI) * r, Math.sin(j / N * 2 * PI) * r]; const a = P(R[i], k), b = P(R[i], k + 1), c = P(R[i + 1], k + 1), d = P(R[i + 1], k); v.push(...a, ...b, ...c, ...a, ...c, ...d); } this.wg = this.buffer(new Float32Array(v), [2], 2); }
  dyn() { this.wkA = new Float32Array(95 * 6 * 6); this.wk = this.buffer(this.wkA, [4, 2], 6, true); this.svA = new Float32Array(120 * 6 * 8); this.sv = this.buffer(this.svA, [4, 4], 8, true); }
  wakeData() { const b = this.b, T = this.trail.concat([{ x: b.x - Math.sin(b.yaw) * 1.2, z: b.z - Math.cos(b.yaw) * 1.2, yaw: b.yaw, age: -.12, f: clamp(Math.abs(b.v) / 9, 0, 1) }]), A = this.wkA; let o = 0; const E = p => { const w = 1.15 + Math.pow(Math.max(0, p.age + .12), .8) * 1.35, c = Math.cos(p.yaw), s = Math.sin(p.yaw); return [[p.x - c * w, p.z + s * w, -1], [p.x + c * w, p.z - s * w, 1]]; }; for (let i = 0; i < T.length - 1; i++) { const p = T[i], q = T[i + 1], P = E(p), Q = E(q), fade = clamp(i / 14, 0, 1); for (const [k, r] of [[P[0], p], [P[1], p], [Q[1], q], [P[0], p], [Q[1], q], [Q[0], q]]) { A[o++] = k[0]; A[o++] = k[1]; A[o++] = k[2]; A[o++] = Math.max(0, r.age); A[o++] = r.f * fade; A[o++] = 0; } } this.wk.n = o / 6; const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.wk.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, A, 0, o); }
  sprayData() { const A = this.svA; let o = 0; for (const d of this.drops) { const k = .5 * (1 - d.a / 1.3); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { A[o++] = d.p[0]; A[o++] = d.p[1]; A[o++] = d.p[2]; A[o++] = d.r; A[o++] = x * d.r; A[o++] = y * d.r; A[o++] = k; A[o++] = 0; } } this.sv.n = o / 8; if (!o) return false; const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, this.sv.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, A, 0, o); return true; }
}
function invert(m) { const r = new Float32Array(16), a = Array.from({ length: 4 }, (_, i) => [m[i], m[4 + i], m[8 + i], m[12 + i], +(i == 0), +(i == 1), +(i == 2), +(i == 3)]); for (let c = 0; c < 4; c++) { let p = c; for (let i = c; i < 4; i++) if (Math.abs(a[i][c]) > Math.abs(a[p][c])) p = i;[a[c], a[p]] = [a[p], a[c]]; const d = a[c][c]; for (let k = 0; k < 8; k++) a[c][k] /= d; for (let i = 0; i < 4; i++) if (i != c) { const f = a[i][c]; for (let k = 0; k < 8; k++) a[i][k] -= f * a[c][k]; } } for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) r[k * 4 + i] = a[i][4 + k]; return r; }
window.SilvexEngine = Engine; window.ISLES = ISLES;
})();
