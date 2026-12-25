(() => {
  const $ = (s) => document.querySelector(s);
  const view = $('.stage>.t-carousel-view'), track = $('.t-carousel-track'), tabs = $('.part-tabs'), dotsBox = $('.t-carousel-dots'), side = $('.side-switch');
  const parts = CARDS.map(([name, make], n) => {
    const both = [];
    const send = (action, ...a) => both.forEach((card) => card[action](...a));
    both.push(make(WITHOUT, send), make(WITH, send));
    const slide = document.createElement('div'); slide.className = 't-carousel-slide';
    const pair = document.createElement('div'); pair.className = 'pair';
    [['without', 'Without'], ['with', 'With Transitions.dev']].forEach(([k, label], j) => {
      const s = document.createElement('section'); s.className = 'side ' + k;
      s.innerHTML = `<h2>${label}</h2>`; s.append(both[j].root); pair.append(s);
    });
    slide.append(pair); track.append(slide);
    slide.addEventListener('click', () => { if (n !== i && !moved) go(n); });
    const t = document.createElement('button'); t.className = 't-tab'; t.setAttribute('role', 'tab'); t.textContent = name; t.onclick = () => go(n); tabs.append(t);
    const d = document.createElement('button'); d.className = 't-carousel-dot'; d.setAttribute('aria-label', name); d.onclick = () => go(n); dotsBox.append(d);
    return { slide, pair, both };
  });
  const dots = [...dotsBox.children], N = parts.length;
  let i = 0, drag = null, moved = false;
  const step = () => parts[0].slide.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
  function go(k, animate = true) {
    i = Math.max(0, Math.min(N - 1, k));
    if (!animate) track.style.transition = 'none';
    track.style.setProperty('--x', -i * step() + 'px');
    if (!animate) { void track.offsetWidth; track.style.transition = ''; }
    parts.forEach((p, j) => { p.slide.classList.toggle('on', j === i); p.pair.inert = j !== i; });
    dots.forEach((d, j) => d.toggleAttribute('data-active', j === i));
    if (tabs.offsetWidth) WITH.tab(tabs, i, animate);
    $('.t-carousel-prev').style.opacity = i ? 1 : .4; $('.t-carousel-next').style.opacity = i < N - 1 ? 1 : .4;
  }
  $('.t-carousel-prev').onclick = () => go(i - 1);
  $('.t-carousel-next').onclick = () => go(i + 1);
  addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); });

  // Drag to page. Controls inside a card keep their own pointer.
  view.addEventListener('pointerdown', (e) => {
    moved = false;
    if (e.button || e.target.closest('button,[role=slider],.t-tilt')) return;
    drag = { x: e.clientX, t: performance.now(), dx: 0, id: e.pointerId };
  });
  view.addEventListener('pointermove', (e) => {
    if (!drag) return;
    let dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) < 6) return;
    if (!moved) { moved = true; try { view.setPointerCapture(drag.id); } catch {} track.classList.add('is-dragging'); view.classList.add('is-dragging'); }
    if ((i === 0 && dx > 0) || (i === N - 1 && dx < 0)) dx *= 0.35;
    drag.dx = dx;
    track.style.setProperty('--x', -i * step() + dx + 'px');
  });
  const end = () => {
    if (!drag) return;
    const d = drag, v = d.dx / Math.max(1, performance.now() - d.t); drag = null;
    if (!moved) return;
    track.classList.remove('is-dragging'); view.classList.remove('is-dragging');
    go(d.dx < -40 || v < -0.5 ? i + 1 : d.dx > 40 || v > 0.5 ? i - 1 : i);
  };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);

  // Phone: one card at a time, flip between the two versions.
  const layout = () => { parts.forEach((p) => p.both.forEach((c) => c.layout && c.root.offsetWidth && c.layout())); go(i, false); if (side.offsetWidth) WITH.tab(side, document.body.dataset.side === 'with' ? 1 : 0, false); };
  side.querySelectorAll('button').forEach((b, j) => { b.onclick = () => { document.body.dataset.side = b.dataset.to; layout(); WITH.tab(side, j); }; });
  document.addEventListener('touchstart', () => {}, { passive: true });
  addEventListener('resize', layout);
  layout(); document.fonts.ready.then(layout);
})();
