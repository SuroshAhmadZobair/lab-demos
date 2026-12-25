const RANGE = {
  cup: ['Grey cup and saucer', 24, [4.8, 4.2, 3.7]],
  espresso: ['Black espresso cup', 24, [3.6, 3.2, 2.8]],
  plate: ['Side plate', 24, [5.4, 4.8, 4.2]],
  bowl: ['Handled bowl', 12, [6.9, 6.2, 5.5]],
  cloth: ['Striped bread cloth', 50, [2.9, 2.5, 2.1]],
  tablecloth: ['White tablecloth', 10, [24, 21.5, 19]],
};
const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);
const eur = (v) => '€' + v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const cases = (n) => n + (n === 1 ? ' case' : ' cases');
const step = (n) => (n >= 10 ? 2 : n >= 4 ? 1 : 0);
const order = {};
let pick = 3;
const count = () => Object.values(order).reduce((a, b) => a + b, 0);

function draw() {
  const n = count(), would = n + pick, t = step(would), [, per, cup] = RANGE.cup;
  $('[data-cases]').textContent = pick;
  $('[data-less]').disabled = pick <= 1;
  $('[data-more]').disabled = pick >= 40;
  $('[data-add-hero]').textContent = 'Add ' + cases(pick);
  $('[data-hero-price]').textContent = eur(cup[t]);
  $('[data-hero-total]').textContent = eur(cup[t] * per * pick) + ' for ' + cases(pick);
  const left = [4 - would, 10 - would, 0][t];
  $('[data-nudge]').textContent = t === 2 ? 'The lowest price, on everything in the order' : (left === 1 ? 'One more case makes' : left + ' more cases make') + ' each cup ' + eur(cup[t + 1]);
  const now = step(n);
  $$('[data-price]').forEach((e) => { e.textContent = eur(RANGE[e.dataset.price][2][now]); });
  $$('[data-t]').forEach((e) => e.classList.toggle('on', +e.dataset.t === now));

  const goods = Object.entries(order).reduce((a, [k, q]) => a + q * RANGE[k][1] * RANGE[k][2][now], 0);
  const ship = goods > 400 ? 0 : 18;
  $('[data-bar]').hidden = !n;
  document.body.classList.toggle('has-order', n > 0);
  $('[data-bar-total]').textContent = eur(goods);
  $('[data-bar-note]').textContent = cases(n) + (now === 2 ? ' at the lowest price' : ', ' + (now ? 10 - n : 4 - n) + ' more to the next price');
  $('[data-empty]').hidden = n > 0;
  $('[data-sums]').hidden = $('[data-send]').hidden = !n;
  $('[data-ship]').textContent = ship ? eur(ship) : 'Free';
  $('[data-total]').textContent = eur(goods + ship);
  $('[data-lines]').innerHTML = Object.entries(order).map(([k, q]) => `<li><span>${RANGE[k][0]}</span><span class="step" role="group" aria-label="Cases of ${RANGE[k][0]}"><button type="button" data-line="${k}" data-by="-1" aria-label="One case fewer"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10"/></svg></button><output>${q}</output><button type="button" data-line="${k}" data-by="1" aria-label="One case more"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10"/></svg></button></span><span>${eur(q * RANGE[k][1] * RANGE[k][2][now])}</span></li>`).join('');
}
const change = (k, by) => { order[k] = (order[k] || 0) + by; if (order[k] <= 0) delete order[k]; $('[data-note]').textContent = ''; draw(); };

$('[data-less]').onclick = () => { pick--; draw(); };
$('[data-more]').onclick = () => { pick++; draw(); };
$('[data-add-hero]').onclick = () => { const n = pick; pick = 1; change('cup', n); };
$$('[data-add]').forEach((b) => { b.onclick = () => change(b.dataset.add, 1); });
$$('[data-open]').forEach((b) => { b.onclick = () => $('dialog').showModal(); });
$('[data-close]').onclick = () => $('dialog').close();
$('[data-send]').onclick = () => { $('[data-note]').textContent = 'Nothing was sent: this shop is not connected yet.'; };
$('[data-lines]').onclick = (e) => {
  const b = e.target.closest('[data-line]');
  if (!b) return;
  const { line, by } = b.dataset;
  change(line, +by);
  ($(`[data-line="${line}"][data-by="${by}"]`) || $('[data-close]')).focus();
};
draw();
