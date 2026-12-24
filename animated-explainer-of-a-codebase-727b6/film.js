(() => {
'use strict'
const C = {yellow: '#fbcf3d', blue: '#235ea5', navy: '#0f1f33', pale: '#eaeef4', white: '#fff', red: '#c4261d'}
const MONO = 'JBM, ui-monospace, monospace', SANS = 'Inter, system-ui, sans-serif'
const SKIN = {
  yellow: {bg: C.yellow, ink: C.navy, rail: 'rgba(15,31,51,.24)', dim: 'rgba(15,31,51,.62)'},
  pale: {bg: C.pale, ink: C.navy, rail: 'rgba(15,31,51,.22)', dim: 'rgba(15,31,51,.62)'},
  blue: {bg: C.blue, ink: C.white, rail: 'rgba(255,255,255,.24)', dim: 'rgba(255,255,255,.72)'},
}

const SCHEMAS = {
  'Agent task': {
    title: 'AgentTask', type: 'object',
    properties: {
      goal: {type: 'string'},
      mode: {$ref: '#/definitions/mode'},
      report: {anyOf: [{type: 'string', format: 'email'}, {type: 'string', format: 'uri'}]},
    },
    additionalProperties: false,
    definitions: {mode: {enum: ['ask', 'plan', 'auto']}},
  },
  'Tool call': {
    title: 'ToolCall', type: 'object',
    properties: {
      tool: {enum: ['Read', 'Edit', 'Bash']},
      wait: {$ref: '#/definitions/wait', description: 'Seconds'},
    },
    required: ['tool'],
    additionalProperties: false,
    definitions: {wait: {type: ['integer', 'number']}},
  },
  'Hook event': {
    title: 'HookEvent', type: 'object',
    properties: {
      event: {$ref: '#/definitions/event'},
      matchers: {type: 'array', items: {type: 'string'}},
      result: {anyOf: [{type: 'boolean'}, {anyOf: [{type: 'string'}, {type: 'null'}]}]},
    },
    required: ['event'],
    additionalProperties: false,
    definitions: {event: {enum: ['start', 'stop']}},
  },
  'Broken enum': {
    title: 'Permission', type: 'object',
    properties: {mode: {enum: ['ask', 'auto', 'deny'], tsEnumNames: ['Ask', 'Auto']}},
    additionalProperties: false,
  },
}

/* ---------- small helpers ---------- */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (t, a, d) => clamp((t - a) / d)
const ease = p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2)
const out = p => 1 - Math.pow(1 - p, 3)
const lerp = (a, b, p) => a + (b - a) * p
const SEP = '\u0001'
const pid = path => path.join(SEP)
const inside = (path, root) => root.length <= path.length && root.every((k, i) => path[i] === k)

/* ---------- JSON layout: short things stay on one line ---------- */
const isBox = v => v !== null && typeof v === 'object'
const scalar = v => (v === '\u21ba' ? v : JSON.stringify(v))
const OPEN = new Set(['properties', 'definitions', '$defs', 'patternProperties'])
const HUG = new Set(['anyOf', 'oneOf', 'allOf'])
function inlineText(v) {
  if (!isBox(v)) return scalar(v)
  const ks = Object.keys(v)
  if (Array.isArray(v)) return `[${v.map(inlineText).join(', ')}]`
  return ks.length ? `{ ${ks.map(k => `${JSON.stringify(k)}: ${inlineText(v[k])}`).join(', ')} }` : '{}'
}
function layoutJSON(root, max = 48) {
  const toks = []
  let line = 0, col = 0
  const put = (s, kind, path, bold) => {
    toks.push({s, kind, path, bold: !!bold, line, col, id: pid(path) + '|' + kind})
    col += s.length
  }
  const nl = depth => { line++; col = depth * 2 }
  const key = (k, path) => { put(JSON.stringify(k), 'k', path, true); put(': ', 'c', path) }
  const inline = (v, path) => {
    if (!isBox(v)) return put(scalar(v), 'v', path)
    const arr = Array.isArray(v), ks = Object.keys(v)
    put(arr ? '[' : ks.length ? '{ ' : '{', 'o', path)
    ks.forEach((k, i) => {
      const p = [...path, k]
      if (!arr) key(k, p)
      inline(v[k], p)
      if (i < ks.length - 1) put(', ', ',', p)
    })
    put(arr ? ']' : ks.length ? ' }' : '}', 'x', path)
  }
  const print = (v, path, depth) => {
    const last = path[path.length - 1], ks = isBox(v) ? Object.keys(v) : []
    const force = !path.length || (OPEN.has(last) && ks.length > 0 && !Array.isArray(v))
    if (!isBox(v) || !ks.length || (!force && col + inlineText(v).length + 1 <= max)) return inline(v, path)
    const arr = Array.isArray(v)
    if (!arr && ks.length === 1 && HUG.has(ks[0]) && path.length) {
      put('{ ', 'o', path); key(ks[0], [...path, ks[0]]); print(v[ks[0]], [...path, ks[0]], depth); put(' }', 'x', path)
      return
    }
    put(arr ? '[' : '{', 'o', path)
    ks.forEach((k, i) => {
      const p = [...path, k]
      nl(depth + 1)
      if (!arr) key(k, p)
      print(v[k], p, depth + 1)
      if (i < ks.length - 1) put(',', ',', p)
    })
    nl(depth)
    put(arr ? ']' : '}', 'x', path)
  }
  print(root, [], 0)
  return finish(toks)
}
function finish(toks) {
  return {toks, byId: new Map(toks.map(t => [t.id, t])), lines: Math.max(...toks.map(t => t.line)) + 1, cols: Math.max(...toks.map(t => t.col + t.s.length))}
}
const textOf = lay => {
  const rows = []
  for (const t of lay.toks) rows[t.line] = (rows[t.line] ?? '').padEnd(t.col) + t.s
  return rows.join('\n')
}
/** Boxes behind a set of tokens, one per run on a line */
function runs(toks) {
  const res = []
  for (const t of [...toks].sort((a, b) => a.line - b.line || a.col - b.col)) {
    const r = res[res.length - 1]
    if (r && r.line === t.line && t.col <= r.c1 + 0.01) r.c1 = Math.max(r.c1, t.col + t.s.length)
    else res.push({line: t.line, c0: t.col, c1: t.col + t.s.length})
  }
  return res
}
const valueToks = (lay, path) => lay.toks.filter(t => inside(t.path, path) && !(t.path.length === path.length && 'kc,'.includes(t.kind)))

/* ---------- what changed between two phases ---------- */
function diff(a, b, refs = []) {
  const still = [], fresh = [], fly = [], used = new Set()
  const refAt = path => refs.find(r => inside(path, r.at))
  const isValue = (t, r) => !(t.path.length === r.at.length && 'kc,'.includes(t.kind))
  for (const t of b.toks) {
    const r = refAt(t.path)
    if (r && isValue(t, r)) {
      const from = a.byId.get(pid([...r.to, ...t.path.slice(r.at.length)]) + '|' + t.kind)
      if (from) fly.push({t, from, ref: r})
      else fresh.push(t)
      continue
    }
    let from = a.byId.get(t.id)
    if (!from && t.path.includes('$defs') && !(t.kind === 'k' && t.path[t.path.length - 1] === '$defs')) {
      from = a.byId.get(pid(t.path.map(k => (k === '$defs' ? 'definitions' : k))) + '|' + t.kind)
    }
    if (from && (t.kind !== 'v' || from.s === t.s)) { still.push({t, from}); used.add(from) }
    else fresh.push(t)
  }
  return {still, fresh, fly, gone: a.toks.filter(t => !used.has(t)), marks: runs(fresh.filter(t => t.kind !== ','))}
}
function findRefs(doc) {
  const res = [], get = path => path.reduce((n, k) => (isBox(n) ? n[k] : undefined), doc)
  const walk = (v, path) => {
    if (!isBox(v)) return
    if (typeof v.$ref === 'string' && v.$ref.startsWith('#/')) {
      const to = v.$ref.slice(2).split('/').map(s => { s = s.replace(/~1/g, '/').replace(/~0/g, '~'); try { return decodeURIComponent(s) } catch { return s } })
      if (get(to) !== undefined) res.push({at: path, to})
    }
    for (const k of Object.keys(v)) walk(v[k], [...path, k])
  }
  walk(doc, [])
  return res
}

/* ---------- TypeScript text ---------- */
function layoutTS(text) {
  const chars = []
  let line = 0, col = 0
  const bold = new Set()
  for (const m of text.matchAll(/^(export (?:const )?(?:type|interface|enum))\b/gm)) for (let i = 0; i < m[1].length; i++) bold.add(m.index + i)
  ;[...text].forEach((s, i) => {
    if (s === '\n') { chars.push({s, line, col, i}); line++; col = 0 } else chars.push({s, line, col: col++, bold: bold.has(i), i})
  })
  return {chars, lines: line + 1, cols: Math.max(...text.split('\n').map(_ => _.length))}
}
/** Longest common subsequence over characters: which ones the formatter kept, added, dropped */
function diffChars(a, b) {
  const A = a.chars, B = b.chars, n = A.length, m = B.length
  let lo = 0, ea = n, eb = m
  while (lo < n && lo < m && A[lo].s === B[lo].s) lo++
  while (ea > lo && eb > lo && A[ea - 1].s === B[eb - 1].s) { ea--; eb-- }
  const pairs = new Map()
  for (let i = 0; i < lo; i++) pairs.set(i, i)
  for (let i = 0; i < n - ea; i++) pairs.set(eb + i, ea + i)
  const h = ea - lo, w = eb - lo
  if (h * w < 4e6) {
    const T = Array.from({length: h + 1}, () => new Uint16Array(w + 1))
    for (let i = h - 1; i >= 0; i--) for (let j = w - 1; j >= 0; j--) T[i][j] = A[lo + i].s === B[lo + j].s ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1])
    for (let i = 0, j = 0; i < h && j < w;) {
      if (A[lo + i].s === B[lo + j].s) pairs.set(lo + j++, lo + i++)
      else if (T[i + 1][j] >= T[i][j + 1]) i++
      else j++
    }
  }
  const kept = new Set(pairs.values())
  return {pairs, gone: A.filter((c, i) => !kept.has(i) && c.s.trim()), added: B.filter((c, i) => !pairs.has(i) && c.s.trim())}
}

