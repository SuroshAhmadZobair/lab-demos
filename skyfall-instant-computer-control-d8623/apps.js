// The simulated computer. Anything marked data-r is what the engine gets to "see".
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const APPS = { Browser: "com.apple.Safari", Calculator: "com.apple.calculator", Files: "com.apple.finder", Notes: "com.apple.Notes", Settings: "com.apple.systempreferences" };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const money = n => "$" + n.toFixed(2);

/* ---------- shop stock ---------- */
const TINT = { blue: ["#3f7ff0", "#dfe9fc"], violet: ["#7a5cf0", "#e8e3fc"], coral: ["#ee6a55", "#fde4de"], green: ["#36a07a", "#dff2e8"], amber: ["#ee9d2b", "#fdeed3"], teal: ["#1f9fb0", "#d9f1f3"], rose: ["#df5b94", "#fbe1ec"], slate: ["#5c6684", "#e4e7ef"] };
const STOCK = [];
const add = (kind, name, price, words, list) => list.forEach(([v, tint], i) => STOCK.push({ id: STOCK.length, kind, face: i, name: kind === "display" ? `Round ${v} display` : v ? v[0].toUpperCase() + v.slice(1) + " " + name.toLowerCase() : name, price: price + i * .4, color: TINT[tint][0], bg: TINT[tint][1], words: (name + " " + v + " " + words).toLowerCase(), first: i === 0 }));
add("board", "Voice board", 6.4, "dev boards chip microcontroller", [["", "green"], ["mini", "blue"], ["pro", "violet"], ["long range", "coral"]]);
add("mic", "Mic module", 1.9, "microphone mics sound", [["", "blue"], ["pair", "violet"], ["array", "teal"], ["shielded", "slate"]]);
add("speaker", "Speaker", 2.2, "speakers sound audio", [["", "amber"], ["slim", "blue"], ["wide", "coral"], ["bass", "violet"]]);
add("ring", "Light ring", 2.6, "led leds lights rings", [["", "violet"], ["warm", "amber"], ["cool", "teal"], ["pink", "rose"]]);
add("knob", "Turn knob", 1.4, "dial knobs rotary", [["", "coral"], ["slate", "slate"], ["green", "green"], ["blue", "blue"]]);
add("battery", "Flat battery", 3.1, "batteries power cell", [["", "teal"], ["large", "green"], ["thin", "rose"], ["twin", "slate"]]);
add("shell", "Puck case", 1.7, "cases shell enclosure housing", [["", "slate"], ["coral", "coral"], ["violet", "violet"], ["amber", "amber"]]);
add("display", "Round display", 7.8, "displays screen screens", [["clock", "blue"], ["weather", "teal"], ["sound", "violet"], ["smile", "coral"], ["gauge", "green"], ["player", "rose"], ["water", "amber"], ["night", "slate"]]);

const shop = { view: "home", q: "", item: 0, cart: new Map(), placed: false };
const tabs = [{ id: "notes", title: "Bench Notes: a voice puck" }, { id: "shop", title: "Tinker & Tone trade shop" }];
let tab = 0, back = [], fwd = [], zoom = 1;

const ARTICLE = `<article class="article"><h1>A voice puck for your desk</h1><p class="by">Bench Notes · 6 min read</p><div class="fig">${FIG.desk}</div>
<p>It sits next to the keyboard, listens for one word and does small jobs: a timer, a light, a sum. The whole build fits in one afternoon.</p>
<h2>Start with three parts</h2><div class="fig">${FIG.parts}</div><p>A board, a mic and a speaker. Put them on a breadboard first. Glue nothing until you have heard it answer.</p><p>Keep the mic away from the speaker. Two fingers of space is enough.</p>
<h2>Then make it answer fast</h2><div class="fig">${FIG.wave}</div><p>People forgive a wrong answer sooner than a slow one. Let fixed rules take the easy requests, and wake the big model only for the rest.</p><p>“Lights off” never needs a language model.</p>
<h2>Show that it heard you</h2><div class="fig">${FIG.led}</div><p>A ring of light is enough. A round display is nicer: give it a face, a clock or the last thing it understood.</p><p>Close the case last, and leave a slot for the cable.</p></article>`;

