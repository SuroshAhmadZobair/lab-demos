// Shows the screen to the engine, then carries out what it decides.
let engine, turn = 0, last = null, lastScroll = null, field = null;
const wait = ms => new Promise(r => setTimeout(r, ms)), frame = () => new Promise(r => requestAnimationFrame(() => setTimeout(r)));
const STOPPED = Symbol();
const cursor = $("#cursor"), chip = $("#chip"), bar = $("#bar"), ask = $("#ask");

/* ---------- the screen, as a list of controls ---------- */
function look() {
  const w = $(".win.front"), box = w && ($(".body", w) || w).getBoundingClientRect(), out = [];
  const take = (el, clip) => {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return;
    if (clip && (r.top + r.height / 2 < clip.top || r.top + r.height / 2 > clip.bottom)) return;
    const o = { role: el.dataset.r, label: el.dataset.l || el.textContent.trim(), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), enabled: !el.disabled, el };
    if (el.dataset.on) o.on = el.dataset.on === "true"; out.push(o);
  };
  $$("#menubar [data-r]").forEach(e => take(e));
  if (!$("#wifiPop").hidden) $$("#wifiPop [data-r]").forEach(e => take(e));
  if (w) $$("[data-r]", w).forEach(e => take(e, e.closest(".body") && box));
  return out;
}
const same = (list, e) => e && (list.find(o => o.role === e.role && o.label === e.label && Math.abs(o.x - e.frame.x) < 2 && Math.abs(o.y - e.frame.y) < 2) || list.find(o => o.role === e.role && o.label === e.label));
const screenNow = () => { const seen = look(); return { seen, msg: { elements: seen.map(({ el, ...o }) => o), front: { name: front(), id: APPS[front()] }, display: { w: innerWidth, h: innerHeight } } }; };

/* ---------- what the person sees ---------- */
function status(text, { spin = false, live = false } = {}) { bar.classList.add("busy"); $("#status").textContent = text; $("#spin").hidden = !spin; $("#orb").classList.toggle("live", live); }
const idle = () => { bar.classList.remove("busy"); $("#spin").hidden = true; $("#orb").classList.remove("live"); $("#ms").hidden = true; };
async function caption(text, me, spoken) {
  const words = `“${text[0].toUpperCase() + text.slice(1)}”`.split(" "), c = $("#caption"); c.innerHTML = ""; c.classList.toggle("long", text.length > 44);
  for (const w of words) { const s = document.createElement("span"); s.textContent = w; c.append(s); if (spoken) { await wait(95 + w.length * 13); check(me); } }
}
const check = me => { if (me !== turn) throw STOPPED; };
async function moveTo(el, label) {
  const r = el.getBoundingClientRect(), text = /^(INPUT|TEXTAREA)$/.test(el.tagName);
  const pill = el.closest(".pill"), x = pill ? pill.getBoundingClientRect().left + 27 : text ? r.left + 36 : r.left + r.width / 2, y = text && r.height > 80 ? Math.min(r.bottom - 30, r.top + 5 + 29 * el.value.split("\n").length) : r.top + r.height / 2;
  if (!cursor.classList.contains("show")) { cursor.style.transition = "none"; cursor.style.transform = `translate(${innerWidth / 2}px,${innerHeight * .62}px)`; cursor.offsetWidth; cursor.style.transition = ""; }
  chip.textContent = label; cursor.classList.toggle("left", x > innerWidth * .62); cursor.classList.add("show");
  cursor.style.transform = `translate(${x}px,${y}px)`; await wait(520);
}
const tap = async () => { cursor.classList.remove("tap"); cursor.offsetWidth; cursor.classList.add("tap"); await wait(170); };
const hide = () => cursor.classList.remove("show");
const KEYNAME = { "⌘⇧]": "Switching to the next tab", "⌘⇧[": "Switching to the previous tab", "⌘T": "Opening a new tab", "⌘W": "Closing", "⌘R": "Reloading", "⌘[": "Going back", "⌘]": "Going forward", "⌘=": "Zooming in", "⌘-": "Zooming out", "⌘0": "Actual size" };

function confirmFirst(text, me) {
  $("#confirmText").textContent = text; $("#confirm").hidden = false; $("#tries").hidden = true; status("Waiting for you");
  return new Promise((ok, no) => {
    const end = v => { clearInterval(t); $("#confirm").hidden = true; $("#tries").hidden = false; v === null ? no(STOPPED) : ok(v); };
    const t = setInterval(() => me !== turn && end(null), 100); $("#yes").onclick = () => end(true); $("#no").onclick = () => end(false);
  });
}