/* ---------- syntax tree ---------- */
const flat = (n, depth = 0, parent = null, list = []) => { list.push({n, depth, parent: parent && parent.key}); n.kids.forEach(k => flat(k, depth + 1, n, list)); return list }
function layoutTree(root, region, both, tall) {
  const lists = both.map(r => flat(r))
  const label = Math.max(...lists.flat().map(({n}) => Math.max(n.type.length, n.name.length * 0.92)))
  const W = clamp(label * 10.2 + 26, 104, 190), H = 62
  const place = (r, down) => {
    let next = 0
    const pos = new Map(), stepLeaf = down ? W + 16 : H + 16, stepDepth = down ? 150 : W + 56
    const walk = (n, d) => {
      const at = n.kids.length ? (n.kids.map(k => walk(k, d + 1)), (pos.get(n.kids[0].key).a + pos.get(n.kids[n.kids.length - 1].key).a) / 2) : stepLeaf * next++
      pos.set(n.key, {a: at, d: d * stepDepth})
    }
    walk(r, 0)
    return {pos, across: (next - 1) * stepLeaf, deep: Math.max(...[...pos.values()].map(p => p.d))}
  }
  const size = down => { const p = place(both[0], down); return down ? [p.across + W, p.deep + H] : [p.deep + W, p.across + H] }
  const fit = down => { const [w, h] = size(down); return Math.min(1.12, region.w / w, region.h / h) }
  const down = fit(true) * (tall ? 1 : 1.35) >= fit(false), k = fit(down)
  const p = place(root, down), [w, h] = size(down)
  // keep the first tree's frame, so that only what the optimizer moved moves
  const x0 = region.x + (region.w - w * k) / 2 + (W * k) / 2, y0 = region.y + (region.h - h * k) * (V.tall ? 0.16 : 0.5) + (H * k) / 2
  const nodes = new Map()
  flat(root).forEach(({n, depth, parent}, i) => {
    const q = p.pos.get(n.key)
    nodes.set(n.key, {n, depth, parent, i, x: x0 + (down ? q.a : q.d) * k, y: y0 + (down ? q.d : q.a) * k})
  })
  return {nodes, down, k, W, H}
}

