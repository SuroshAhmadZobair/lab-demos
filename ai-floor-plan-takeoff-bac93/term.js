(() => {
  const S = window.SESSION, L = S.log, $ = (s) => document.querySelector(s), logEl = $("#log"), inp = $("#in"), tx = $("#in .tx"), frame = $("#f");
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), touch = matchMedia("(pointer:coarse)").matches, small = () => innerWidth <= 860;
  const HOUSE = [205, 200, 2425, 1650];
  // ---- canvas link
  let seq = 0; const wait = new Map(); let hi; const hello = new Promise((r) => (hi = r));
  addEventListener("message", (e) => { if (e.source !== frame.contentWindow || !e.data) return; const m = e.data; if (m.hello) hi(); if (m.done) { wait.get(m.done)?.(); wait.delete(m.done); } if (m.accepted) accepted(m.accepted); });
  const canvas = (cmd, o = {}) => new Promise((r) => { const id = ++seq; wait.set(id, r); frame.contentWindow.postMessage({ cmd, id, ...o }, "*"); });
  // ---- terminal
  const n2 = (v) => v.toFixed(2), J = (l) => { try { return JSON.parse(l.text); } catch { return {}; } };
  const add = (cls, html = "") => { const stick = logEl.scrollHeight - logEl.scrollTop - logEl.clientHeight < 90, d = document.createElement("div"); d.className = cls; d.innerHTML = html; logEl.append(d); if (stick || cls === "me") logEl.scrollTop = 1e9; return d; };
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  async function say(html, ms = 0) { // reveal word by word
    const d = add("ai"), t = document.createElement("div"); t.innerHTML = html; d.append(t);
    const w = document.createTreeWalker(t, 4), nodes = []; while (w.nextNode()) if (!w.currentNode.parentElement.closest("table")) nodes.push([w.currentNode, w.currentNode.data]);
    nodes.forEach(([n]) => (n.data = "")); const words = nodes.flatMap(([n, s]) => s.match(/\s*\S+\s*|\s+/g)?.map((x) => [n, x]) || []);
    for (let i = 0; i < words.length; i++) { words[i][0].data += words[i][1]; if (i % 3 === 0) { if (logEl.scrollHeight - logEl.scrollTop - logEl.clientHeight < 120) logEl.scrollTop = 1e9; await sleep(26); } }
    logEl.scrollTop = 1e9; await sleep(ms);
  }
  const hint = touch ? "tap to expand" : "ctrl+o to expand";
  function calls(list) {
    const d = add("calls", `<button aria-expanded="false">Called opentakeoff${list.length > 1 ? ` <b>${list.length}</b> times` : ""} (${hint})</button><ol>${list.map((l) => `<li><span>${l.name}</span> ${esc(JSON.stringify(l.args))}<em>⎿ ${l.ms} ms ${esc(l.text.slice(0, 330))}${l.text.length > 330 ? "…" : ""}</em></li>`).join("")}</ol>`);
    d.firstChild.onclick = () => d.firstChild.setAttribute("aria-expanded", d.classList.toggle("open"));
  }
  addEventListener("keydown", (e) => { if (e.ctrlKey && e.key.toLowerCase() === "o") { e.preventDefault(); const all = [...document.querySelectorAll(".calls")], on = !all.every((c) => c.classList.contains("open")); all.forEach((c) => { c.classList.toggle("open", on); c.firstChild.setAttribute("aria-expanded", on); }); } });
  async function type(text) { tx.className = "tx on"; for (let i = 0; i < text.length; i += 2) { tx.innerHTML = esc(text.slice(0, i + 2)) + '<span class="cur"></span>'; await sleep(15); } await sleep(320); tx.className = "tx"; tx.innerHTML = '<span class="cur"></span>'; add("me", esc(text)); }
  // ---- the recorded run, in the order it happened
  let at = 0; const upTo = (test) => { const from = at; while (at < L.length && !test(L[at++])); return L.slice(from, at); }, isX = (n) => (l) => l.x === n;
  const box = (labels) => { const X = S.exports.at(-1), W = 3456, H = 2592; let b = [1e9, 1e9, -1e9, -1e9]; for (const s of X.shapes) if (labels.includes(s.label)) for (const v of s.verts_norm || []) { const x = (v.x ?? v[0]), y = (v.y ?? v[1]), k = x <= 1.5 && y <= 1.5; const px = k ? x * W : x, py = k ? y * H : y; b = [Math.min(b[0], px), Math.min(b[1], py), Math.max(b[2], px), Math.max(b[3], py)]; } return b[0] > 1e8 ? HOUSE : [b[0] - 60, b[1] - 60, b[2] + 60, b[3] + 60]; };
  const area = {}; for (const l of L) { const r = J(l); if (l.name === "edit_shape" && r.label) area[r.label] = { sf: r.area_sf, lf: r.perimeter_lf }; if (l.name === "cut_out") area["Kitchen 109"] = { sf: r.parent_net?.area_sf, lf: area["Kitchen 109"].lf, hole: r.hole_sf, gross: area["Kitchen 109"].sf }; }
  const raw = L.filter((l) => l.name === "one_click").map((l) => J(l).area_sf);
  const table = (head, rows) => `<table><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr${r.t ? ' class="t"' : ""}>${r.c.map((c, i) => `<td${i ? ' class="n"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const sum = (ks) => ks.reduce((a, k) => a + area[k].sf, 0);
  const spent = (list) => add("end", `${list.length} calls, ${list.reduce((a, l) => a + l.ms, 0)} ms of tool time`);
  let busyEl; const busy = (t) => { busyEl?.remove(); busyEl = t ? add("busy", t) : null; };
  const CPT = ["Main bedroom 101", "Bedroom 103", "Bedroom 104", "Study 107"];

  const turns = [
    { ask: "load sample-house.pdf, set the scale from what the sheet declares, and stand by", async run() {
      busy("Reading the drawing"); await canvas("open"); await canvas("show", { region: [0, 0, 3456, 2592] }); await sleep(700); const c = upTo(isX(0)); await canvas("take", { json: S.exports[0] }); busy(); calls(c); await sleep(300);
      canvas("look", { region: HOUSE, ms: 1100 });
      await say(`Loaded, two sheets: <b>A101</b> floor finish plan and <b>A601</b> room finish schedule. A101 declares 1/4" = 1'-0", so that is the scale. Standing by.`, 300); } },
    { ask: 'ok rolling. one-click carpet as CPT-1 in bedrooms 101, 103, 104 and study 107, exporting after each. then drop a revision cloud on ensuite 101A saying "verify substrate" and give me the final numbers.', async run() {
      const s0 = at; busy("Tracing"); await sleep(500);
      for (let i = 0; i < 4; i++) { const c = upTo(isX(i + 1)); const r = small() ? box([CPT[i]]) : HOUSE; busy(); calls(c); await canvas("take", { json: S.exports[i + 1], region: r });
        if (i === 0) await say("The A601 schedule confirms CPT-1 for 101, and its ring is in. Next three."); busy("Tracing"); await sleep(small() ? 950 : 650); }
      const c = upTo(isX(5)); busy(); calls(c); const e = box(["Ensuite 101A"]); await canvas("take", { json: S.exports[5], region: small() ? e : [e[0] - 330, e[1] - 250, e[2] + 330, e[3] + 250] }); await sleep(1500); canvas("look", { region: HOUSE, ms: 1200 });
      const t = sum(CPT);
      await say(`<p>All done. Four rooms under CPT-1, cloud placed, and <i>live-takeoff.json</i> re-exported after each one.</p><b>CPT-1, carpet, sheet A101:</b>` + table(["Room", "Area", "Perimeter"], [...CPT.map((k) => ({ c: [k, n2(area[k].sf) + " SF", n2(area[k].lf) + " LF"] })), { t: 1, c: ["Total", `${n2(t)} SF (${n2(t / 9)} SY)`, "–"] }]) +
        `<p>Notes:<br>- One-click bent around the door swings (${raw.slice(0, 4).map(n2).join(", ")} SF), so I squared all four to the wall faces.<br>- Wardrobe 101B and closet 103A are not in this total.<br>- The cloud is a loose sheet note, not tied to CPT-1.</p><p>The shapes stay dashed until you press Accept.</p>`);
      spent(L.slice(s0, at)); } },
    { ask: "now the tile and the wood, same deal", async run() {
      const s0 = at, T2 = ["Bath 105", "Ensuite 101A", "Laundry 108"], W = ["Living / dining 102", "Hall 106 and entry 110"], K = "Kitchen 109"; busy("Measuring"); await sleep(400);
      for (const [n, ks] of [[6, [K]], [7, T2], [8, W]]) { const c = upTo(isX(n)); busy(); calls(c); await canvas("take", { json: S.exports[n], region: small() && n === 6 ? box(ks) : HOUSE }); busy("Measuring"); await sleep(1100); }
      const c = upTo(isX(9)); busy(); calls(c); await canvas("take", { json: S.exports[9], region: HOUSE }); const row = (code, ks) => ({ c: [code, ks.length + (ks.includes("Hall 106 and entry 110") ? 1 : 0), n2(sum(ks)) + " SF", n2(sum(ks) / 9) + " SY"] }), all = [...CPT, K, ...T2, ...W];
      await say(`<p>Done. Every floor is in except wardrobe 101B and closet 103A.</p>` + table(["Finish", "Rooms", "Area", "Yards"], [row("CPT-1", CPT), row("PT-1", [K]), row("PT-2", T2), row("WD-1", W), { ...row("Total", all), t: 1 }]) +
        `<p>Notes:<br>- Kitchen 109 is ${n2(area[K].gross)} SF less ${n2(area[K].hole)} SF under the island.<br>- One-click stops at the tile joints, so I measured the tile rooms corner by corner. Hall 106 and entry 110 are one shape.</p>`);
      spent(L.slice(s0, at)); } },
  ];
  let next = 0, running = false;
  const offer = (t) => { tx.textContent = t; inp.className = "go"; inp.disabled = false; };
  async function play(i, typed) { running = true; inp.disabled = true; inp.className = ""; if (typed) await type(turns[i].ask); else { tx.innerHTML = '<span class="cur"></span>'; add("me", esc(turns[i].ask)); } await turns[i].run(); next = i + 1; running = false; document.body.dataset.turn = next; }
  let told = false; function accepted(n) { if (running || told) return; told = true; add("ai", `<b>Accepted.</b> Pencil is ink now.`); logEl.scrollTop = 1e9; setTimeout(() => (told = false), 1500); }
  inp.onclick = async () => { if (running) return; if (next >= turns.length) return location.reload(); await play(next, false); offer(next < turns.length ? turns[next].ask : "start over"); };
  addEventListener("keydown", (e) => { if (e.key === "Enter" && !inp.disabled && document.activeElement === document.body) inp.click(); });
  (async () => { await hello; await play(0, true); await sleep(500); await play(1, true); offer(turns[2].ask); })();
})();