/* ---------- carrying out one action ---------- */
async function perform(a, seen, me) {
  check(me);
  if (a.type === "open") { status(`Opening ${a.app.name}`, { spin: true }); hide(); await wait(260); check(me); wifiMenu(false); openApp(a.app.name); await wait(420); return; }
  if (a.type === "click") {
    const o = same(seen, a.element); if (!o) throw new Error(`${a.element.label} is gone`);
    status(`Clicking ${o.label}`, { spin: true }); await moveTo(o.el, `click ${o.label}`); check(me); await tap(); o.el.click(); await wait(360); return;
  }
  if (a.type === "type") {
    let el = a.into && same(seen, a.into)?.el || (field?.isConnected ? field : $(".win.front input,.win.front textarea"));
    if (!el) throw new Error("There is no text field here");
    status(`Typing “${a.text}”`, { spin: true }); await moveTo(el, `type "${a.text}"`); check(me); await tap();
    const pill = el.closest(".pill"); pill?.classList.add("hot"); el.dataset.was = el.value; if (el.tagName === "INPUT") el.value = ""; field = el;
    for (const ch of a.text) { el.value += ch; el.scrollLeft = 1e4; await wait(Math.min(48, 900 / a.text.length)); check(me); }
    await wait(220); pill?.classList.remove("hot"); return;
  }
  if (a.type === "press") {
    status(KEYNAME[a.keys] || `Pressing ${a.keys}`, { spin: true });
    const key = front() === "Calculator" && $(`[data-key="${CSS.escape({ return: "=", "-": "−", "*": "×", "/": "÷" }[a.key] || a.key)}"]`);
    if (key) { await moveTo(key, `press ${key.dataset.key}`); check(me); await tap(); } else { hide(); await wait(180); }
    if (!pressKeys(a, field?.isConnected ? field : null)) throw new Error({ "⌘[": "Nothing to go back to", "⌘]": "Nothing to go forward to", "⌘Z": "Nothing to undo" }[a.keys] || `${front()} has nothing for ${a.keys}`);
    await wait(key ? 90 : 380); return;
  }
  if (a.type === "scroll") {
    const w = $(".win.front"), s = w && ($(".rows", w) || $(".body", w)); if (!s) throw new Error("Nothing scrolls here");
    status(`Scrolling ${a.direction}`, { spin: true }); hide(); const n = (a.direction === "up" ? -1 : 1) * .78 * (a.amount || 1);
    const from = s.scrollTop, to = Math.max(0, Math.min(s.scrollHeight - s.clientHeight, from + n * s.clientHeight)), t0 = performance.now();
    for (let t = 0; t < 1;) { await frame(); check(me); t = Math.min(1, (performance.now() - t0) / 620); s.scrollTop = from + (to - from) * (1 - (1 - t) ** 3); }
    lastScroll = { direction: a.direction, amount: a.amount || 1 }; return;
  }
  if (a.type === "decline") throw new Error(a.reason);
  if (a.type === "ask") throw new Error(a.question);
  throw new Error("This page cannot do that");
}

/* ---------- one request ---------- */
async function request(text, spoken) {
  text = text.trim(); if (!text || !engine) return;
  const me = ++turn; let ms = 0; $("#ms").hidden = true; hide(); ask.value = ""; ask.blur();
  const timed = m => { const t = performance.now(), r = engine(m); ms += performance.now() - t; return r; };
  const stop = why => { status(why); hide(); };
  const showMs = () => { const m = $("#ms"); m.textContent = (ms < 10 ? ms.toFixed(1) : Math.round(ms)) + " ms"; m.hidden = false; };
  try {
    status("Listening…", { live: true }); await caption(text, me, spoken); if (spoken) await wait(160); check(me);
    let task = text;
    for (let hop = 0; hop < 6; hop++) {
      const now = screenNow();
      const d = timed({ op: "decide", task, ...now.msg, ...(lastScroll && { lastScroll }), ...(last && { followUp: { ...last, ageMs: performance.now() - last.at } }) });
      showMs();
      if (d.needsModel || !d.actions?.length) return stop("Needs the language model.");
      const a = d.actions[0];
      if (d.needs_confirmation && !await confirmFirst(a.type === "click" ? `Confirm click on ${a.element.label}?` : `Confirm: ${d.lines[0]}?`, me)) return stop("Stopped");
      for (const x of d.actions) await perform(x, now.seen, me);
      last = { task, targetLabel: a.element?.label, targetApp: a.app?.name, at: performance.now() };
      const more = (d.note || "").match(/^continues: (.+)/);
      if (more) { task = more[1]; continue; }
      if (d.first_part || d.stage !== "rule") {
        const done = [...d.history];
        for (let i = 0; i < 8; i++) {
          const s = screenNow(), n = timed({ op: "next", goal: d.first_part ? task : d.settled, done, ...s.msg }); showMs();
          if (n.step === "complete") break;
          if (n.step !== "act") { if (n.asked || n.say) return stop(n.say || "The next step needs the language model."); break; }
          if (n.needs_confirmation && !await confirmFirst(`Confirm click on ${n.action.element.label}?`, me)) return stop("Stopped");
          await perform(n.action, s.seen, me); done.push(n.history);
        }
      }
      break;
    }
    await wait(120); check(me); status("Done"); await wait(700); if (me === turn) hide(); await wait(2600); if (me === turn) { bar.classList.remove("busy"); }
  } catch (e) { if (e !== STOPPED) stop(e.message); }
}
window.skyfall = request;

