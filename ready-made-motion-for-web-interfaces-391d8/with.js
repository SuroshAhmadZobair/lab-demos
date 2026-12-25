// The same shop after the transitions-dev skill was applied. Orchestration
// follows the snippets in each transition's reference file; durations are
// read from the CSS variables in transitions.css.
(() => {
  const ms = (name) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;
  const cssv = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const twoFrames = (f) => requestAnimationFrame(() => requestAnimationFrame(f));
  const timers = new WeakMap(), shown = new WeakMap();

  window.WITH = {
    name: 'with',
    c: { btn: 't-press', slider: 't-mslider', track: 't-mslider-track', fill: 't-mslider-fill', thumb: 't-mslider-thumb', tilt: 't-tilt', tile: 'tile t-tilt-card',
      row: 't-row', clip: 't-row-clip', inner: 't-row-inner', badge: 't-badge', badgeDot: 'dot t-badge-dot', days: 't-tabs-host', day: '', slots: 't-stagger',
      pick: 't-icon-swap', po: 'o t-icon', pk: 'k t-icon', ok: 't-success-check', pay: 't-loading-btn t-press', lab: 'lab t-loading-btn-label',
      spin: 'spin t-loading-btn-icon t-loading-btn-spin', done: 'done t-loading-btn-icon t-loading-btn-done', copy: 't-copy', cb: 't-copy-btn',
      c1: 't-copy-icon', c2: 't-copy-check', acc: 't-acc', panel: 't-acc-panel', panelIn: 't-acc-panel-inner', chev: 't-acc-chevron',
      group: 't-avatar-group', ava: 't-avatar', text: 't-text-swap', digits: 't-digit-group' },

    // text-states-swap
    text(el, next) {
      if ((shown.get(el) ?? el.textContent) === next) return;
      shown.set(el, next);
      clearTimeout(timers.get(el));
      el.classList.add('is-exit');
      timers.set(el, setTimeout(() => {
        el.textContent = next;
        el.classList.remove('is-exit');
        el.classList.add('is-enter-start');
        void el.offsetHeight;
        el.classList.remove('is-enter-start');
      }, ms('--text-swap-dur')));
    },

    // number-pop-in
    digits(group, str) {
      const current = shown.get(group) ?? group.textContent.replace(/\s+/g, '');
      if (current === str && group.childElementCount) return;
      let same = 0;
      while (same < current.length && same < str.length && current[same] === str[same]) same++;
      group.classList.remove('is-animating');
      group.replaceChildren();
      [...str].forEach((ch, i) => {
        const fresh = document.createElement('span');
        fresh.className = 't-digit';
        fresh.textContent = ch;
        if (i < same || !/\d/.test(ch)) { fresh.dataset.same = ''; group.appendChild(fresh); return; }
        const slot = document.createElement('span');
        slot.className = 't-digit-slot';
        const fromEnd = str.length - 1 - i;
        if (fromEnd === 1) slot.dataset.stagger = '1';
        else if (fromEnd === 0) slot.dataset.stagger = '2';
        const oldCh = current[current.length - (str.length - i)];
        if (oldCh && /\d/.test(oldCh)) {
          const old = document.createElement('span');
          old.className = 't-digit-old';
          old.setAttribute('aria-hidden', 'true');
          old.textContent = oldCh;
          slot.appendChild(old);
        }
        slot.appendChild(fresh);
        group.appendChild(slot);
      });
      shown.set(group, str);
      void group.offsetHeight;
      group.classList.add('is-animating');
    },

    // card-tilt
    tilt(tilt) {
      const card = tilt.querySelector('.t-tilt-card'), MAX = 14;
      const reset = () => {
        tilt.classList.remove('is-hover'); card.classList.remove('is-tilting');
        card.style.setProperty('--tilt-rx', '0deg'); card.style.setProperty('--tilt-ry', '0deg');
      };
      tilt.addEventListener('pointermove', (e) => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const r = tilt.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        tilt.classList.add('is-hover'); card.classList.add('is-tilting');
        card.style.setProperty('--tilt-ry', ((px - 0.5) * MAX).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-rx', ((0.5 - py) * MAX).toFixed(2) + 'deg');
        card.style.setProperty('--tilt-gx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--tilt-gy', (py * 100).toFixed(1) + '%');
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => tilt.addEventListener(n, (e) => { if (n !== 'pointerup' || e.pointerType !== 'mouse') reset(); }));
    },

    // magnetic-slider
    paint(el, r) {
      const w = el.clientWidth, x = (w - 32) * r;
      if (!w) return;
      el.style.setProperty('--x', x.toFixed(2) + 'px');
      el.style.setProperty('--cut', (100 - ((x + 16) / w) * 100).toFixed(2) + '%');
      el.classList.toggle('is-min', r <= 0.0005);
    },
    grab(el) { el.classList.remove('is-snapping'); el.classList.add('is-grabbed'); },
    drag(el, r) { this.paint(el, r); },
    drop(el, i, last) {
      el.classList.remove('is-grabbed'); el.classList.add('is-snapping');
      this.paint(el, i / last);
      clearTimeout(timers.get(el));
      timers.set(el, setTimeout(() => el.classList.remove('is-snapping'), ms('--mslider-snap') + 40));
    },

    // list-row-enter-and-exit
    rowIn(list, row, full) {
      // A full list folds its last row out first.
      if (full) return setTimeout(() => { if (!row.dataset.gone) this.rowIn(list, row); }, ms('--rows-exit') + ms('--rows-collapse') + 40);
      row.dataset.state = 'closed';
      row.setAttribute('data-new', '');
      list.prepend(row);
      twoFrames(() => { if (!row.dataset.gone) row.dataset.state = 'open'; });
      setTimeout(() => row.removeAttribute('data-new'), ms('--rows-flash-dur') + ms('--rows-enter'));
    },
    rowOut(row) {
      row.dataset.gone = 1;
      row.dataset.state = 'closed';
      setTimeout(() => row.remove(), ms('--rows-exit') + ms('--rows-collapse') + 40);
    },

    // notification-badge: pops again whenever the count changes
    badge(el, n) {
      el.dataset.open = 'false';
      clearTimeout(timers.get(el));
      if (n) timers.set(el, setTimeout(() => { el.firstChild.textContent = n; el.dataset.open = 'true'; }, ms('--badge-pop-close-dur')));
    },

    // tabs-sliding
    tab(bar, i, animate = true) {
      const tabs = [...bar.querySelectorAll('[role=tab]')], pill = bar.querySelector('.t-tabs-pill'), tab = tabs[i];
      tabs.forEach((t) => t.setAttribute('aria-selected', t === tab));
      const prev = pill.style.transition;
      if (!animate) pill.style.transition = 'none';
      pill.style.transform = `translateX(${tab.offsetLeft}px)`;
      pill.style.width = `${tab.offsetWidth}px`;
      if (!animate) { void pill.offsetWidth; pill.style.transition = prev; }
    },

    // texts-reveal
    reveal(box, nodes) {
      const show = () => {
        nodes.forEach((n, i) => n.classList.add('t-stagger-line', `t-stagger-line--${i + 1}`));
        box.classList.remove('is-hiding', 'is-shown');
        box.replaceChildren(...nodes);
        void box.offsetHeight;
        box.classList.add('is-shown');
      };
      clearTimeout(timers.get(box));
      if (!box.childElementCount) return show();
      box.classList.add('is-hiding'); box.classList.remove('is-shown');
      timers.set(box, setTimeout(show, 120));
    },

    // success-check
    check(el, on) {
      el.setAttribute('data-state', 'out');
      void el.offsetWidth;
      if (on) el.setAttribute('data-state', 'in');
    },

    // thinking-states: shimmer while a state holds, swap when it changes
    think(el, s, busy) {
      let box = el.querySelector('.t-think');
      if (!box) { el.innerHTML = '<span class="t-think" role="status"><span class="t-think-sizer" aria-hidden="true">.</span></span>'; box = el.firstChild; }
      box.querySelectorAll('.t-think-text').forEach((old) => {
        old.classList.add('is-exit');
        setTimeout(() => old.remove(), ms('--think-swap') + ms('--think-gap'));
      });
      const next = document.createElement('span');
      next.className = 't-think-text is-enter-start';
      next.textContent = s;
      next.setAttribute('data-text', busy ? s : '');
      box.appendChild(next);
      setTimeout(() => { void next.offsetWidth; next.classList.remove('is-enter-start'); }, ms('--think-gap'));
    },

    // streaming-text
    stream(el, s) {
      el.textContent = '';
      if (!s) return;
      const spans = s.split(' ').map((w, i) => {
        const span = document.createElement('span');
        span.className = 't-stream-w';
        span.textContent = w;
        if (i) el.append(' ');
        el.append(span);
        return span;
      });
      void el.offsetWidth;
      spans.forEach((w, n) => setTimeout(() => w.classList.add('is-in'), n * ms('--stream-gap')));
    },

    // avatar-group-hover
    avatars(root) {
      const items = [...root.querySelectorAll('.t-avatar')];
      const set = (active) => items.forEach((el, i) => {
        el.style.transitionTimingFunction = cssv(active == null ? '--avatar-ease-out' : '--avatar-ease-in');
        const d = Math.abs(i - active);
        el.style.setProperty('--shift', active == null ? '0px' : (ms('--avatar-lift') * Math.pow(ms('--avatar-falloff'), d)).toFixed(3) + 'px');
        el.style.setProperty('--scale-active', active != null && i === active ? cssv('--avatar-scale') : '1');
      });
      items.forEach((el, i) => el.addEventListener('mouseenter', () => set(i)));
      root.addEventListener('mouseleave', () => set(null));
    },

    // copy-to-clipboard
    copied(el, on) {
      el.dataset.state = on ? 'copied' : 'idle';
      const tip = el.querySelector('.t-copy-tip'), t = tip.querySelector('span');
      if (on) { t.textContent = 'Copied'; tip.style.setProperty('--tip-w', '66px'); }
      tip.dataset.state = on ? 'open' : 'closed';
    },
  };
})();
