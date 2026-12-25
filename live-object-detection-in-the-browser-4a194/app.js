"use strict";
const $ = id => document.getElementById(id);
const view = $("view"), ctx = view.getContext("2d");

/* Assets are gzip+base64 scripts so the page also runs straight from disk. */
const waiting = {}, cache = {};
window.__asset = (name, b64) => waiting[name](b64);
function asset(name) {
  return cache[name] ??= new Promise((ok, no) => {
    waiting[name] = async b64 => {
      const bin = atob(b64), u = new Uint8Array(bin.length);
      for (let i = 0; i < u.length; i++) u[i] = bin.charCodeAt(i);
      ok(new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));
    };
    const s = document.createElement("script");
    s.src = "assets/" + name + ".js"; s.onload = () => s.remove();
    s.onerror = () => { delete cache[name]; no(new Error("Missing file: assets/" + name + ".js")); };
    document.head.append(s);
  });
}

const relaxedSimd = WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11]));

/* Workers: each holds its own LiteRT runtime. */
const pool = []; let nextId = 1, gpu = false;
function ask(w, msg, transfer) {
  return new Promise((ok, no) => { msg.id = nextId++; w.jobs.set(msg.id, [ok, no]); w.port.postMessage(msg, transfer || []); });
}
const boot = (async () => {
  try { const a = await navigator.gpu?.requestAdapter(); gpu = !!a && !(a.info?.isFallbackAdapter ?? a.isFallbackAdapter); } catch {}
  const rt = relaxedSimd ? "litert" : "litert-compat";
  const [code, yoloWasm, js, wasm] = await Promise.all([asset("worker"), asset("yolo-wasm"), asset(rt + "-js"), asset(rt + "-wasm")]);
  const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
  const cores = navigator.hardwareConcurrency || 2, n = gpu || cores < 4 ? 1 : 2;
  for (let i = 0; i < n; i++) {
    const w = { port: new Worker(url), jobs: new Map(), ready: {}, busy: false };
    w.port.onmessage = ({ data }) => { if (data.type === "fatal") { w.jobs.forEach(j => j[1](new Error(data.message))); return w.jobs.clear(); } const j = w.jobs.get(data.id); w.jobs.delete(data.id); data.type === "error" ? j[1](new Error(data.message)) : j[0](data); };
    w.port.postMessage({ type: "init", yoloWasm, litertJs: js, litertWasm: wasm });
    pool.push(w);
  }
})();
const device = {};
function ensure(w, t) {
  return w.ready[t] ??= (async () => {
    const r = await ask(w, { type: "load", task: t, device: gpu ? "auto" : "cpu", bytes: await asset("yolo26n-" + t) });
    device[t] = r.device;
  })().catch(e => { delete w.ready[t]; throw e; });
}

/* Video source */
let src = null, srcName = "", task = "", stream = null, srcToken = 0;
const say = t => { $("note").innerHTML = ""; if (t) { const s = document.createElement("span"); s.textContent = t; $("note").append(s); } };
const press = (id, v) => document.querySelectorAll(`#${id} button`).forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v));
async function playable(set) {
  const v = document.createElement("video");
  v.muted = v.loop = v.playsInline = true; set(v);
  await new Promise((ok, no) => { v.onloadeddata = ok; v.onerror = () => no(new Error("This video could not be opened.")); });
  await v.play(); return v;
}
async function setSource(name, file) {
  const token = ++srcToken, prev = srcName; press("sources", name);
  try {
    let next, st = null;
    if (name === "camera") {
      if (!navigator.mediaDevices) throw new Error("The camera is not available here.");
      try { st = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 960 }, facingMode: "environment" } }); }
      catch { throw new Error("No camera access. Allow the camera, or pick a clip."); }
      next = await playable(v => { v.srcObject = st; });
    } else if (name === "file" && file.type.startsWith("image/")) next = await createImageBitmap(file);
    else {
      const blob = file || new Blob([await asset("clip-" + name)], { type: "video/mp4" });
      next = await playable(v => { v.src = URL.createObjectURL(blob); });
    }
    if (token !== srcToken) { st?.getTracks().forEach(t => t.stop()); return; }
    if (src?.pause) { src.pause(); const u = src.src; if (u) setTimeout(() => URL.revokeObjectURL(u), 3000); }
    stream?.getTracks().forEach(t => t.stop());
    src = next; stream = st; srcName = name; say(""); 
  } catch (e) {
    if (token !== srcToken) return;
    press("sources", prev); say(e.message); setTimeout(() => token === srcToken && say(""), 3500);
  }
}
async function setTask(t) {
  task = t; press("tasks", t);
  try { await boot; await Promise.all(pool.map(w => ensure(w, t))); } catch (e) { if (task === t) { say("The model could not start on this browser."); console.error(e); } }
}

