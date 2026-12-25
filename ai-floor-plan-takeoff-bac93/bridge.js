// Lets the agent terminal hand files to the canvas, the same way a person would drop them on it.
(() => {
  const ot = () => window.__ot && window.__ot.current, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (f, ms = 20000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (f()) return true; } catch {} await sleep(60); } return false; };
  let last = null, anim = 0;
  function look(region, ms = 900) {
    const o = ot(), el = o.containerRef.current; if (!el || !o.stage.w) return;
    last = region; const [x0, y0, x1, y1] = region, W = el.clientWidth, H = el.clientHeight, narrow = innerWidth < 760;
    // keep the readout card and the button rail off the drawing
    const card = document.querySelector("[data-quantity-readout]"), ch = card ? card.offsetHeight : 0, cw = card ? card.offsetWidth : 0;
    const pads = narrow ? [{ l: 6, r: 6, t: 64, b: ch + 16 }] : [{ l: 16, r: 62, t: ch + 28, b: 14 }, { l: 16, r: cw + 72, t: 56, b: 14 }];
    const fit = (p) => Math.min((W - p.l - p.r) / (x1 - x0), (H - p.t - p.b) / (y1 - y0)), pad = pads.sort((a, b) => fit(b) - fit(a))[0], k = fit(pad), w = W - pad.l - pad.r, h = H - pad.t - pad.b;
    const to = { scale: k, x: pad.l + (w - (x1 - x0) * k) / 2 - x0 * k, y: pad.t + (h - (y1 - y0) * k) / 2 - y0 * k };
    const from = { ...o.tfRef.current }, t0 = performance.now(), id = ++anim;
    const cx = W / 2, cy = H / 2, c0 = [(cx - from.x) / from.scale, (cy - from.y) / from.scale], c1 = [(cx - to.x) / to.scale, (cy - to.y) / to.scale];
    const step = (now) => { if (id !== anim) return; const t = ms ? Math.min(1, (now - t0) / ms) : 1, e = t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      if (t >= 1) return ot().setTfNow(to);
      const s = from.scale * (to.scale / from.scale) ** e, px = c0[0] + (c1[0] - c0[0]) * e, py = c0[1] + (c1[1] - c0[1]) * e;
      ot().setTfNow({ scale: s, x: cx - px * s, y: cy - py * s }); requestAnimationFrame(step); };
    step(t0);
  }
  for (const ev of ["wheel", "pointerdown"]) addEventListener(ev, () => { anim++; last = null; }, { capture: true, passive: true });
  let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => last && look(last, 0), 120); });
  const cmds = {
    async open() { await until(ot); await sleep(200);
      const bin = Uint8Array.from(atob(window.PLAN_PDF), (c) => c.charCodeAt(0));
      await ot().handleFiles([new File([bin], "sample-house.pdf", { type: "application/pdf" })]);
      const more = [...document.querySelectorAll('button[aria-expanded="true"]')].find((b) => /properties/i.test(b.textContent)); if (more) more.click();
      await until(() => ot().stage.w && ot().status === "ready" && ot().vectorsReady(ot().panels[0].key)); },
    async show({ region }) { document.body.classList.add("on"); look(region, 0); },
    async take({ json, region }) { await ot().importTakeoffFile(new File([JSON.stringify(json)], "live-takeoff.json", { type: "application/json" })); await sleep(120);
      if (!json.conditions.length) { ot().setConditions([]); ot().setActiveCond(null); } // the agent's file brings its own finishes
      else if (!ot().conditions.some((c) => c.id === ot().activeCond)) ot().setActiveCond(ot().conditions[0].id);
      await sleep(60); if (region) look(region); },
    async look({ region, ms }) { look(region, ms); },
  };
  addEventListener("message", async (e) => { if (e.source !== parent || !e.data || !cmds[e.data.cmd]) return; let ok = true; try { await cmds[e.data.cmd](e.data); } catch (x) { ok = false; console.error(x); } parent.postMessage({ done: e.data.id, ok }, "*"); });
  let was = 0; setInterval(() => { const o = ot(); if (!o) return; const n = o.pendingCommitted.length; if (was && !n && o.shapes.length) parent.postMessage({ accepted: o.shapes.length }, "*"); was = n; }, 250);
  until(ot).then(() => parent.postMessage({ hello: 1 }, "*"));
})();