/* ---------- the bar ---------- */
const TRIES = {
  notes: ["Scroll down", "Next tab", "Open calculator and add 2 and 2", "Open files and go to downloads", "Zoom in"],
  shop: ["Search for round displays", "Add speaker to cart", "Click cart", "Open calculator and add 12 and 30", "Go back"],
  found: ["Add round clock display to cart", "Click cart", "Search for speakers", "Open calculator and add 2 and 2", "Go back"],
  item: ["Add to cart", "Click cart", "Go back", "Search for round displays"],
  cart: ["Place order", "Go back", "Search for batteries"], new: ["Next tab", "Close tab", "Open notes"],
  Calculator: ["Add 12 and 30", "Press 7", "Open files and go to downloads", "Switch to browser"],
  Files: ["Go to documents", "Go to downloads", "Open settings and turn on dark mode", "Close window"],
  Settings: ["Turn on dark mode", "Turn off wi-fi and bluetooth", "Open calculator and add 2 and 2", "Switch to browser"],
  Notes: ["Type hello world", "Undo", "Open calculator and add 2 and 2", "Switch to browser"],
};
let shown = "";
function suggest() {
  const a = front(), t = tabs[tab].id;
  let list = TRIES[a === "Browser" ? (t === "shop" ? (shop.view !== "home" ? shop.view : shop.q ? "found" : "shop") : t) : a];
  if (a === "Settings" && SET["Dark Mode"][0]) list = list.map(x => x.replace("on dark", "off dark"));
  if (list.join() === shown) return; shown = list.join();
  $("#tries").innerHTML = list.map(t => `<button type="button">${t}</button>`).join(""); $("#tries").scrollLeft = 0;
}
setInterval(() => bar.classList.contains("busy") && !$("#spin").hidden || suggest(), 250);
$("#tries").onclick = e => { const b = e.target.closest("button"); if (b) request(b.textContent, true); };
bar.onsubmit = e => { e.preventDefault(); request(ask.value); };
$(".say").onclick = () => { if (bar.classList.contains("busy")) { turn++; idle(); hide(); } ask.focus(); };
$("#mic").innerHTML = ICON.mic; $("#orb").innerHTML = ORB; $("#boot").innerHTML = BOOT;
/* Speech only when the browser can do it on the device; nothing is sent anywhere. */
$("#mic").onclick = async () => {
  const S = window.SpeechRecognition || window.webkitSpeechRecognition, o = { langs: ["en-US"], processLocally: true };
  // Plain Chromium builds crash on this question, so only Chrome itself is asked.
  const chrome = navigator.userAgentData?.brands.some(b => b.brand === "Google Chrome");
  const ready = chrome && await S?.available?.(o).catch(() => "") === "available";
  if (!ready) { turn++; hide(); idle(); ask.placeholder = "No on-device speech here. Type it."; ask.focus(); return; }
  const r = new S(); r.lang = "en-US"; r.processLocally = true; $("#mic").classList.add("on"); status("Listening…", { live: true });
  r.onresult = e => request(e.results[0][0].transcript); r.onend = () => { $("#mic").classList.remove("on"); if ($("#status").textContent === "Listening…") idle(); }; r.start();
};
$("#dock").innerHTML = Object.keys(APPS).map(a => `<button data-open="${a}" aria-label="${a}" title="${a}">${APPICON[a]}</button>`).join("");
const tick = () => { $("#clock").textContent = new Date().toLocaleString("en-GB", { hour: "2-digit", minute: "2-digit" }); $("#day").textContent = new Date().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", ""); }; tick(); setInterval(tick, 1e4);
drawWifi(); openApp("Browser"); suggest();

(async () => {
  await frame();
  const s = document.createElement("script"); s.src = "skyfall-core.js"; document.body.append(s); await new Promise((ok, no) => { s.onload = ok; s.onerror = no; });
  const b = Uint8Array.from(atob(SKYFALL_WASM), c => c.charCodeAt(0)); SKYFALL_WASM = null;
  engine = await startSkyfall(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  engine({ op: "init", keymap: JSON.stringify(SKYFALL_KEYMAP), apps: Object.entries(APPS).map(([name, id]) => ({ name, id })) });
  for (const task of ["scroll down", "search for parts"]) engine({ op: "decide", task, ...screenNow().msg });
  document.body.dataset.ready = "1"; $("#boot").classList.add("off"); setTimeout(() => $("#boot").remove(), 600);
})().catch(e => { $("#boot").remove(); status("The engine could not start: " + e.message); });