const card = (p, i) => `<div class="card" style="animation-delay:${i * 25}ms" data-item="${p.id}" data-r="AXLink" data-l="${esc(p.name)}">${picture(p)}<div><b>${esc(p.name)}</b><em>${money(p.price)}</em><button class="add" data-add="${p.id}" data-r="AXButton" data-l="Add ${esc(p.name)} to cart" aria-label="Add ${esc(p.name)} to cart">+</button></div></div>`;
function find(q) {
  const w = q.toLowerCase().match(/[a-z0-9]+/g) || [];
  return STOCK.map(p => [w.filter(x => p.words.includes(x.replace(/s$/, ""))).length, p]).filter(([n]) => n && n >= w.length).map(x => x[1]);
}
function shopPage() {
  const count = [...shop.cart.values()].reduce((a, b) => a + b, 0);
  let main;
  if (shop.view === "item") {
    const p = STOCK[shop.item];
    main = `<div class="item">${picture(p)}<div><h2>${esc(p.name)}</h2><b>${money(p.price)}</b><p>Sold by the box of ten. Fits every puck case in the shop.</p><button class="cta" data-add="${p.id}" data-r="AXButton">Add to cart</button></div></div>`;
  } else if (shop.view === "cart") {
    const sum = [...shop.cart].reduce((a, [id, n]) => a + n * STOCK[id].price, 0);
    main = shop.placed ? `<div class="blank">Order placed. Thank you.</div>` : !count ? `<div class="blank">Your cart is empty.</div>` :
      `<div class="cartpage"><h2>Cart</h2>${[...shop.cart].map(([id, n]) => `<div class="line">${picture(STOCK[id])}<span><b>${esc(STOCK[id].name)}</b><em>${n} × ${money(STOCK[id].price)}</em></span><b>${money(n * STOCK[id].price)}</b></div>`).join("")}<div class="sum"><span>${money(sum)}</span><button class="cta" id="place" data-r="AXButton">Place order</button></div></div>`;
  } else {
    const list = shop.q ? find(shop.q) : STOCK.filter(p => p.first).concat(STOCK.filter(p => !p.first && p.kind !== "display").slice(0, 8));
    main = (shop.q ? `<p class="found">${list.length ? `${list.length} results for “${esc(shop.q)}”` : `Nothing found for “${esc(shop.q)}”`}</p>` : "") + `<div class="grid">${list.map(card).join("")}</div>`;
  }
  return `<div class="shop"><div class="shophead"><button class="logo" id="home" data-r="AXLink">Tinker &amp; Tone</button><label class="pill">${ICON.search}<input id="shopq" data-r="AXTextField" data-l="Search the shop" aria-label="Search the shop" placeholder="Search the shop" enterkeyhint="search" value="${esc(shop.q)}"></label><button class="cart" id="cart" data-r="AXButton" data-l="Cart">Cart${count ? " · " + count : ""}</button></div>${main}</div>`;
}
const place = () => JSON.stringify([tab, shop.view, shop.q, shop.item]);
function go(change) { back.push(place()); fwd = []; change(); drawBrowser(); }
function restore(from, to) { if (!from.length) return false; to.push(place()); [tab, shop.view, shop.q, shop.item] = JSON.parse(from.pop()); tab = Math.min(tab, tabs.length - 1); drawBrowser(); return true; }
const addToCart = id => { shop.placed = false; shop.cart.set(id, (shop.cart.get(id) || 0) + 1); const y = $(".w-Browser .body").scrollTop; drawBrowser(); $(".w-Browser .body").scrollTop = y; };

