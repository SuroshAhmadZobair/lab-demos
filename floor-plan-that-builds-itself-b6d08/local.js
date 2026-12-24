// Asset lookup from packed files, and a second way to draw for machines without a graphics card:
// the same scroll, camera, labels and paper roll, over frames rendered beforehand by this engine.
window.LOCAL = {
  url: u => (window.PACK && PACK[u]) || u,
  bytes(u) { const s = atob(PACK[u].split(',')[1]), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a.buffer; }
};
window.LITE = (function () {
  const q = new URLSearchParams(location.search).get('lite');
  let name = '', ok = false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (gl) {
      const x = gl.getExtension('WEBGL_debug_renderer_info');
      name = gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '';
      ok = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
      const l = gl.getExtension('WEBGL_lose_context'); l && l.loseContext();
    }
  } catch (e) {}
  const L = { on: q === '1' || (q !== '0' && (!ok || /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name))), roll: null };
  if (!L.on) return L;

  const tall = innerWidth / innerHeight < .8, set = tall ? 'p' : 'l', A = tall ? 480 / 1040 : 1280 / 720, nA = Math.pow(Math.max(1, 1.5 / A), .6);
  let cv, ctx, W = 2, H = 2, dir = 1, last = -1, moving = 0, lum = null, real = [], plan = [], end = Infinity, asb = 0, ctxE = null, pose = null;
  L.fov = a => nA * (a > A ? A / a : 1);

  // Only the few GL calls the page uses to read how bright the picture is behind each label.
  let store = new Uint8Array(0);
  const gl = {
    TIMEOUT_EXPIRED: 1, WAIT_FAILED: 2, clientWaitSync: () => 3, fenceSync: () => ({}), deleteSync() {}, bindBuffer() {}, createBuffer: () => ({}), flush() {},
    bufferData(t, n) { store = new Uint8Array(n); },
    getBufferSubData(t, o, b) { b.set(store.subarray(0, b.length)); },
    readPixels(x, y, w, h, f, t, o) {
      const s = Math.max(W / A, H), iw = s * A;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const u = (x + i - W / 2) / iw + .5, v = (H - (y + j) - H / 2) / s + .5, k = o + 4 * (j * w + i);
        const c = lum ? lum[Math.min(17, Math.max(0, v * 18 | 0)) * 32 + Math.min(31, Math.max(0, u * 32 | 0))] : 235;
        store[k] = store[k + 1] = store[k + 2] = c;
      }
    }
  };
  L.renderer = canvas => {
    cv = canvas; ctx = cv.getContext('2d', { alpha: false, willReadFrequently: true });
    return { domElement: cv, capabilities: { isWebGL2: true }, shadowMap: {}, getContext: () => gl, setPixelRatio() {}, getPixelRatio: () => cv.width / innerWidth, compile() {},
      setSize(w, h) { const d = Math.min(devicePixelRatio || 1, 2); cv.width = W = Math.round(w * d); cv.height = H = Math.round(h * d); last = -1; } };
  };
  L.usePose = f => { pose = f; };

  const load = f => f.p || (f.p = new Promise(r => { const i = new Image(); i.onload = () => { f.img = i; r(); }; i.onerror = () => r(); i.src = 'frames/' + set + '/' + f.file; }));
  L.build = async (c, anchors) => {
    ctxE = c;
    const src = FRAMES[set], raw = atob(src.lum), all = src.list.map(([k, s], i) => {
      const t = new Uint8Array(576); for (let j = 0; j < 576; j++) t[j] = raw.charCodeAt(i * 576 + j);
      return { k, s, lum: t, file: k + s.toFixed(2) + '.webp' };
    });
    const z = c.K[c.K.length - 1]; asb = z.h0; end = z.h1 - 24;
    real = all.filter(f => f.k === 'r' && f.s <= end); plan = all.filter(f => f.k === 'p');
    all.forEach(f => { f.cam = pose(f.s); });
    // coarse first, so the whole walk is there early, then fill in between
    const order = []; [16, 8, 4, 2, 1].forEach((st, n) => real.forEach((f, i) => { if (i % st === 0 && (!n || i % (st * 2))) order.push(f); }));
    const first = [...new Set([...real.slice(0, 12), ...order.slice(0, Math.ceil(real.length / 4)), ...plan])];
    let done = 0; const ld = c.loader;
    ld.total = first.length;
    await Promise.all(first.map(f => load(f).then(() => { done++; ld.done = done; ld.onProgress(done / first.length); })));
    (async () => { const rest = order.filter(f => !f.p); for (let i = 0; i < rest.length; i += 8) await Promise.all(rest.slice(i, i + 8).map(load)); })();
    return { anchors, colliders: [], update() {} };
  };

  // Where frame f lands when seen from the current camera, taking the picture as a plane at depth D.
  const v = [0, 0, 0];
  const seen = (c, x, y, z) => { // half-height units, y down
    const dx = x - c.p[0], dy = y - c.p[1], dz = z - c.p[2], w = dx * c.f[0] + dy * c.f[1] + dz * c.f[2];
    v[0] = (dx * c.r[0] + dy * c.r[1] + dz * c.r[2]) / (w * c.tan); v[1] = -(dx * c.u[0] + dy * c.u[1] + dz * c.u[2]) / (w * c.tan); return w > .05;
  };
  function put(f, cur, alpha) {
    const s = Math.max(W / A, H) / 2, ih = f.img.naturalHeight / 2, iw = f.img.naturalWidth / 2;
    const D = cur.d > 15 ? cur.d : 6, h = D * cur.tan * .5, q = (i, k) => cur.p[k] + cur.f[k] * D + (i === 1 ? cur.r[k] * h : i === 2 ? cur.u[k] * h : 0);
    let m = [1, 0, 0, 1, 0, 0]; const pt = []; let good = true;
    for (let i = 0; i < 3; i++) { good = seen(f.cam, q(i, 0), q(i, 1), q(i, 2)) && good; pt.push(v[0], v[1]); }
    if (good) {
      const ax = (pt[2] - pt[0]) * 2, ay = (pt[3] - pt[1]) * 2, bx = -(pt[4] - pt[0]) * 2, by = -(pt[5] - pt[1]) * 2, det = ax * by - ay * bx;
      if (det > .3 && det < 3.4) { const a = by / det, b = -ay / det, c = -bx / det, d = ax / det; m = [a, b, c, d, -(a * pt[0] + c * pt[1]), -(b * pt[0] + d * pt[1])]; }
    }
    const k = s / ih;
    ctx.globalAlpha = alpha;
    ctx.setTransform(m[0] * k, m[1] * k, m[2] * k, m[3] * k, W / 2 + m[4] * s, H / 2 + m[5] * s);
    ctx.drawImage(f.img, -iw, -ih);
  }
  function show(list, s, cur) {
    let i = 0; while (i < list.length - 1 && list[i + 1].s <= s) i++;
    let a = i, b = Math.min(list.length - 1, i + 1);
    while (a > 0 && !list[a].img) a--; while (b < list.length - 1 && !list[b].img) b++;
    const fa = list[a], fb = list[b]; if (!fa.img) return;
    let t = b > a && fb.img ? Math.min(1, Math.max(0, (s - fa.s) / (fb.s - fa.s))) : 0;
    t = Math.min(1, Math.max(0, (t - .5) / .4 + .5)); t = t * t * (3 - 2 * t); // short dissolve, so two frames are rarely seen at once
    t = t + ((t < .5 ? 0 : 1) - t) * (1 - moving); // settle on one clean frame when the scroll stops
    lum = (t < .5 ? fa : fb).lum;
    const base = t < .5 ? fa : fb, sc = Math.max(W / A, H) / base.img.naturalHeight;
    ctx.setTransform(1, 0, 0, 1, W / 2, H / 2); ctx.globalAlpha = 1;
    ctx.drawImage(base.img, -base.img.naturalWidth * sc / 2, -base.img.naturalHeight * sc / 2, base.img.naturalWidth * sc, base.img.naturalHeight * sc);
    if (t < .995) put(fa, cur, 1);
    if (t > .005) put(fb, cur, t);
    const n = list[Math.max(0, Math.min(list.length - 1, i + 3 * dir))]; if (n.img && !n.dec) { n.dec = 1; n.img.decode().catch(() => {}).then(() => { n.dec = 0; }); }
  }
  let prev = null;
  L.post = {
    w: 2, h: 2, preMat: {}, opts: {}, setSize() {},
    render(scene, cam, P) {
      if (!real.length) return;
      const s = L.s, dv = prev == null ? 0 : Math.abs(s - prev); if (prev != null && s !== prev) dir = s > prev ? 1 : -1; prev = s;
      const go = Math.min(1, Math.max(0, (dv - .05) / .4)); moving += (go - moving) * (go > moving ? .35 : .15); if (moving < .004) moving = 0;
      const key = s.toFixed(2) + moving + (P.fadeBlack || 0) + W + (L.roll ? 1 : 0) + real.length; if (key === last && !document.body.classList.contains('is-loading')) return; last = key;
      const cur = pose(s), sheet = s >= end;
      ctx.imageSmoothingQuality = 'high';
      if (sheet) show(plan, s, cur);
      else {
        show(real, s, cur);
        if (L.roll && plan.length) { // behind the roll it is a drawing again
          const d = W / innerWidth, p = L.roll.a, r = L.roll.b, g = (r[0] - p[0]) / (r[1] - p[1]), x0 = (p[0] - p[1] * g) * d, x1 = (p[0] + (innerHeight - p[1]) * g) * d;
          ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(x0, 0); ctx.lineTo(x1, H); ctx.lineTo(-9, H); ctx.clip();
          show(plan, s, cur); ctx.restore();
        }
      }
      if (P.fadeBlack > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = P.fadeBlack; ctx.fillStyle = 'rgb(239,235,226)'; ctx.fillRect(0, 0, W, H); }
      ctx.globalAlpha = 1;
    }
  };
  return L;
})();
