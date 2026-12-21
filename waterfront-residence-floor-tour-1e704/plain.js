const $ = (selector) => document.querySelector(selector);
const still = $('.still');
const floor = $('#floor');
const sections = ['tower', 'residence', 'bath'];
const tabs = [...document.querySelectorAll('.chapter-nav button')];
let scene = 0;

function show() {
  const value = Number(floor.value);
  const label = String(value).padStart(2, '0');
  const layout = value < 10 ? 'One bedroom' : value < 20 ? 'Two bedrooms' : 'Three bedrooms';
  const aspect = value < 10 ? 'Quayside outlook' : value < 20 ? 'Marina outlook' : 'Bay panorama';
  $('#level').value = label;
  $('#layout').textContent = layout;
  $('#aspect').textContent = aspect;
  floor.style.setProperty('--fill', ((value - 4) * 5) + '%');
  floor.setAttribute('aria-valuetext', 'Level ' + label);
  const target = './media/' + sections[scene] + '.webp';
  if (still.getAttribute('src') !== target) still.src = target;
  $('.stage').dataset.scene = scene;
  $('.floor-panel').hidden = scene !== 0;
  $('.room-copy').hidden = scene === 0;
  tabs.forEach((tab, index) => {
    if (scene === index) tab.setAttribute('aria-current', 'step');
    else tab.removeAttribute('aria-current');
  });
  const bath = scene === 2;
  $('.room-eyebrow').textContent = 'Level ' + label + ' / ' + (bath ? '03' : '02');
  $('.room-copy h2').textContent = bath ? 'The bath' : 'The residence';
  $('.room-copy p').textContent = bath ? 'Travertine and oak above the bay.' : layout + ' · ' + aspect;
  $('.room-button').dataset.go = bath ? '1' : '2';
  $('.room-button').innerHTML = bath ? 'Back to residence <span aria-hidden="true">↖</span>' : 'Explore the bath <span aria-hidden="true">↗</span>';
}

floor.addEventListener('input', show);
document.addEventListener('click', (event) => {
  const choice = event.target.closest('[data-go]');
  if (!choice) return;
  scene = Number(choice.dataset.go);
  show();
});
show();

window.addEventListener('message', (event) => {
  if (event.source !== parent || event.data !== 'play-residence-entry') return;
  scene = 1;
  show();
});