/* ---------- windows ---------- */
const lights = `<span class="lights"><button data-close data-r="AXButton" data-l="close button" aria-label="Close"></button><i></i><i></i></span>`;
let order = [], drag;
function openApp(name) {
  let w = $(".w-" + name);
  if (!w) { w = document.createElement("section"); w.className = "win w-" + name; w.dataset.app = name; $("#windows").append(w); BUILD[name](w); }
  order = order.filter(a => a !== name).concat(name); stack(); return w;
}
function closeApp(name) { $(".w-" + name)?.remove(); order = order.filter(a => a !== name); stack(); }
const front = () => order[order.length - 1] || "Files";
function stack() {
  order.forEach((a, i) => { const w = $(".w-" + a); w.style.zIndex = 10 + i; w.classList.toggle("front", i === order.length - 1); });
  $("#appname").textContent = front(); $("#target").innerHTML = APPICON[front()] + `<b>${front()}</b>`;
  $$("#dock button").forEach(b => b.classList.toggle("on", order.includes(b.dataset.open)));
}
const BUILD = {
  Browser: w => drawBrowser(w), Calculator: w => {
    w.innerHTML = `<div class="head">${lights}</div><div class="disp" id="disp">0</div><div class="keys">${"AC ± % ÷ 7 8 9 × 4 5 6 − 1 2 3 + 0 . ⌫ =".split(" ").map((k, i) => `<button data-key="${k}" data-r="AXButton" class="${"÷×−+=".includes(k) ? "op" : i < 3 ? "fn" : ""}">${k}</button>`).join("")}</div>`; calc.show();
  }, Files: w => drawFiles(w), Settings: w => drawSettings(w),
  Notes: w => { w.innerHTML = `<div class="head">${lights}<span class="title">Puck build</span></div><div class="body"><textarea data-r="AXTextArea" data-l="Note" aria-label="Note" spellcheck="false">Order round displays\nTest the mic at arm’s length\n</textarea></div>`; },
};
function drawBrowser(w = $(".w-Browser")) {
  if (!w) return;
  const t = tabs[tab];
  w.innerHTML = `<div class="head">${lights}<button class="nav" id="goback" data-r="AXButton" data-l="Back" aria-label="Back" ${back.length ? "" : "disabled"}>‹</button><button class="nav fwd" id="gofwd" data-r="AXButton" data-l="Forward" aria-label="Forward" ${fwd.length ? "" : "disabled"}>›</button><div class="tabs">${tabs.map((x, i) => `<button class="tab ${i === tab ? "on" : ""}" data-tab="${i}" data-r="AXRadioButton" data-l="${esc(x.title)} (tab)" data-on="${i === tab}">${esc(x.title)}</button>`).join("")}</div><button class="plus" id="newtab" data-r="AXButton" data-l="New Tab" aria-label="New Tab">+</button></div><div class="body"><div class="page">${t.id === "notes" ? ARTICLE : t.id === "shop" ? shopPage() : `<div class="blank">New tab</div>`}</div></div>`;
  $(".page", w).style.zoom = zoom;
}
const DIRS = {
  Recents: [["puck-case.stl", "2.1 MB"], ["wake-word.wav", "640 KB"]], Desktop: [["bench-photo.png", "1.8 MB"]],
  Documents: [["parts-list.csv", "4 KB"], ["wiring.pdf", "310 KB"], ["price-sheet.pdf", "95 KB"]],
  Downloads: [["puck-case.stl", "2.1 MB"], ["wake-word.wav", "640 KB"], ["wiring.pdf", "310 KB"], ["old-firmware.zip", "8.4 MB"], ["display-faces.png", "1.2 MB"], ["parts-list.csv", "4 KB"]],
};
const KINDS = { stl: "#8a6df0", wav: "#e8609a", png: "#2fa3b5", csv: "#38a169", pdf: "#e2574c", zip: "#8b90a0" };
let dir = "Recents", picked = null;
function drawFiles(w = $(".w-Files")) {
  if (!w) return;
  w.innerHTML = `<div class="head">${lights}<span class="title">${dir}</span><button class="tool" id="trash" data-r="AXButton" ${picked ? "" : "disabled"}>Move to Trash</button></div><div class="body"><div class="split"><div class="side">${Object.keys(DIRS).map(d => `<button data-dir="${d}" class="${d === dir ? "on" : ""}" data-r="AXStaticText">${ICON.folder}<span>${d}</span></button>`).join("")}</div><div class="rows">${DIRS[dir].map(([n, s]) => `<button class="row ${n === picked ? "on" : ""}" data-file="${n}" data-r="AXStaticText" data-l="${n}">${doc(KINDS[n.split(".").pop()], n.split(".").pop().toUpperCase())}<span>${n}</span><em>${s}</em></button>`).join("") || `<div class="blank">Empty</div>`}</div></div></div>`;
}
const SET = { "Wi-Fi": [true, "wifi", "#2487f7"], Bluetooth: [true, "bt", "#2487f7"], "Dark Mode": [false, "moon", "#4b4f63"], Notifications: [true, "bell", "#ee5a52"] };
const opt = n => `<div class="opt"><i style="background:${SET[n][2]}">${ICON[SET[n][1]]}</i><span>${n}</span><button class="sw" role="switch" aria-checked="${SET[n][0]}" aria-label="${n}" data-set="${n}" data-r="AXCheckBox" data-l="${n}" data-on="${SET[n][0]}"></button></div>`;
const drawSettings = (w = $(".w-Settings")) => { if (w) w.innerHTML = `<div class="head">${lights}<span class="title">Settings</span></div><div class="set">${Object.keys(SET).map(opt).join("")}</div>`; };
function drawWifi() {
  $("#wifiExtra").innerHTML = SET["Wi-Fi"][0] ? ICON.wifi : ICON.wifiOff;
  $("#wifiPop").innerHTML = opt("Wi-Fi") + (SET["Wi-Fi"][0] ? `<p>Known Networks</p><div class="net on">${ICON.wifi}Workshop</div><div class="net">${ICON.wifi}Workshop Guest</div>` : `<p>Wi-Fi is off</p>`);
}
function toggle(n) {
  SET[n][0] = !SET[n][0]; if (n === "Dark Mode") document.body.classList.toggle("dark", SET[n][0]);
  $$(`[data-set="${n}"]`).forEach(b => { b.setAttribute("aria-checked", SET[n][0]); b.dataset.on = SET[n][0]; });
  if (n === "Wi-Fi") setTimeout(drawWifi, 230);
}
const wifiMenu = open => { $("#wifiPop").hidden = !open; $("#wifiExtra").classList.toggle("open", open); };