/* Frame loop: grab a frame, run it, show that same frame with its result. */
function grab() {
  const w = src.videoWidth || src.width, h = src.videoHeight || src.height;
  let sx = 0, sw = w;
  if (innerWidth < innerHeight && w > h && srcName !== "camera" && srcName !== "file") { sw = h; sx = (w - h) / 2; }
  const k = Math.min(1, 960 / Math.max(sw, h));
  return createImageBitmap(src, sx, 0, sw, h, { resizeWidth: Math.round(sw * k), resizeHeight: Math.round(h * k) });
}
let slow = 0, shown = 0, avg = 0, last = "", stamps = [];
async function run(w) {
  for (;;) {
    if (!src || src.readyState < 2 || !task || !w.ready[task]) { await new Promise(r => setTimeout(r, 30)); continue; }
    const t = task, s = src;
    try { await w.ready[t]; } catch { await new Promise(r => setTimeout(r, 1000)); continue; }
    try {
      const frame = await grab(), scale = frame.width / (view.clientWidth || frame.width), seq = nextId;
      const r = await ask(w, { type: "predict", task: t, frame, conf: 0.25, iou: 0.45,
        style: { lineWidth: 2.2 * scale, fontSize: Math.round((innerWidth > 820 ? 18 : 14) * scale), keypointRadius: 3.6 * scale } }, [frame]);
      if (device[t] === "webgpu" && r.ms > 400 && ++slow > 2) { gpu = false; slow = 0; pool.forEach(p => { p.ready = {}; ensure(p, task).catch(console.error); }); }
      if (t !== task || s !== src || seq < shown) { r.out.close(); continue; }
      shown = seq;
      if (view.width !== r.out.width || view.height !== r.out.height) { view.width = r.out.width; view.height = r.out.height; fit(); }
      ctx.drawImage(r.out, 0, 0); r.out.close(); view.dataset.live = t + ":" + srcName;
      if (last !== t) { avg = r.ms; stamps = []; last = t; }
      avg += (r.ms - avg) * .15;
      const now = performance.now(); stamps.push(now); while (now - stamps[0] > 2000) stamps.shift();
      const fps = stamps.length > 3 ? Math.round((stamps.length - 1) * 1000 / (now - stamps[0])) + " fps, " : "";
      $("speed").textContent = `${fps}${Math.round(avg)} ms on ${device[t] === "webgpu" ? "WebGPU" : "CPU"}`;
      const c = {}; r.names.forEach(n => c[n] = (c[n] || 0) + 1);
      $("seen").textContent = Object.entries(c).map(([n, k]) => k > 1 ? `${k} × ${n}` : n).join(", ") || (t === "pose" ? "No person in view" : "Nothing found");
    } catch (e) { if (s === src) { console.error(e); await new Promise(r => setTimeout(r, 300)); } }
  }
}
function fit() {
  const s = $("stage"), cs = getComputedStyle(s);
  const W = s.clientWidth - parseFloat(cs.paddingLeft) * 2, H = s.clientHeight - parseFloat(cs.paddingTop);
  const k = Math.min(W / view.width, H / view.height);
  view.style.width = view.width * k + "px"; view.style.height = view.height * k + "px";
}
addEventListener("resize", fit); fit();
$("tasks").onclick = e => e.target.dataset.v && setTask(e.target.dataset.v);
$("sources").onclick = e => { const v = e.target.dataset.v; if (v === "file") $("file").click(); else if (v) setSource(v); };
$("file").onchange = e => { const f = e.target.files[0]; if (f) setSource("file", f); e.target.value = ""; };

say("Starting…");
setSource("room").then(() => { say("Starting…"); });
setTask("segment").then(() => say(""));
boot.then(() => {
  pool.forEach(run);
  /* warm the other tasks so switching is instant */
  const idle = setInterval(() => { if (view.dataset.live) { clearInterval(idle); if (!gpu) (async () => { for (const t of ["detect", "pose"]) for (const w of pool) await ensure(w, t); })().catch(() => {}); } }, 200);
}).catch(e => { say("This browser cannot run the model."); console.error(e); });