/* ---------- the film: one set of phases for one compiled schema ---------- */
const RULES_IDLE = 'nothing to simplify'
function makeFilm(r) {
  const raw = layoutJSON(r.raw), pre = layoutJSON(r.prenormalized), der = layoutJSON(r.dereferenced)
  const refs = findRefs(r.prenormalized)
  const f = {r, raw, pre, der, refs, dPre: diff(raw, pre), dDer: diff(pre, der, refs), chapters: []}
  let t = 4.7
  const add = (name, file, desc, dur, skin) => { f.chapters.push({name, file: `src/${file}.ts`, desc, start: t, end: t + dur, skin}); t += dur }
  add('prenormalizer', 'prenormalizer', 'tidies the raw document', f.dPre.fresh.length ? 2 : 1.1, 'yellow')
  add('dereferencer', 'resolver', 'inlines every $ref', refs.length ? 2.1 : 1.1, 'yellow')
  add('linker', 'linker', 'points each node to its parent', 1.6, 'yellow')
  const lineOf = path => { const p = pid(path); const k = der.toks.find(_ => pid(_.path) === p); return k ? k.line : 0 }
  const seen = new Set()
  f.arcs = r.links.map(l => [lineOf(l.from), lineOf(l.to)]).filter(([a, b]) => a !== b && !seen.has(a + '>' + b) && seen.add(a + '>' + b))
  if (r.errors.length) {
    f.bad = new Set()
    for (const e of r.errors) {
      const k = /at key "(.*?)" in file/.exec(e)?.[1]
      const hits = der.toks.filter(_ => _.kind === 'k' && _.path[_.path.length - 1] === k)
      if (!hits.length) f.bad.add(0)
      hits.forEach(_ => runs(valueToks(der, _.path)).forEach(q => f.bad.add(q.line)))
    }
    add('validator', 'validator', r.errors[0].replace(/^.*?in file ".*?": /, ''), 2.4, 'yellow')
  } else {
    f.norm = layoutJSON(r.normalized)
    f.dNorm = diff(der, f.norm)
    f.gen = layoutTS(r.generated)
    f.fmt = layoutTS(r.formatted)
    f.fin = layoutTS(r.formattedNarrow)
    f.dFmt = diffChars(f.gen, f.fmt)
    const before = flat(r.ast), after = flat(r.optimized)
    const keyNow = new Map(after.map(_ => [_.n.key, _])), idNow = new Map(after.map(_ => [_.n.id, _]))
    f.fate = new Map()
    for (const o of before) {
      const same = keyNow.get(o.n.key) ?? idNow.get(o.n.id)
      if (same) { f.fate.set(o.n.key, {to: same.n.key, stays: true}); continue }
      const home = f.fate.get(o.parent)?.to
      const twin = keyNow.get(home)?.n.kids.find(k => k.type === o.n.type && k.name === o.n.name)
      f.fate.set(o.n.key, {to: twin ? twin.key : home ?? after[0].n.key, stays: false})
    }
    f.hot = new Set([...f.fate.values()].filter(_ => !_.stays).map(_ => _.to))
    const changed = f.hot.size > 0
    add('validator', 'validator', 'rejects invalid schemas', 1.3, 'yellow')
    add('normalizer', 'normalizer', 'rewrites to one standard shape', 1.8, 'yellow')
    add('parser', 'parser', 'schema \u2192 syntax tree (AST)', 2.4, 'pale')
    add('optimizer', 'optimizer', r.rules.length ? r.rules.slice(0, 2).join('  ') : RULES_IDLE, changed ? 2.1 : 1.1, 'pale')
    add('generator', 'generator', 'AST \u2192 TypeScript source', 2.2, 'blue')
    add('formatter', 'formatter', 'runs Prettier', 1.8, 'blue')
  }
  f.length = t
  return f
}