const calc = {
  cur: "0", acc: null, op: null, fresh: true,
  show() { const d = $("#disp"); if (!d) return; let t = this.cur; if (t.length > 10 && isFinite(t)) t = String(+(+t).toPrecision(9)); d.textContent = t.replace("-", "−"); d.style.fontSize = t.length > 8 ? "34px" : ""; },
  eval() { const a = this.acc, b = +this.cur, r = { "+": a + b, "−": a - b, "×": a * b, "÷": a / b }[this.op]; this.cur = isFinite(r) ? String(+r.toPrecision(12)) : "Error"; },
  key(k) {
    if (/[0-9]/.test(k)) { this.cur = this.fresh || this.cur === "0" ? k : this.cur + k; this.fresh = false; }
    else if (k === ".") { if (this.fresh) { this.cur = "0."; this.fresh = false; } else if (!this.cur.includes(".")) this.cur += "."; }
    else if (k === "AC") { this.cur = "0"; this.acc = this.op = null; this.fresh = true; }
    else if (k === "⌫") this.cur = this.fresh || this.cur.length < 2 ? "0" : this.cur.slice(0, -1);
    else if (k === "±") this.cur = String(-this.cur); else if (k === "%") this.cur = String(this.cur / 100);
    else { if (this.op && !this.fresh) this.eval(); this.acc = +this.cur; this.op = k === "=" ? null : k; this.fresh = true; }
    this.show(); const b = $(`[data-key="${k}"]`); if (b) { b.classList.add("hit"); setTimeout(() => b.classList.remove("hit"), 170); }
  },
};

