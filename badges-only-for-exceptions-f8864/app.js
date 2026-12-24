const $ = (s, el = document) => el.querySelector(s);
const stage = $('.stage'), h1 = $('h1'), card = $('.card'), list = $('.list');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const day = n => new Date(2027, 0, n).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const money = n => '$' + n.toLocaleString('en-US');

const order = (name, promised, eta, items, total, delivered) => ({ name, promised, eta, items, total, delivered });
const product = (name, stock, reorder, price) => ({ name, stock, reorder, price });

// One rule per screen decides what counts as an exception.
const views = {
  orders: {
    title: 'Orders', add: 'Add order',
    rows: [
      order('Velmora Cafe', 8, 8, ['24 oat milk cartons', '6 kg espresso beans'], 312, true),
      order('Tindle Bakery', 13, 13, ['10 flour sacks'], 240),
      order('Quill Street Grocer', 14, 14, ['36 tomato tins', '12 olive oil bottles'], 418),
      order('Harrow Kiosk', 14, 19, ['8 paper cup sleeves'], 96),
      order('Fennick Deli', 17, 17, ['20 pasta packs', '15 sea salt tubs'], 185),
      order('Lumley Tea Room', 7, 7, ['30 black tea boxes'], 270, true),
    ],
    pool: [
      order('Birchgate Canteen', 20, 20, ['40 rice bags'], 520),
      order('Pellow Farm Shop', 21, 21, ['18 honey jars'], 162),
      order('Marrick Hotel', 22, 22, ['60 jam portions', '9 butter blocks'], 348),
    ],
    read(r) {
      const late = !r.delivered && r.eta > r.promised;
      return {
        sub: r.delivered ? `Delivered ${day(r.eta)}` : `Arrives ${day(r.eta)}` + (late ? `, was ${day(r.promised)}` : ''),
        badge: r.delivered ? ['Delivered', 'good'] : late ? ['Delayed', 'bad'] : ['On time', 'info'],
        exception: late,
        info: [...r.items.map(i => [i, '']), ['Total', money(r.total)]],
        edit: r.delivered ? null : { label: 'Arrival', value: day(r.eta), unit: 'day' },
      };
    },
    step(r, by) { r.eta = Math.max(9, r.eta + by); },
  },
  products: {
    title: 'Products', add: 'Add product',
    rows: [
      product('Oat milk, 1 L', 240, 60, 2.1), product('Bread flour, 25 kg', 86, 20, 24),
      product('Paper cups, 50 pack', 9, 12, 4.5), product('Tomato tins, 400 g', 512, 100, 0.9),
      product('Olive oil, 750 ml', 74, 30, 8.4), product('Black tea, 100 bags', 130, 40, 9),
    ],
    pool: [product('Wildflower honey, 340 g', 48, 12, 6.2), product('Basmati rice, 10 kg', 65, 15, 13), product('Sea salt, 1 kg', 90, 25, 1.8)],
    read(r) {
      const low = r.stock < r.reorder;
      return {
        sub: low ? `${r.stock} left, reorder at ${r.reorder}` : `${r.stock} in stock`,
        badge: low ? ['Low stock', 'bad'] : ['In stock', 'good'],
        exception: low,
        info: [['Unit price', '$' + r.price.toFixed(2)], ['Reorder at', r.reorder]],
        edit: { label: 'Stock', value: r.stock, unit: 'unit' },
      };
    },
    step(r, by) { r.stock = Math.max(0, r.stock + by); },
  },
};

let view = 'orders';
let badges = 'before'; // what the list currently follows: every row, or exceptions only

function paint(li, r) {
  const v = views[view].read(r), b = $('.badge', li);
  const show = badges === 'before' || v.exception;
  $('.name', li).textContent = r.name;
  $('.sub', li).textContent = v.sub;
  // keep the old label while a badge fades out, so nothing flashes green on the way
  if (show) { b.textContent = v.badge[0]; b.classList.remove('good', 'info', 'bad'); b.classList.add(v.badge[1]); }
  b.classList.toggle('off', !show);
  b.setAttribute('aria-hidden', !show);
  const out = $('output', li);
  if (out) out.textContent = v.edit.value;
}

function makeRow(r) {
  const v = views[view].read(r), li = document.createElement('li');
  li.className = 'row';
  li.innerHTML = `
    <button type="button" class="head" aria-expanded="false">
      <span><span class="name"></span><span class="sub"></span></span><span class="badge"></span>
    </button>
    <div class="more" inert><div>
      ${v.info.map(([k, x]) => `<div class="kv"><span>${k}</span><span>${x}</span></div>`).join('')}
      ${v.edit ? `<div class="kv edit"><span>${v.edit.label}</span><span class="step">
        <button type="button" data-by="-1" aria-label="One ${v.edit.unit} less"><svg viewBox="0 0 14 14"><path d="M2 7h10"/></svg></button>
        <output></output>
        <button type="button" data-by="1" aria-label="One ${v.edit.unit} more"><svg viewBox="0 0 14 14"><path d="M2 7h10M7 2v10"/></svg></button></span></div>` : ''}
    </div></div>`;
  li.data = r;
  paint(li, r);
  return li;
}

function toggleRow(li, open = !li.classList.contains('open')) {
  for (const o of list.children) {
    const on = o === li && open;
    o.classList.toggle('open', on);
    $('.head', o).setAttribute('aria-expanded', on);
    $('.more', o).inert = !on;
  }
}

function show(name) {
  view = name;
  const v = views[name];
  $('h2').textContent = v.title;
  $('.add').textContent = v.add;
  document.querySelectorAll('[data-view]').forEach(b =>
    b.dataset.view === name ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  list.replaceChildren(...v.rows.map(makeRow));
}

list.addEventListener('click', e => {
  const li = e.target.closest('.row'), by = e.target.closest('[data-by]');
  if (by) { views[view].step(li.data, +by.dataset.by); paint(li, li.data); }
  else if (e.target.closest('.head')) toggleRow(li);
});
$('nav').addEventListener('click', e => e.target.dataset.view && e.target.dataset.view !== view && show(e.target.dataset.view));
$('.add').addEventListener('click', () => {
  const v = views[view], r = { ...v.pool[0] };
  v.pool.push(v.pool.shift());
  v.rows.unshift(r);
  const li = makeRow(r);
  list.prepend(li);
  li.offsetHeight;
  toggleRow(li, true);
});

// The before/after morph: dim, change the badges, bring the screen back.
let run = 0;
const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms));
async function setMode(mode) {
  const me = ++run;
  document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === mode));
  stage.dataset.mode = mode;
  const after = mode === 'after';
  card.classList.add('dim');
  await wait(650); if (me !== run) return;
  if (!after) { h1.classList.remove('close'); await wait(250); if (me !== run) return; }
  h1.classList.toggle('plain', after);
  badges = mode;
  for (const li of [...list.children]) { if (li.isConnected) paint(li, li.data); await wait(70); if (me !== run) return; }
  await wait(450); if (me !== run) return;
  card.classList.remove('dim');
  h1.classList.toggle('close', after);
}
$('.switch').addEventListener('click', e => {
  const m = e.target.dataset.set;
  if (m && m !== stage.dataset.mode) setMode(m);
});

show('orders');
if (!still) {
  stage.classList.add('enter');
  document.fonts.ready.then(async () => {
    await wait(150);
    stage.classList.remove('enter');
    await wait(3200);
    if (run === 0) setMode('after');
  });
} else setMode('after');