/* ---------- drawing ---------- */
const canvas = document.getElementById('film'), g = canvas.getContext('2d')
let V, film, geo
function measure() {
  const w = innerWidth, h = innerHeight, dpr = Math.min(2, devicePixelRatio || 1)
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
  const tall = w / h < 0.95
  const u = tall ? Math.min(w / 540, h / 860) : Math.min(w / 1280, h / 640)
  V = {w: w / u, h: h / u, u, dpr, tall}
  if (tall) {
    const ox = (V.w - 540) / 2
    V.head = {x: ox + 28, y: 122, s: 44}
    V.code = {x: ox + 54, y: 232, w: 470, h: V.h - 232 - 130}
    V.ts = {x: ox + 28, y: 232, w: 484, h: V.h - 232 - 130}
    V.tree = {x: ox + 24, y: 232, w: 492, h: V.h - 232 - 130}
    V.rail = {x: ox + 28, w: 484, y: V.h - 82}
  } else {
    const ox = (V.w - 1280) / 2, oy = (V.h - 720) / 2
    V.head = {x: ox + 842, y: oy + 268, s: 52}
    V.code = {x: ox + 118, y: 44, w: 690, h: V.h - 44 - 122}
    V.ts = {x: ox + 82, y: 60, w: 720, h: V.h - 60 - 140}
    V.tree = {x: ox + 40, y: 40, w: 770, h: V.h - 40 - 130}
    V.rail = {x: ox + 40, w: 1200, y: V.h - 98}
  }
  const s = document.getElementById('scrub').style
  s.left = V.rail.x * u + 'px'; s.width = V.rail.w * u + 'px'; s.top = (V.rail.y + 12) * u - 28 + 'px'
  if (film) arrange()
}
function fitCode(cols, lines, box, max, lh = 1.5) {
  const fs = Math.min(max, box.w / (cols * 0.6), box.h / (lines * lh))
  return {x: box.x, y: box.y + (box.h - lines * fs * lh) * (V.tall ? 0.16 : 0.5), fs, lh: fs * lh, cw: fs * 0.6}
}
function arrange() {
  const f = film, all = [f.raw, f.pre, f.der, f.norm].filter(Boolean)
  const cols = Math.max(...all.map(_ => _.cols)), lines = Math.max(...all.map(_ => _.lines))
  geo = {code: fitCode(cols, lines, V.code, 21)}
  if (f.fmt) {
    geo.ts = fitCode(Math.max(f.fmt.cols, f.gen.cols), Math.max(f.fmt.lines, f.gen.lines), V.ts, V.tall ? 20 : 26, 1.6)
    if (!V.tall) geo.ts.y = Math.min(geo.ts.y, V.head.y - 60)
    const both = [f.r.ast, f.r.optimized]
    geo.t0 = layoutTree(both[0], V.tree, both, V.tall)
    geo.t1 = layoutTree(both[1], V.tree, both, V.tall)
  }
}
const font = (size, bold, fam = MONO) => { g.font = `${bold ? 700 : 400} ${size}px ${fam}` }
const alpha = (a, fn) => { if (a <= 0.004) return; const p = g.globalAlpha; g.globalAlpha = p * Math.min(1, a); fn(); g.globalAlpha = p }
function text(s, x, y, size, color, bold, fam, align = 'left') {
  font(size, bold, fam); g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y)
}
const cx = (m, col) => m.x + col * m.cw, cy = (m, line) => m.y + (line + 0.5) * m.lh
const tok = (m, t, color, line = t.line, col = t.col) => text(t.s, cx(m, col), cy(m, line), m.fs, color, t.bold)
const box = (m, r, color) => { g.fillStyle = color; g.beginPath(); g.roundRect(cx(m, r.c0) - 1.5, cy(m, r.line) - m.fs * 0.68, (r.c1 - r.c0) * m.cw + 3, m.fs * 1.36, 2); g.fill() }

function rail(skin, t, show = 1) {
  const n = 9, gap = 6, w = (V.rail.w - gap * (n - 1)) / n
  const names = ['prenormalizer', 'dereferencer', 'linker', 'validator', 'normalizer', 'parser', 'optimizer', 'generator', 'formatter']
  alpha(show, () => names.forEach((name, i) => {
    const c = film.chapters[i], x = V.rail.x + i * (w + gap), p = c ? seg(t, c.start, (c.end - c.start) * 0.92) : 0
    const now = c && t >= c.start && (t < c.end || i === film.chapters.length - 1)
    g.fillStyle = skin.rail; g.fillRect(x, V.rail.y, w, 9)
    g.fillStyle = skin.ink; g.fillRect(x, V.rail.y, w * p, 9)
    if (!V.tall) { font(16, now, SANS); text(name, x, V.rail.y + 31, 16, p > 0 ? skin.ink : skin.dim, now, SANS) }
  }))
}
function heading(c, t, skin) {
  const p = out(seg(t, c.start, 0.35)), {x, y, s} = V.head
  alpha(p, () => {
    const dy = (1 - p) * 8
    font(s, true, SANS); g.letterSpacing = '-1.4px'; text(c.name, x, y + dy, s, skin.ink, true, SANS); g.letterSpacing = '0px'
    text(c.file, x, y + s * 0.98 + dy, V.tall ? 18 : 20, skin.ink, false, MONO)
    wrap(c.desc, x, y + s * (V.tall ? 1.72 : 1.86) + dy, V.tall ? 21 : 24, V.tall ? 484 : 390, skin.ink)
  })
}
function wrap(s, x, y, size, width, color) {
  font(size, false, SANS)
  let row = '', n = 0
  for (const w of s.split(' ')) {
    if (row && g.measureText(row + ' ' + w).width > width) { text(row, x, y + n++ * size * 1.35, size, color, false, SANS); row = w } else row = row ? row + ' ' + w : w
  }
  text(row, x, y + n * size * 1.35, size, color, false, SANS)
}
const plain = (lay, m, color) => lay.toks.forEach(t => tok(m, t, color))

