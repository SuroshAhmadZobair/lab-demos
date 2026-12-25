/* Links the two shops: scroll position, and the marks for what sloplint reported. */
(() => {
  if (window.parent === window) return;
  const side = /\/without\//.test(location.pathname) ? 'without' : 'with';
  const root = document.documentElement;
  let quiet = 0;
  const room = () => root.scrollHeight - innerHeight;
  addEventListener('scroll', () => {
    if (performance.now() < quiet) return;
    parent.postMessage({ from: side, at: room() > 0 ? scrollY / room() : 0 }, '*');
  }, { passive: true });

  // [selector, gate, wording from the sloplint report, where the tag sits]
  const FOUND = side === 'with' ? [] : [
    ['.badge', '54', 'eyebrow before the heading'],
    ['.grad', '2b', 'gradient word', 'under right'],
    ['.hero p', '19', 'buzzword “unlock”', 'under'],
    ['.btn-ghost', '19', 'stock second action', 'under'],
    ['#features .eyebrow', '54, 67', 'eyebrow in tracked capitals'],
    ['#features .grid3', '3', 'equal icon tiles'],
    ['#products .eyebrow', '40, 54', 'contrast 4.27:1, eyebrow'],
    ['#products .btn', '39b', 'control only 35px high', 'under right'],
    ['#pricing .eyebrow', '54, 67', 'eyebrow in tracked capitals'],
    ['#pricing h2', '78', 'section head too small'],
    ['.band .wrap', '77', 'thin section'],
    ['.footer .small', '19', 'template footer line'],
  ];
  let layer = null, marked = false;
  const mark = (on) => {
    if (layer) layer.remove();
    layer = null;
    if (!on || !FOUND.length) return;
    layer = document.createElement('div');
    layer.style.cssText = 'position:absolute;inset:0 0 auto 0;height:0;z-index:9;pointer-events:none';
    for (const [sel, gate, text, spot = ''] of FOUND) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const r = el.getBoundingClientRect(), box = document.createElement('div'), tag = document.createElement('span');
      const pad = 3, left = Math.max(4, r.left - pad), wide = Math.min(root.clientWidth - 4 - left, r.width + pad * 2);
      box.style.cssText = `position:absolute;left:${left}px;top:${r.top + scrollY - pad}px;width:${wide}px;height:${r.height + pad * 2}px;border:2px solid #c2260c;box-sizing:border-box`;
      tag.textContent = `${text} (${gate})`;
      tag.style.cssText = `position:absolute;z-index:1;${/right/.test(spot) || left > root.clientWidth / 2 ? 'right' : 'left'}:-2px;${/under/.test(spot) ? 'top' : 'bottom'}:100%;background:#c2260c;color:#fff;font:600 13px/1 Inter,sans-serif;padding:4px 7px;white-space:nowrap`;
      box.append(tag);
      layer.append(box);
    }
    document.body.append(layer);
  };
  addEventListener('message', (e) => {
    if (e.source !== parent || !e.data) return;
    if ('to' in e.data) { quiet = performance.now() + 150; scrollTo({ top: e.data.to * room(), behavior: 'instant' }); }
    if ('mark' in e.data) { marked = e.data.mark; mark(marked); }
  });
  addEventListener('resize', () => mark(marked));
  addEventListener('load', () => parent.postMessage({ from: side, ready: true }, '*'));
})();
