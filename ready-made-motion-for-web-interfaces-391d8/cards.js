// The shop itself. Each card is built once per side from the same markup and
// state; `fx` is the only difference. `send` runs an action on both sides.
(() => {
  const eur = (n) => '€' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
  const tick = '<svg class="line" viewBox="0 0 16 16" style="stroke-width:2"><path d="M3.5 8.5 6.5 11.5 12.5 5"/></svg>';
  const thumb = (id, bg, cls = '') => `<span class="thumb ${cls}" style="--bg:${bg}"><svg><use href="#${id}"/></svg></span>`;
  const wait = (t) => new Promise((r) => setTimeout(r, t));

  function product(fx, send) {
    const c = fx.c, STOPS = [1, 5, 10, 20, 40], PRICE = [4.8, 4.45, 3.95, 3.6, 3.15], TIER = ['Single case', 'Trade', 'Trade plus', 'Half pallet', 'Full pallet'];
    const last = STOPS.length - 1;
    let i = 0;
    const mug = (x, y, s, v) => `<ellipse cx="${x + s * .46}" cy="${y + s * .91}" rx="${s * .5}" ry="${s * .09}" fill="url(#gShade)"/><use href="#mug" x="${x}" y="${y}" width="${s}" height="${s}" style="${v}"/>`;
    const root = el(`<article class="card product">
      <div class="${c.tilt} hit"><div class="${c.tile}">
        <div class="cap"><div class="name">Stoneware mug</div><div class="sub">Case of 12</div></div>
        <svg viewBox="0 0 356 196" preserveAspectRatio="xMidYMax slice"><ellipse cx="190" cy="196" rx="240" ry="46" fill="#fff" opacity=".2"/>
          ${mug(42, 84, 92, '--body:url(#gInk);--dark:#22335a;--rim:#6d82ad;--in:#14203a')}
          ${mug(246, 78, 96, '--body:url(#gClay);--dark:#b0552f;--rim:#f7b896;--in:#7d3a1f')}
          ${mug(126, 52, 128, '')}
        </svg><div class="${fx.name === 'with' ? 't-tilt-glare' : ''}"></div>
      </div></div>
      <div class="body">
        <div class="between"><div><span class="big price ${c.digits}">${eur(PRICE[0])}</span></div><span class="tier"><span class="${c.text}">${TIER[0]}</span></span></div>
        <div class="sub">per mug</div>
        <div class="slider ${c.slider}" role="slider" tabindex="0" aria-label="Cases" aria-valuemin="1" aria-valuemax="40" aria-valuenow="1">
          <div class="${c.track}"><span class="${c.fill}"></span></div><span class="${c.thumb}"></span></div>
        <div class="stops">${STOPS.map((s) => `<span>${s}</span>`).join('')}</div>
        <div class="between push"><span class="sub"><span class="count ${c.text}">1 case, 12 mugs</span></span><span class="total ${c.digits}">${eur(57.6)}</span></div>
      </div></article>`);
    const s = root.querySelector('.slider'), q = (x) => root.querySelector(x);
    fx.tilt(q('.hit'));
    const show = (n) => {
      if (n === i) return;
      i = n;
      fx.digits(q('.price'), eur(PRICE[i]));
      fx.digits(q('.total'), eur(PRICE[i] * STOPS[i] * 12));
      fx.text(q('.tier span'), TIER[i]);
      fx.text(q('.count'), `${STOPS[i]} case${i ? 's' : ''}, ${STOPS[i] * 12} mugs`);
      s.setAttribute('aria-valuenow', STOPS[i]); s.setAttribute('aria-valuetext', STOPS[i] + ' cases');
    };
    const ratio = (e) => { const r = s.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left - 16) / (r.width - 32))); };
    let held = false;
    s.addEventListener('pointerdown', (e) => { held = true; try { s.setPointerCapture(e.pointerId); } catch {} send('grab'); send('drag', ratio(e)); });
    s.addEventListener('pointermove', (e) => held && send('drag', ratio(e)));
    const up = (e) => { if (held) { held = false; send('drop', Math.round(ratio(e) * last)); } };
    s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    s.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (d) { e.preventDefault(); e.stopPropagation(); send('drop', Math.max(0, Math.min(last, i + d))); }
    });
    return { root, layout: () => fx.paint(s, i / last), grab: () => fx.grab(s),
      drag(r) { fx.drag(s, r, last); show(Math.round(r * last)); }, drop(n) { fx.drop(s, n, last); show(n); } };
  }

  function basket(fx, send) {
    const c = fx.c;
    const ITEMS = [['mug', 'Stoneware mug', 10, 474, '#eaf1fb'], ['jar', 'Glass jar', 4, 163.2, '#fdf1e3'], ['bowl', 'Clay bowl', 6, 388.8, '#fdece5'], ['plate', 'Dinner plate', 8, 595.2, '#ebeef6'], ['linen', 'Linen napkin', 3, 97.5, '#fbeff3']];
    let open = [], next = 0, uid = 0;
    const root = el(`<article class="card">
      <div class="between"><div><div class="name" style="font-size:22px">Basket</div><div class="sub">Delivery Thursday</div></div>
        <span class="bag"><svg class="line" viewBox="0 0 20 20"><path d="M4 7h12l-.8 9.5H4.8zM7 7V5.5a3 3 0 0 1 6 0V7"/></svg><span class="${c.badge}" data-open="true"><span class="${c.badgeDot}">3</span></span></span></div>
      <div class="rows"></div>
      <div class="between sum push"><span class="sub">Total without VAT</span><span class="total ${c.digits}">€0.00</span></div>
      <button class="btn soft add ${c.btn}"><svg class="line" width="16" viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg>Add item</button></article>`);
    const list = root.querySelector('.rows');
    const make = () => {
      const [id, n, q, p, bg] = ITEMS[next++ % ITEMS.length], key = uid++;
      const row = el(`<div class="${c.row}" data-state="open"><div class="${c.clip}"><div class="${c.inner}">${thumb(id, bg)}<div class="g"><div class="amount">${n}</div><div class="sub">${q} cases</div></div><span class="amount">${eur(p)}</span><button class="x" aria-label="Remove ${n}"><svg class="line" viewBox="0 0 14 14"><path d="m3 3 8 8M11 3l-8 8"/></svg></button></div></div></div>`);
      row.classList.add('row');
      row.querySelector('.x').onclick = () => send('remove', key);
      return { key, p, row };
    };
    const sum = () => { fx.digits(root.querySelector('.total'), eur(open.reduce((a, o) => a + o.p, 0))); fx.badge(root.querySelector('.bag').lastChild, open.length); };
    for (let k = 0; k < 3; k++) { const o = make(); open.push(o); list.append(o.row); }
    root.querySelector('.total').textContent = eur(open.reduce((a, o) => a + o.p, 0));
    root.querySelector('.add').onclick = () => send('add');
    return { root,
      add() {
        const full = open.length >= 4;
        if (full) fx.rowOut(open.pop().row);
        const o = make(); open.unshift(o); fx.rowIn(list, o.row, full); sum();
      },
      remove(key) { const o = open.find((x) => x.key === key); if (!o) return; open = open.filter((x) => x !== o); fx.rowOut(o.row); sum(); } };
  }

  function delivery(fx, send) {
    const c = fx.c;
    const D = [['Monday', 11, [['08:00 – 10:00', 'Dock 2', 0], ['13:00 – 15:00', 'Dock 1', 1]]], ['Tuesday', 12, [['07:30 – 09:30', 'Dock 1', 2], ['10:00 – 12:00', 'Dock 3', 0], ['15:00 – 17:00', 'Dock 2', 3]]], ['Wednesday', 13, [['09:00 – 11:00', 'Dock 2', 1], ['14:00 – 16:00', 'Dock 1', 3]]], ['Thursday', 14, [['07:30 – 09:30', 'Dock 3', 0], ['11:00 – 13:00', 'Dock 2', 3], ['16:00 – 18:00', 'Dock 1', 2]]], ['Friday', 15, [['08:00 – 10:00', 'Dock 1', 2], ['12:00 – 14:00', 'Dock 3', 1]]]];
    const COL = [['#eaf1fe', '#3b76e8'], ['#fff0ee', '#ea6a53'], ['#e9f8ef', '#2fa866'], ['#f5edfe', '#9b5de5']];
    let day = 1, picks = {};
    const root = el(`<article class="card"><div class="big" style="font-size:36px"><span class="title ${c.text}">Tuesday</span></div><div class="sub" style="margin-top:4px"><span class="meta ${c.text}">March 12, 3 slots free</span></div>
      <div class="days ${c.days}" role="tablist">${fx.name === 'with' ? '<span class="t-tabs-pill" aria-hidden="true"></span>' : ''}${D.map((d, i) => `<button role="tab" aria-selected="${i === 1}">${d[0].slice(0, 3)}<b>${d[1]}</b></button>`).join('')}</div>
      <div class="slots ${c.slots}"></div></article>`);
    const box = root.querySelector('.slots'), bar = root.querySelector('.days');
    let live = [];
    const fill = () => {
      live = D[day][2].map(([t, w, k], i) => {
        const on = picks[day] === i;
        const w1 = el(`<div><button class="slot" style="--bg:${COL[k][0]};--c:${COL[k][1]}"><span class="g"><b>${t}</b><span class="sub">${w}</span></span><span class="pick ${c.pick}" data-state="${on ? 'b' : 'a'}"><span class="${c.po}" data-icon="a"></span><span class="${c.pk}" data-icon="b">${tick}</span></span></button></div>`);
        w1.firstChild.onclick = () => send('pick', i);
        return w1;
      });
      fx.reveal(box, live);
    };
    fill();
    bar.querySelectorAll('button').forEach((b, i) => { b.onclick = () => send('day', i); });
    return { root, layout: () => fx.tab(bar, day, false),
      day(i) { if (i === day) return; day = i; fx.tab(bar, i); fx.text(root.querySelector('.title'), D[i][0]); fx.text(root.querySelector('.meta'), `March ${D[i][1]}, ${D[i][2].length} slots free`); fill(); },
      pick(i) { picks[day] = i; live.forEach((n, j) => { n.querySelector('.pick').dataset.state = j === i ? 'b' : 'a'; }); } };
  }

  function assistant(fx, send) {
    const c = fx.c, TALK = [
      ['Reorder whatever sold out last week', ['Checking stock', 'Comparing case prices', 'Filling the basket'], 'Done. I added 10 cases of stoneware mugs and 4 of glass jars. You reach the trade price on both.'],
      ['Can it arrive before Friday?', ['Reading the calendar', 'Checking free docks', 'Holding a slot'], 'Yes. I held Thursday from 7:30 to 9:30 at dock 3. It ships with your open order.']];
    let turn = 0, busy = false;
    const root = el(`<article class="card"><div class="who"><span class="ava">MO</span><div><div class="name">Mona</div><div class="sub">Order assistant</div></div></div>
      <div class="chat"><div class="bub">What can I order for you?</div><div class="me"></div><div class="ans"></div></div>
      <div class="say"></div><button class="mic ${c.btn}" aria-label="Speak"><i>${[.35, .7, 1, .55, .3].map((s, n) => `<span style="--s:${s};--n:${n}"></span>`).join('')}</i></button><div class="glow"></div></article>`);
    const q = (x) => root.querySelector(x);
    fx.think(q('.say'), 'Tap to speak');
    q('.mic').onclick = () => send('talk');
    return { root, async talk() {
      if (busy) return; busy = true;
      const [ask, steps, reply] = TALK[turn++ % TALK.length];
      root.classList.add('live');
      fx.stream(q('.me'), ''); fx.stream(q('.ans'), '');
      fx.think(q('.say'), 'Listening', true);
      await wait(700); fx.stream(q('.me'), ask);
      await wait(1100);
      for (const s of steps) { fx.think(q('.say'), s, true); await wait(1050); }
      fx.stream(q('.ans'), reply);
      fx.think(q('.say'), 'Tap to speak');
      root.classList.remove('live');
      await wait(1200); busy = false;
    } };
  }

  function checkout(fx, send) {
    const c = fx.c; let state = 'idle';
    const root = el(`<article class="card"><div class="who" style="border:0;padding:0"><span class="ava" style="width:50px;height:50px;background:#e6f0ea;color:#22573c;font-size:15px">LN</span><div><div class="name">Lena Noor</div><div class="sub">Invoice 1042</div></div></div>
      <span class="ok ${c.ok}" data-state="out" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><path d="M15.5 24.8 21.6 31 33 18.5"/></svg></span>
      <div class="big" style="font-size:52px;margin-top:26px"><span class="amt ${c.digits}">€1,026.00</span></div><div class="sub" style="margin-top:4px;font-size:15px"><span class="due ${c.text}">Due today</span></div>
      <div class="lines"><div>Mugs, 10 cases<b>€474.00</b></div><div>Jars, 4 cases<b>€163.20</b></div><div>Bowls, 6 cases<b>€388.80</b></div></div>
      <button class="btn pay push ${c.pay}" data-state="idle"><span class="${c.lab}"><svg class="line" viewBox="0 0 18 18"><rect x="2" y="4" width="14" height="10.5" rx="2.4"/><path d="M2 7.6h14"/></svg>Pay invoice</span>
        <span class="${c.spin}"><svg class="line" viewBox="0 0 16 16" style="stroke-width:2"><path d="M8 2a6 6 0 1 1-6 6"/></svg></span><span class="${c.done}">${tick}Paid</span></button></article>`);
    const q = (x) => root.querySelector(x), b = q('.pay');
    if (fx.name === 'without') q('.spin').append('Processing');
    b.onclick = () => send('pay');
    return { root, async pay() {
      if (state === 'busy') return;
      if (state === 'done') { state = b.dataset.state = 'idle'; b.setAttribute('aria-label', 'Pay invoice'); fx.check(q('.ok'), false); fx.digits(q('.amt'), '€1,026.00'); fx.text(q('.due'), 'Due today'); return; }
      state = 'busy'; b.setAttribute('aria-busy', 'true');
      await wait(300); b.dataset.state = 'loading';
      await wait(1300); b.removeAttribute('aria-busy');
      state = b.dataset.state = 'done'; b.setAttribute('aria-label', 'Paid, start again');
      fx.check(q('.ok'), true); fx.digits(q('.amt'), '€0.00'); fx.text(q('.due'), 'Nothing left to pay');
    } };
  }

  function tracking(fx, send) {
    const c = fx.c; let t;
    const root = el(`<article class="card track-card"><div class="map"><svg viewBox="0 0 380 122" preserveAspectRatio="xMidYMid slice"><rect width="380" height="122" fill="#eef0ec"/><path d="M250 122C262 92 318 96 380 66V122z" fill="#cfe2f3"/><path d="M0 0h86v34H0zM120 60h66v40h-66z" fill="#dcebd6"/><g stroke="#fff" fill="none"><path d="M-5 50 390 24M100-5l22 135M214-5l-14 135M306-5l22 135" stroke-width="9"/><path d="M-5 92 260 78M48 40l8 90M160 40l4 90M262 30l-4 60" stroke-width="5"/></g><path d="M112 66 121 82 203 79 209 38 312 30" fill="none" stroke="#2f6fd0" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="312" cy="30" r="15" fill="#2f6fd0" opacity=".18"/><circle cx="312" cy="30" r="7" fill="#2f6fd0" stroke="#fff" stroke-width="2.5"/><circle cx="112" cy="66" r="5" fill="#fff" stroke="#2f6fd0" stroke-width="3"/></svg></div>
      <div class="date">Thu<b>14</b></div>
      <div class="head"><div class="name" style="font-size:19px">Out for delivery</div><div class="sub">07:30 – 09:30, dock 3</div></div>
      <div class="copy ${c.copy}" data-state="idle"><code>PK 4408 2716 09</code><button class="${c.cb}" aria-label="Copy tracking number"><svg class="line ${c.c1}" viewBox="0 0 16 16"><rect x="5.5" y="5.5" width="8" height="8" rx="2"/><path d="M10.5 3.2A1.7 1.7 0 0 0 9 2.5H4.2a1.7 1.7 0 0 0-1.7 1.7V9c0 .7.3 1.2.8 1.5"/></svg><svg class="line ${c.c2}" viewBox="0 0 16 16" style="stroke-width:2"><path d="M3.5 8.5 6.5 11.5 12.5 5"/></svg></button>${fx.name === 'with' ? '<div class="t-copy-tip" data-state="closed" role="status"><span>Copied</span></div>' : ''}</div>
      <div class="acc ${c.acc}" data-open="false" style="margin-top:6px"><button class="acc-head" aria-expanded="false"><span>31 cases on 1 pallet</span><span class="${c.chev}"><svg class="line" viewBox="0 0 16 16"><path d="M4 6.5L8 10.5L12 6.5"/></svg></span></button>
        <div class="${c.panel}"><div class="${c.panelIn}"><div class="its"><div class="it">Mugs<b>10</b></div><div class="it">Jars<b>4</b></div><div class="it">Bowls<b>6</b></div><div class="it">Plates<b>8</b></div><div class="it">Napkins<b>3</b></div></div></div></div></div>
      <div class="group push ${c.group}">${[['mug', '#dfeafb'], ['jar', '#fdecd8'], ['bowl', '#fce2d8'], ['plate', '#e2e7f3'], ['linen', '#f9e6ed']].map(([a, b]) => thumb(a, b, c.ava)).join('')}</div></article>`);
    const acc = root.querySelector('.acc'), cp = root.querySelector('.copy'), h = root.querySelector('.acc-head');
    fx.avatars(root.querySelector('.group'));
    h.onclick = () => send('toggle');
    cp.querySelector('button').onclick = () => { navigator.clipboard?.writeText('PK 4408 2716 09').catch(() => {}); send('copy'); };
    return { root, toggle() { const o = acc.dataset.open !== 'true'; acc.dataset.open = o; h.setAttribute('aria-expanded', o); },
      copy() { clearTimeout(t); fx.copied(cp, true); t = setTimeout(() => fx.copied(cp, false), 1500); } };
  }

  window.CARDS = [['Product', product], ['Basket', basket], ['Delivery', delivery], ['Assistant', assistant], ['Checkout', checkout], ['Tracking', tracking]];
})();