/** One layout becoming the next: kept text glides, new text appears on white */
function morph(d, m, t0, t, ink) {
  const move = ease(seg(t, t0 + 0.25, 0.45)), leave = 1 - seg(t, t0 + 0.1, 0.25), come = seg(t, t0 + 0.6, 0.3)
  const glow = come * (1 - seg(t, t0 + 1.55, 0.25))
  d.still.forEach(({t: b, from: a}) => tok(m, b, ink, lerp(a.line, b.line, move), lerp(a.col, b.col, move)))
  alpha(leave, () => d.gone.forEach(a => tok(m, a, ink)))
  alpha(glow, () => d.marks.forEach(r => box(m, r, C.white)))
  alpha(come, () => d.fresh.forEach(b => tok(m, b, ink)))
}
function deref(t0, t, m) {
  const f = film, d = f.dDer, ink = C.navy
  if (!f.refs.length) return plain(f.der, m, ink)
  const on = seg(t, t0, 0.25), off = 1 - seg(t, t0 + 1.8, 0.25)
  const go = ease(seg(t, t0 + 0.5, 0.65)), glide = ease(seg(t, t0 + 0.5, 0.5)), leave = 1 - seg(t, t0 + 0.5, 0.25)
  const targets = new Map(f.refs.map(r => [pid(r.to), r.to]))
  alpha(on * off, () => {
    targets.forEach(to => {
      const a = runs(valueToks(f.pre, to)), b = runs(valueToks(f.der, to))
      ;(glide < 1 ? a : b).forEach((r, i) => box(m, a.length === b.length ? {line: lerp(a[i].line, b[i].line, glide), c0: lerp(a[i].c0, b[i].c0, glide), c1: lerp(a[i].c1, b[i].c1, glide)} : r, C.white))
    })
    alpha(leave, () => f.refs.forEach(r => runs(valueToks(f.pre, r.at)).forEach(q => box(m, q, C.white))))
  })
  d.still.forEach(({t: b, from: a}) => tok(m, b, ink, lerp(a.line, b.line, glide), lerp(a.col, b.col, glide)))
  alpha(leave, () => d.gone.forEach(a => tok(m, a, ink)))
  if (go > 0) {
    const cur = d.fly.map(({t: b, from: a}) => ({...b, line: lerp(a.line, b.line, go), col: lerp(a.col, b.col, go), ref: b}))
    const groups = new Map()
    cur.forEach(c => { const k = c.ref.line + SEP + pid(f.refs.find(r => inside(c.path, r.at)).at); groups.set(k, [...(groups.get(k) ?? []), c]) })
    alpha(off, () => groups.forEach(ts => box(m, {line: ts[0].line, c0: Math.min(...ts.map(_ => _.col)), c1: Math.max(...ts.map(_ => _.col + _.s.length))}, C.white)))
    cur.forEach(c => tok(m, c, ink))
  }
  alpha(seg(t, t0 + 1.05, 0.25), () => d.fresh.forEach(b => tok(m, b, ink)))
}
function arcs(t0, t, m, fade) {
  const n = film.arcs.length, room = V.tall ? 38 : 84, x = m.x - 9
  alpha(fade, () => film.arcs.forEach(([a, b], i) => {
    const p = ease(seg(t, t0 + 0.1 + (0.5 * i) / Math.max(1, n), 0.55))
    if (p <= 0) return
    const y1 = cy(m, a) - 2, y2 = cy(m, b) + 3, bulge = Math.min(room, 12 + Math.abs(a - b) * (V.tall ? 3 : 6.4))
    const len = Math.abs(y1 - y2) + bulge * 1.6
    g.strokeStyle = C.navy; g.lineWidth = 1.8; g.setLineDash([len * p, len * 4])
    g.beginPath(); g.moveTo(x, y1); g.bezierCurveTo(x - bulge * 1.33, y1, x - bulge * 1.33, y2, x - 4, y2); g.stroke(); g.setLineDash([])
    if (p > 0.96) { g.fillStyle = C.navy; g.beginPath(); g.moveTo(x + 3, y2); g.lineTo(x - 6, y2 - 4.5); g.lineTo(x - 6, y2 + 4.5); g.fill() }
  }))
}
function ticks(t0, t, m, fade) {
  const n = film.der.lines, k = m.fs / 20
  for (let i = 0; i < n; i++) {
    const p = seg(t, t0 + 0.15 + (0.6 * i) / n, 0.18), bad = film.bad?.has(i)
    alpha(p * fade, () => {
      const x = m.x - 24 * k - (V.tall ? 4 : 6), y = cy(m, i) + (1 - p) * -5
      g.lineCap = 'butt'; g.lineWidth = 3.4 * k; g.strokeStyle = bad ? C.red : C.navy; g.beginPath()
      if (bad) { g.moveTo(x - 7 * k, y - 7 * k); g.lineTo(x + 7 * k, y + 7 * k); g.moveTo(x + 7 * k, y - 7 * k); g.lineTo(x - 7 * k, y + 7 * k) }
      else { g.moveTo(x - 8 * k, y); g.lineTo(x - 2.5 * k, y + 6 * k); g.lineTo(x + 8.5 * k, y - 7 * k) }
      g.stroke()
    })
  }
}