/* ---------- hands: the same clicks work for a person and for the engine ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button,[data-item]"); if (!e.target.closest("#wifiPop,#wifiExtra")) wifiMenu(false);
  if (!t) return; const d = t.dataset;
  if (d.open) openApp(d.open); else if ("close" in d) closeApp(t.closest(".win").dataset.app);
  else if (d.add) addToCart(+d.add); else if (d.item) go(() => { shop.view = "item"; shop.item = +d.item; });
  else if (d.tab) { if (+d.tab !== tab) go(() => { tab = +d.tab; }); } else if (d.key) calc.key(d.key);
  else if (d.dir) { dir = d.dir; picked = null; drawFiles(); } else if (d.file) { picked = d.file; drawFiles(); } else if (d.set) toggle(d.set);
  else ({
    goback: () => restore(back, fwd), gofwd: () => restore(fwd, back), newtab: () => go(() => { tab = tabs.push({ id: "new", title: "New tab" }) - 1; }),
    home: () => go(() => { shop.view = "home"; shop.q = ""; }), cart: () => go(() => { shop.view = "cart"; }),
    place: () => { shop.cart.clear(); shop.placed = true; drawBrowser(); }, wifiExtra: () => wifiMenu($("#wifiPop").hidden),
    trash: () => { for (const k in DIRS) DIRS[k] = DIRS[k].filter(f => f[0] !== picked); picked = null; drawFiles(); },
  })[t.id]?.();
});
const submitField = el => { if (el?.id === "shopq") { const q = el.value.trim(); go(() => { shop.view = "home"; shop.q = q; }); return true; } if (el?.tagName === "TEXTAREA") { el.value += "\n"; return true; } return false; };
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "shopq") submitField(e.target);
  if (front() === "Calculator" && !/INPUT|TEXTAREA/.test(e.target.tagName)) { const k = { Enter: "=", Backspace: "⌫", "*": "×", "/": "÷", "-": "−", Escape: "AC" }[e.key] || e.key; if ($(`[data-key="${CSS.escape(k)}"]`)) { calc.key(k); e.preventDefault(); } }
});
document.addEventListener("pointerdown", e => {
  const w = e.target.closest(".win"); if (!w) return;
  if (front() !== w.dataset.app) openApp(w.dataset.app);
  if (e.target.closest(".head") && !e.target.closest("button")) { const r = w.getBoundingClientRect(); drag = { w, dx: e.clientX - r.left, dy: e.clientY - r.top, width: r.width, height: r.height }; }
});
addEventListener("pointermove", e => { if (!drag) return; const { w, dx, dy, width, height } = drag; Object.assign(w.style, { left: e.clientX - dx + "px", top: Math.max(28, e.clientY - dy) + "px", right: "auto", bottom: "auto", width: width + "px", height: height + "px" }); });
addEventListener("pointerup", () => drag = null);
addEventListener("resize", () => $$(".win").forEach(w => w.removeAttribute("style")) || stack());

/* What a key combination does in the app in front. */
function pressKeys(a, field) {
  const m = a.modifiers.join("+"), k = a.key, app = front();
  if (!m) {
    if (k === "return" && field && submitField(field)) return true;
    if (app === "Calculator") { const c = { return: "=", delete: "⌫", escape: "AC", "*": "×", x: "×", "/": "÷", "-": "−" }[k] || k; if ($(`[data-key="${CSS.escape(c)}"]`)) { calc.key(c); return true; } }
    if (k === "escape") { wifiMenu(false); return true; } return false;
  }
  const c = m.replace("command", "cmd") + "+" + k;
  if (c === "cmd+w") { if (app === "Browser" && tabs.length > 1) { tabs.splice(tab, 1); tab = Math.min(tab, tabs.length - 1); back = []; fwd = []; drawBrowser(); } else closeApp(app); return true; }
  const box = field || $(".win.front textarea,.win.front input");
  if (c === "cmd+a" && box) { box.focus(); box.select(); return true; }
  if (c === "cmd+z" && box?.dataset.was !== undefined) { box.value = box.dataset.was; delete box.dataset.was; return true; }
  if (app !== "Browser") return false;
  const step = n => go(() => { tab = (tab + n + tabs.length) % tabs.length; });
  const f = { "cmd+shift+]": () => step(1), "cmd+shift+[": () => step(-1), "cmd+t": () => $("#newtab").click(), "cmd+r": () => drawBrowser(), "cmd+[": () => restore(back, fwd), "cmd+]": () => restore(fwd, back), "cmd+=": () => { zoom = Math.min(1.6, zoom + .15); }, "cmd+-": () => { zoom = Math.max(.7, zoom - .15); }, "cmd+0": () => { zoom = 1; }, "cmd+f": () => $("#shopq")?.focus() }[c];
  if (!f) return false; const r = f(); const p = $(".page"); if (p) p.style.zoom = zoom; return r !== false;
}
