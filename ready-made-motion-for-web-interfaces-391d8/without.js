// The shop before the skill: every change lands in one frame.
window.WITHOUT = {
  name: 'without',
  c: { btn: '', slider: '', track: 'track', fill: 'fill', thumb: 'thumbk', tilt: '', tile: 'tile', row: 'row', clip: '', inner: 'in',
    badge: 'b', badgeDot: 'dot', days: 'plain', day: '', slots: '', pick: 'plain', po: 'o', pk: 'k', ok: 'plain', pay: 'plain',
    lab: 'lab', spin: 'spin', done: 'done', copy: 'plain', cb: 'cb', c1: 'c1', c2: 'c2', acc: 'plain', panel: 'panel', panelIn: '', chev: 'chev',
    group: '', ava: '', text: '', digits: '' },
  text(el, s) { el.textContent = s; },
  digits(el, s) { el.textContent = s; },
  press() {}, tilt() {}, avatars() {},
  paint(el, r) {
    const w = el.clientWidth;
    el.querySelector('.thumbk').style.left = (w - 32) * r + 'px';
    el.querySelector('.fill').style.width = r ? (w - 32) * r + 16 + 'px' : 0;
  },
  grab() {},
  drag(el, r, last) { this.paint(el, Math.round(r * last) / last); },
  drop(el, i, last) { this.paint(el, i / last); },
  rowIn(list, row) { list.prepend(row); },
  rowOut(row) { row.remove(); },
  badge(el, n) { el.firstChild.textContent = n; el.style.display = n ? '' : 'none'; },
  tab(bar, i) { bar.querySelectorAll('[role=tab]').forEach((t, j) => t.setAttribute('aria-selected', j === i)); },
  reveal(box, nodes) { box.replaceChildren(...nodes); },
  check(el, on) { el.dataset.state = on ? 'in' : 'out'; },
  think(el, s) { el.textContent = s; },
  stream(el, s) { el.textContent = s; },
  copied(el, on) { el.dataset.state = on ? 'copied' : 'idle'; },
};