function sceneYellow(t) {
  const S = SKIN.yellow, m = geo.code, ch = film.chapters
  g.fillStyle = S.bg; g.fillRect(0, 0, V.w, V.h)
  const c = ch.slice(0, 5).filter(_ => _.skin === 'yellow').findLast(_ => t >= _.start) ?? ch[0]
  if (c.name === 'prenormalizer') film.dPre.fresh.length ? morph(film.dPre, m, c.start, t, S.ink) : plain(film.pre, m, S.ink)
  else if (c.name === 'dereferencer') deref(c.start, t, m)
  else if (c.name === 'linker') { plain(film.der, m, S.ink); arcs(c.start, t, m, 1) }
  else if (c.name === 'validator') {
    arcs(ch[2].start, t, m, 1 - seg(t, c.start, 0.2))
    if (film.bad) alpha(seg(t, c.start + 0.9, 0.3), () => film.bad.forEach(l => { const on = film.der.toks.filter(_ => _.line === l); runs(on).forEach(r => box(m, r, C.white)) }))
    plain(film.der, m, S.ink); ticks(c.start, t, m, 1)
  } else { ticks(ch[3].start, t, m, 1 - seg(t, c.start, 0.2)); morph(film.dNorm, m, c.start, t, S.ink) }
  heading(c, t, S)
  rail(S, t, seg(t, ch[0].start - 0.35, 0.35))
}

function treeNode(L, n, x, y, hot, scale = 1) {
  const k = L.k * scale, w = L.W * k, h = L.H * k, depth0 = L.root === n.key
  const inner = n.kids.length > 0
  const bg = depth0 ? C.navy : inner ? C.blue : C.white, ink = depth0 || inner ? C.white : C.navy
  const plate = c => { g.fillStyle = c; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, 5 * k); g.fill() }
  plate(bg)
  if (hot > 0) alpha(hot, () => plate(C.yellow))
  const col = hot > 0.5 ? C.navy : ink
  if (n.name) {
    text(n.type, x, y - 10.5 * k, 17 * k, col, true, MONO, 'center'); text(n.name, x, y + 12 * k, 15.5 * k, col, false, MONO, 'center')
  } else text(n.type, x, y + 1, 17 * k, col, true, MONO, 'center')
}
function edge(L, a, b, p) {
  if (p <= 0) return
  const hh = (L.H * L.k) / 2, hw = (L.W * L.k) / 2
  const [x1, y1, x2, y2] = L.down ? [a.x, a.y + hh, b.x, b.y - hh] : [a.x + hw, a.y, b.x - hw, b.y]
  const mid = L.down ? (y1 + y2) / 2 : (x1 + x2) / 2, len = Math.hypot(x2 - x1, y2 - y1) * 1.25
  g.strokeStyle = C.navy; g.lineWidth = 2; g.setLineDash([len * p, len * 3]); g.beginPath(); g.moveTo(x1, y1)
  L.down ? g.bezierCurveTo(x1, mid, x2, mid, x2, y2) : g.bezierCurveTo(mid, y1, mid, y2, x2, y2)
  g.stroke(); g.setLineDash([])
}
function scenePale(t) {
  const S = SKIN.pale, P = film.chapters[5], O = film.chapters[6]
  g.fillStyle = S.bg; g.fillRect(0, 0, V.w, V.h)
  const A = geo.t0, B = geo.t1
  A.root = film.r.ast.key; B.root = film.r.optimized.key
  if (t < O.start) {
    const depths = Math.max(...[...A.nodes.values()].map(_ => _.depth)) + 1, step = Math.min(0.5, 1.5 / depths), rank = new Map()
    const when = new Map()
    A.nodes.forEach((v, k) => { const i = rank.get(v.depth) ?? 0; rank.set(v.depth, i + 1); when.set(k, P.start + 0.1 + v.depth * step + Math.min(i * 0.06, 0.4)) })
    A.nodes.forEach((v, k) => v.parent && edge(A, A.nodes.get(v.parent), v, ease(seg(t, when.get(k) - 0.18, 0.35))))
    A.nodes.forEach((v, k) => { const p = out(seg(t, when.get(k) + (v.parent ? 0.1 : 0), 0.25)); alpha(p, () => treeNode(A, v.n, v.x, v.y - (1 - p) * 8, 0)) })
  } else {
    const hot = seg(t, O.start + 0.15, 0.25) * (1 - seg(t, O.start + 1.6, 0.3)), p = ease(seg(t, O.start + 0.65, 0.6))
    const now = new Map()
    A.nodes.forEach((v, k) => { const fate = film.fate.get(k), to = B.nodes.get(fate.to); now.set(k, {x: lerp(v.x, to.x, p), y: lerp(v.y, to.y, p), v, fate, to}) })
    const lineage = film.r.rules.length
    if (p >= 1 || !lineage) {
      B.nodes.forEach(v => v.parent && edge(B, B.nodes.get(v.parent), v, 1))
      B.nodes.forEach((v, k) => treeNode(B, v.n, v.x, v.y, film.hot.has(k) ? hot : 0))
    } else {
      now.forEach(q => q.v.parent && alpha(q.fate.stays ? 1 : 1 - seg(p, 0.8, 0.2), () => edge(A, now.get(q.v.parent), q, 1)))
      now.forEach(q => !q.fate.stays && treeNode(A, q.v.n, q.x, q.y, hot))
      now.forEach(q => q.fate.stays && treeNode(A, q.v.n, q.x, q.y, film.hot.has(q.fate.to) ? hot : 0))
    }
  }
  heading(t < O.start ? P : O, t, S)
  rail(S, t)
}

