(() => {
  const stage = document.querySelector('#stage');
  const readout = document.querySelector('#read');
  const slider = document.querySelector('#spread');
  const play = document.querySelector('#play');
  const layers = [...document.querySelectorAll('[data-layer]')];

  window.hairline = (figure) => {
    HL.inject(document);
    stage.setAttribute('data-hairline', figure.name);
    stage.setAttribute('role', 'img');
    stage.setAttribute('aria-label', figure.means);
    const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
    const read = {
      set textContent(value) {
        const active = value !== 'rest';
        readout.value = active ? value : 'Explore layers';
        readout.toggleAttribute('data-active', active);
        layers.forEach((button) => {
          button.setAttribute('aria-pressed', String(active && button.textContent.trim() === value));
        });
      }
    };
    const [low, mid, high] = figure.range;
    const spread = () => {
      const percent = Number(slider.value);
      return percent <= 50
        ? HL.lerp(low, mid, percent / 50)
        : HL.lerp(mid, high, (percent - 50) / 50);
    };
    const instance = figure.mount({ stage, svg, read }, spread());
    slider.addEventListener('input', () => instance.set(spread()));

    let playing = null;
    function leave() {
      stage.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
    }

    function stop() {
      if (!playing) return;
      playing.stop();
      playing = null;
      play.setAttribute('aria-pressed', 'false');
      play.querySelector('span').textContent = 'Play';
    }

    play.addEventListener('click', () => {
      if (playing) {
        stop();
        return;
      }
      leave();
      playing = HL.tour(stage, figure.tour);
      play.setAttribute('aria-pressed', 'true');
      play.querySelector('span').textContent = 'Pause';
    });

    layers.forEach((button, index) => {
      button.addEventListener('click', () => {
        stop();
        if (button.getAttribute('aria-pressed') === 'true') {
          leave();
          return;
        }
        const [x, y] = figure.tour[index];
        const rect = stage.getBoundingClientRect();
        stage.dispatchEvent(new PointerEvent('pointermove', {
          pointerType: 'mouse',
          clientX: rect.left + rect.width * x / 400,
          clientY: rect.top + rect.height * y / 320
        }));
      });
    });

    stage.addEventListener('pointerdown', stop);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        stop();
        leave();
      }
    });
  };
})();