/** Draws characters joined into runs, so text keeps its shaping and costs little */
function chars(list, m, color) {
  let run = null
  const flush = () => run && text(run.s, cx(m, run.col), cy(m, run.line), m.fs, color, run.bold)
  for (const c of list) {
    if (c.s === '\n') continue
    if (run && run.line === c.line && Math.abs(run.col + run.s.length - c.col) < 1e-6 && run.bold === c.bold) run.s += c.s
    else { flush(); run = {...c} }
  }
  flush()
}
function sceneBlue(t) {
  const S = SKIN.blue, G = film.chapters[7], F = film.chapters[8], m = geo.ts
  g.fillStyle = S.bg; g.fillRect(0, 0, V.w, V.h)
  if (t < F.start) {
    const n = Math.floor(film.gen.chars.length * seg(t, G.start + 0.35, 1.45))
    chars(film.gen.chars.slice(0, n), m, S.ink)
  } else {
    const {pairs, gone, added} = film.dFmt, p = ease(seg(t, F.start + 0.1, 0.4)), pop = seg(t, F.start + 0.35, 0.3)
    const A = film.gen.chars, B = film.fmt.chars
    chars(B.filter((_, i) => pairs.has(i)).map(b => { const a = A[pairs.get(b.i)]; return p >= 1 ? b : {...b, line: lerp(a.line, b.line, p), col: lerp(a.col, b.col, p)} }), m, S.ink)
    alpha(1 - p, () => chars(gone, m, S.ink))
    alpha(pop, () => added.forEach(c => {
      const k = 1 + (1 - out(pop)) * 0.7, x = cx(m, c.col) + m.cw / 2, y = cy(m, c.line)
      g.fillStyle = C.yellow; g.beginPath(); g.roundRect(x - m.cw * 0.5 * k, y - m.fs * 0.68 * k, m.cw * k, m.fs * 1.36 * k, 3); g.fill()
      text(c.s, x, y, m.fs * k, C.navy, true, MONO, 'center')
    }))
  }
  heading(t < F.start ? G : F, t, S)
  rail(S, t)
}

function sceneIntro(t) {
  const lift = ease(seg(t, 1.0, 0.55)), show = seg(t, 1.45, 0.45), sweep = ease(seg(t, 2.35, 0.55)), back = ease(seg(t, 4.0, 0.7))
  const fade = 1 - seg(t, 3.8, 0.25), m1 = geo.code, open = film.fin ? sweep * (1 - back) : 0
  let m0, edgeAt, paint
  if (V.tall) {
    const s = 52, x = V.head.x - 2, mid = V.h / 2, cut = V.h * 0.6
    m0 = fitCode(film.raw.cols, film.raw.lines, {x, y: 182, w: 484, h: cut - 200}, 15)
    m0.y = 182
    edgeAt = V.h - (V.h - cut) * open
    paint = ink => {
      alpha(fade, () => {
        text('json-schema-to-', x, lerp(mid - 32, 126, lift), s, ink, true)
        text('typescript', x, lerp(mid + 32, cut + 62, lift), s, ink, true)
      })
    }
  } else {
    const s = 68, x = (V.w - 25 * s * 0.6) / 2, cut = x + 15 * s * 0.6 - 4
    const y = lerp(V.h / 2, Math.max(120, V.h * 0.25), lift)
    m0 = fitCode(film.raw.cols, film.raw.lines, {x, y: V.h * 0.25 + 66, w: cut - x - 40, h: V.h * 0.75 - 110}, 15.5)
    m0.y = V.h * 0.25 + 74
    edgeAt = V.w - (V.w - cut) * open
    paint = ink => alpha(fade, () => text('json-schema-to-typescript', x, y, s, ink, true))
  }
  const S = SKIN.yellow
  g.fillStyle = S.bg; g.fillRect(0, 0, V.w, V.h)
  paint(S.ink)
  const m = {}
  for (const k of ['x', 'y', 'fs', 'lh', 'cw']) m[k] = lerp(m0[k], m1[k], back)
  alpha(show, () => plain(film.raw, m, S.ink))
  rail(S, t, seg(t, film.chapters[0].start - 0.35, 0.35))
  if (open > 0) {
    g.save(); g.beginPath()
    V.tall ? g.rect(0, edgeAt, V.w, V.h) : g.rect(edgeAt, 0, V.w, V.h)
    g.clip(); g.fillStyle = C.blue; g.fillRect(0, 0, V.w, V.h)
    paint(C.white)
    const at = V.tall ? {x: V.head.x, y: V.h * 0.6 + 116, w: 484, h: V.h * 0.4 - 140} : {x: (V.w - 1020) / 2 + 612 + 26, y: V.h * 0.25 + 90, w: V.w / 2 - 180, h: V.h * 0.75 - 140}
    const mt = fitCode(film.fin.cols, film.fin.lines, at, 19, 1.6)
    mt.y = at.y
    alpha(fade, () => chars(film.fin.chars, mt, C.white))
    g.restore()
  }
}

const WIPE = 0.45, PACE = 1.12
function draw(t) {
  g.setTransform(V.u * V.dpr, 0, 0, V.u * V.dpr, 0, 0)
  g.globalAlpha = 1; g.textRendering = 'geometricPrecision'; g.lineCap = 'butt'
  const ch = film.chapters
  let ink = C.navy
  if (t < ch[0].start) { sceneIntro(t); if (!V.tall && film.fin && t > 2.55 && t < 4.6) ink = C.white }
  else {
    const scenes = film.r.errors.length ? [[sceneYellow, 0]] : [[sceneYellow, 0], [scenePale, ch[5].start], [sceneBlue, ch[7].start]]
    const i = scenes.findLastIndex(([, s]) => t >= s), p = i ? ease(seg(t, scenes[i][1], WIPE)) : 1
    if (p < 1) {
      scenes[i - 1][0](scenes[i][1] - 0.001)
      const x = V.w * (1 - p)
      g.save(); g.beginPath(); g.rect(x, 0, V.w, V.h); g.clip(); scenes[i][0](t); g.restore()
    } else scenes[i][0](t)
    if (i === 2 && p > 0.15) ink = C.white
  }
  document.documentElement.style.setProperty('--ink', ink)
}

/* ---------- playback ---------- */
const $ = id => document.getElementById(id)
const ICON = {play: 'M5 3l12 7-12 7z', pause: 'M4 3h4v14H4zM12 3h4v14h-4z', again: 'M10 3a7 7 0 1 0 6.7 9h-2.2A5 5 0 1 1 10 5c1.3 0 2.5.5 3.4 1.3L11 8.7h6.500V2.200l-1.700 1.700A7 7 0 0 0 10 3z'}
let time = 0, playing = false, stamp = 0, dirty = true, dragging = false
const setPlaying = on => { playing = on; stamp = 0; dirty = true }
function toggle() { if (time >= film.length) time = 0; setPlaying(!playing) }
function sync() {
  const done = time >= film.length, c = film.chapters.findLast(_ => time >= _.start)
  $('play').querySelector('path').setAttribute('d', done ? ICON.again : playing ? ICON.pause : ICON.play)
  $('play').setAttribute('aria-label', done ? 'Play again' : playing ? 'Pause' : 'Play')
  const i = c ? film.chapters.indexOf(c) : 0
  if (!dragging) $('scrub').value = c ? i + seg(time, c.start, c.end - c.start) : 0
  $('scrub').setAttribute('aria-valuetext', c ? c.name : 'start')
  document.body.dataset.phase = done ? 'end' : c ? c.name : 'intro'
}
function frame(now) {
  if (playing) {
    if (stamp) time = Math.min(film.length, time + PACE * Math.min(0.1, (now - stamp) / 1000))
    stamp = now; dirty = true
    if (time >= film.length) playing = false
  }
  if (dirty && film && $('editor').hidden) { dirty = false; draw(time); sync() }
  requestAnimationFrame(frame)
}
$('play').onclick = toggle
canvas.onclick = toggle
$('scrub').oninput = e => {
  dragging = true; setPlaying(false)
  const v = +e.target.value, i = Math.min(film.chapters.length - 1, Math.floor(v)), c = film.chapters[i]
  time = c.start + Math.min(1, v - i) * (c.end - c.start)
}
$('scrub').onchange = () => { dragging = false; dirty = true }
addEventListener('keydown', e => {
  if (!$('editor').hidden) { if (e.key === 'Escape') close(false); return }
  if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); toggle() }
})
addEventListener('resize', () => { measure(); dirty = true })

/* ---------- the schema, editable ---------- */
let ready = null, ticket = 0
const esc = s => s.replace(/[&<]/g, c => (c === '&' ? '&amp;' : '&lt;'))
function report(message) { $('out').className = 'bad'; $('out').textContent = message }
async function compile() {
  const mine = ++ticket
  let r, message
  try {
    const doc = JSON.parse($('src').value)
    if (!isBox(doc) || Array.isArray(doc)) throw new Error('A schema is a JSON object')
    r = await J2TS.run(doc)
  } catch (e) { message = String(e.message) }
  if (mine !== ticket) return
  ready = r ?? null
  $('run').disabled = !r
  if (message) return report(message)
  if (r.errors.length) return report(r.errors.map(_ => _.replace(/^.*?in file ".*?": /, '')).join('\n'))
  $('out').className = ''
  $('out').innerHTML = esc(r.formattedNarrow).replace(/^(export (?:const )?(?:type|interface|enum))\b/gm, '<b>$1</b>')
}
function pick(name) {
  $('src').value = textOf(layoutJSON(SCHEMAS[name]))
  ;[...$('chips').children].forEach(b => b.setAttribute('aria-pressed', b.textContent === name))
  return compile()
}
for (const name of Object.keys(SCHEMAS)) {
  const b = document.createElement('button')
  b.type = 'button'; b.textContent = name; b.onclick = () => pick(name)
  $('chips').append(b)
}
$('src').oninput = () => { [...$('chips').children].forEach(b => b.setAttribute('aria-pressed', false)); compile() }
function load(r) { film = makeFilm(r); arrange(); time = 0 }
function close(play) {
  $('editor').hidden = true; $('controls').hidden = false
  if (play && ready) { load(ready); setPlaying(true) }
  dirty = true
}
$('edit').onclick = () => { setPlaying(false); $('editor').hidden = false; $('src').focus({preventScroll: true}); $('src').setSelectionRange(0, 0); $('src').scrollTop = 0 }
$('run').onclick = async () => { await compile(); if (ready) close(true) }

;(async () => {
  await Promise.all(['400 20px JBM', '700 20px JBM', '400 20px Inter', '500 20px Inter', '700 20px Inter'].map(f => document.fonts.load(f).catch(() => {})))
  measure()
  await pick('Agent task')
  load(ready)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) time = film.length
  else setPlaying(true)
  window.film = {seek: t => { setPlaying(false); time = t; dirty = true }, get chapters() { return film.chapters }, get length() { return film.length }}
  requestAnimationFrame(frame)
})()
})()
