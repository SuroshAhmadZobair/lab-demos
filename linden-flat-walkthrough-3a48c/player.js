const video = document.querySelector('#film');
const play = document.querySelector('#play');
const centerPlay = document.querySelector('#center-play');
const videoHit = document.querySelector('#video-hit');
const seek = document.querySelector('#seek');
const sound = document.querySelector('#sound');
const cc = document.querySelector('#cc');
const caption = document.querySelector('#caption');
const plan = document.querySelector('#plan-panel');
const openPlan = document.querySelector('#open-plan');
const closePlan = document.querySelector('#close-plan');
const clock = document.querySelector('#clock');
const number = document.querySelector('#room-number');
const title = document.querySelector('#room-title');
const error = document.querySelector('.playback-error');

const positions = [[126.04, 230.61, -49.0], [125.46, 229.47, -49.02], [124.88, 228.34, -49.06], [124.29, 227.22, -49.13], [123.7, 226.12, -49.21], [123.1, 225.02, -49.31], [122.51, 223.92, -49.42], [121.91, 222.83, -49.53], [121.31, 221.74, -49.64], [120.72, 220.65, -49.74], [120.13, 219.54, -49.83], [119.54, 218.43, -49.91], [118.95, 217.31, -49.96], [118.37, 216.17, -49.99], [117.79, 215.01, -49.98], [117.22, 213.82, -49.94], [116.66, 212.62, -49.85], [116.1, 211.39, -49.72], [115.55, 210.12, -49.54], [115.01, 208.82, -49.3], [114.48, 207.49, -49.0], [113.96, 206.08, -48.58], [113.44, 204.57, -48.01], [112.93, 202.96, -47.3], [112.45, 201.27, -46.44], [111.99, 199.51, -45.46], [111.56, 197.68, -44.36], [111.17, 195.81, -43.15], [110.83, 193.91, -41.85], [110.53, 191.97, -40.47], [110.3, 190.02, -39.0], [110.1, 188.06, -37.44], [109.92, 186.08, -35.78], [109.76, 184.09, -34.03], [109.61, 182.08, -32.2], [109.47, 180.05, -30.31], [109.34, 178.02, -28.37], [109.23, 175.97, -26.4], [109.13, 173.91, -24.41], [109.03, 171.84, -22.41], [108.95, 169.77, -20.42], [108.87, 167.69, -18.45], [108.79, 165.61, -16.51], [108.73, 163.52, -14.63], [108.67, 161.43, -12.81], [108.61, 159.34, -11.06], [108.55, 157.26, -9.41], [108.5, 155.17, -7.86], [108.44, 153.09, -6.44], [108.39, 151.01, -5.15], [108.33, 148.94, -4.0], [108.29, 146.81, -3.14], [108.29, 144.58, -2.65], [108.31, 142.29, -2.49], [108.35, 139.98, -2.62], [108.4, 137.69, -3.0], [108.46, 135.46, -3.58], [108.51, 133.34, -4.31], [108.55, 131.37, -5.15], [108.58, 129.59, -6.06], [108.58, 128.03, -7.0], [108.56, 126.63, -7.99], [108.53, 125.26, -9.08], [108.5, 123.94, -10.26], [108.47, 122.65, -11.52], [108.43, 121.4, -12.84], [108.39, 120.18, -14.22], [108.35, 119.0, -15.64], [108.3, 117.85, -17.08], [108.25, 116.74, -18.54], [108.21, 115.65, -20.0], [108.16, 114.59, -21.45], [108.11, 113.56, -22.88], [108.07, 112.56, -24.27], [108.02, 111.58, -25.62], [107.98, 110.62, -26.91], [107.95, 109.68, -28.12], [107.91, 108.77, -29.25], [107.88, 107.88, -30.28], [107.86, 107.0, -31.2], [107.84, 106.14, -32.0], [107.82, 105.36, -32.69], [107.8, 104.73, -33.28], [107.78, 104.21, -33.72], [107.77, 103.8, -33.97], [107.77, 103.47, -33.98], [107.79, 103.21, -33.71], [107.82, 103.0, -33.12], [107.88, 102.81, -32.17], [107.97, 102.63, -30.81], [108.08, 102.45, -29.0], [108.2, 102.28, -26.61], [108.3, 102.15, -23.61], [108.39, 102.07, -20.11], [108.49, 102.03, -16.22], [108.63, 102.02, -12.06], [108.83, 102.03, -7.74], [109.1, 102.06, -3.36], [109.46, 102.1, 0.97], [109.94, 102.15, 5.12], [110.54, 102.2, 9.0], [111.23, 102.26, 12.74], [111.93, 102.32, 16.56], [112.65, 102.39, 20.43], [113.38, 102.46, 24.36], [114.13, 102.54, 28.31], [114.91, 102.63, 32.29], [115.7, 102.72, 36.26], [116.51, 102.81, 40.23], [117.35, 102.9, 44.18], [118.21, 103.0, 48.08], [119.1, 103.1, 51.94], [120.02, 103.2, 55.73], [120.96, 103.3, 59.44], [121.94, 103.4, 63.05], [122.94, 103.49, 66.56], [123.98, 103.59, 69.95], [125.06, 103.68, 73.2], [126.17, 103.77, 76.3], [127.32, 103.85, 79.24], [128.5, 103.92, 82.0], [129.83, 103.99, 84.41], [131.38, 104.06, 86.33], [133.11, 104.12, 87.81], [134.98, 104.17, 88.88], [136.94, 104.22, 89.58], [138.96, 104.26, 89.96], [140.98, 104.3, 90.05], [142.98, 104.34, 89.89], [144.9, 104.38, 89.53], [146.71, 104.42, 89.0], [148.48, 104.47, 88.24], [150.3, 104.54, 87.18], [152.14, 104.62, 85.84], [153.97, 104.71, 84.23], [155.77, 104.78, 82.37], [157.5, 104.84, 80.29], [159.14, 104.86, 77.99], [160.65, 104.85, 75.5], [162.01, 104.78, 72.83], [163.19, 104.66, 70.0], [164.25, 104.52, 67.0], [165.27, 104.42, 63.82], [166.26, 104.33, 60.48], [167.22, 104.26, 57.0], [168.15, 104.2, 53.41], [169.05, 104.14, 49.73], [169.93, 104.08, 45.98], [170.77, 104.01, 42.19], [171.58, 103.92, 38.39], [172.37, 103.8, 34.58], [173.13, 103.65, 30.81], [173.87, 103.47, 27.09], [174.58, 103.23, 23.44], [175.27, 102.95, 19.89], [175.93, 102.6, 16.47], [176.58, 102.19, 13.19], [177.2, 101.71, 10.08], [177.79, 101.14, 7.16], [178.37, 100.49, 4.46], [178.93, 99.74, 2.0], [179.4, 98.68, 0.05], [179.7, 97.16, -1.21], [179.88, 95.28, -1.88], [179.96, 93.15, -2.1], [179.96, 90.87, -1.96], [179.9, 88.53, -1.58], [179.82, 86.26, -1.09], [179.74, 84.14, -0.58], [179.68, 82.29, -0.18], [179.67, 80.8, -0.0], [179.69, 79.54, 0.04], [179.71, 78.31, 0.1], [179.72, 77.11, 0.18], [179.73, 75.93, 0.27], [179.73, 74.78, 0.38], [179.73, 73.66, 0.49], [179.73, 72.58, 0.63], [179.73, 71.52, 0.77], [179.72, 70.5, 0.92], [179.71, 69.5, 1.08], [179.7, 68.55, 1.25], [179.69, 67.63, 1.43], [179.68, 66.74, 1.62], [179.68, 65.89, 1.81], [179.67, 65.08, 2.0], [179.66, 64.31, 2.2], [179.66, 63.57, 2.4], [179.66, 62.88, 2.6], [179.66, 62.22, 2.8], [179.67, 61.61, 3.0], [179.68, 61.05, 3.21], [179.68, 60.58, 3.43], [179.69, 60.21, 3.67], [179.7, 59.98, 3.93], [179.71, 59.92, 4.21], [179.73, 60.05, 4.51], [179.76, 60.41, 4.84], [179.8, 61.01, 5.2], [179.85, 61.9, 5.58], [179.92, 63.09, 6.0], [179.97, 64.53, 6.41], [179.99, 66.13, 6.78], [179.99, 67.88, 7.11], [179.96, 69.75, 7.42], [179.92, 71.73, 7.71], [179.88, 73.81, 7.99], [179.83, 75.95, 8.28], [179.78, 78.15, 8.57], [179.75, 80.38, 8.89], [179.73, 82.64, 9.23], [179.74, 84.89, 9.6], [179.77, 87.12, 10.02], [179.85, 89.32, 10.49], [179.96, 91.47, 11.03], [180.12, 93.54, 11.63], [180.34, 95.53, 12.31], [180.62, 97.4, 13.08], [180.97, 99.15, 13.95], [181.38, 100.76, 14.92], [181.88, 102.2, 16.0], [182.48, 103.48, 17.37], [183.18, 104.6, 19.15], [183.99, 105.59, 21.27], [184.88, 106.44, 23.64], [185.87, 107.18, 26.21], [186.93, 107.8, 28.88], [188.06, 108.34, 31.6], [189.26, 108.79, 34.29], [190.51, 109.17, 36.87], [191.82, 109.49, 39.27], [193.16, 109.75, 41.42], [194.55, 109.99, 43.24], [195.97, 110.19, 44.66], [197.4, 110.38, 45.6], [198.86, 110.57, 46.0], [200.4, 110.76, 45.83], [202.08, 110.95, 45.18], [203.87, 111.12, 44.09], [205.76, 111.27, 42.63], [207.72, 111.38, 40.85], [209.73, 111.44, 38.82], [211.75, 111.44, 36.6], [213.76, 111.37, 34.25], [215.75, 111.21, 31.82], [217.68, 110.96, 29.37], [219.54, 110.6, 26.97], [221.29, 110.12, 24.67], [222.91, 109.51, 22.54], [224.38, 108.76, 20.63], [225.67, 107.86, 19.0], [226.81, 106.74, 17.54], [227.84, 105.38, 16.09], [228.76, 103.8, 14.66], [229.59, 102.05, 13.25], [230.33, 100.16, 11.89], [230.99, 98.16, 10.57], [231.58, 96.09, 9.3], [232.11, 93.98, 8.09], [232.59, 91.87, 6.95], [233.02, 89.78, 5.89], [233.41, 87.77, 4.91], [233.77, 85.85, 4.02], [234.12, 84.07, 3.24], [234.45, 82.46, 2.56], [234.77, 81.05, 2.0], [235.07, 79.76, 1.62], [235.31, 78.5, 1.46], [235.49, 77.28, 1.48], [235.63, 76.1, 1.65], [235.73, 74.98, 1.94], [235.78, 73.92, 2.32], [235.81, 72.94, 2.74], [235.81, 72.04, 3.18], [235.79, 71.24, 3.61], [235.75, 70.55, 3.99], [235.7, 69.97, 4.29], [235.65, 69.51, 4.47], [235.6, 69.19, 4.51], [235.55, 69.01, 4.36], [235.51, 68.99, 4.0], [235.47, 69.26, 3.48], [235.4, 69.92, 2.84], [235.3, 70.9, 2.07], [235.17, 72.16, 1.12], [235.03, 73.65, -0.04], [234.86, 75.3, -1.43], [234.68, 77.07, -3.09], [234.48, 78.9, -5.05], [234.26, 80.73, -7.34], [234.04, 82.52, -10.0], [233.82, 84.42, -13.07], [233.64, 86.58, -16.55], [233.47, 88.91, -20.39], [233.28, 91.35, -24.54], [233.07, 93.82, -28.94], [232.8, 96.24, -33.54], [232.47, 98.54, -38.3], [232.04, 100.64, -43.17], [231.5, 102.46, -48.08], [230.84, 103.92, -53.0], [230.03, 105.01, -58.06], [229.09, 105.79, -63.4], [228.04, 106.31, -68.96], [226.91, 106.63, -74.65], [225.7, 106.82, -80.42], [224.44, 106.94, -86.2], [223.15, 107.04, -91.92], [221.84, 107.19, -97.5], [220.55, 107.44, -102.88], [219.28, 107.86, -108.0], [217.99, 108.37, -112.98], [216.63, 108.87, -118.0], [215.22, 109.35, -123.03], [213.77, 109.84, -128.05], [212.3, 110.33, -133.04], [210.83, 110.83, -137.99], [209.35, 111.35, -142.87], [207.9, 111.89, -147.66], [206.49, 112.47, -152.34], [205.12, 113.08, -156.89], [203.83, 113.74, -161.29], [202.61, 114.45, -165.52], [201.49, 115.22, -169.57], [200.48, 116.06, -173.4], [199.6, 116.96, -177.0], [198.97, 118.03, 179.79], [198.68, 119.32, 177.06], [198.64, 120.78, 174.75], [198.78, 122.35, 172.8], [199.02, 124.0, 171.15], [199.27, 125.66, 169.72], [199.46, 127.28, 168.46], [199.5, 128.83, 167.29], [199.33, 130.24, 166.16], [198.86, 131.48, 165.0], [198.18, 132.6, 163.8], [197.43, 133.72, 162.62], [196.62, 134.83, 161.44], [195.76, 135.94, 160.28], [194.85, 137.04, 159.15], [193.91, 138.12, 158.03], [192.93, 139.19, 156.95], [191.92, 140.25, 155.89], [190.9, 141.28, 154.87], [189.86, 142.29, 153.89], [188.81, 143.28, 152.95], [187.77, 144.24, 152.06], [186.73, 145.17, 151.21], [185.7, 146.07, 150.42], [184.69, 146.94, 149.69], [183.71, 147.76, 149.01], [182.76, 148.55, 148.41], [181.84, 149.3, 147.86], [180.98, 150.01, 147.39], [180.16, 150.66, 147.0], [179.38, 151.28, 146.68], [178.62, 151.85, 146.42], [177.88, 152.39, 146.23], [177.15, 152.89, 146.09], [176.44, 153.37, 146.01], [175.74, 153.81, 145.97], [175.05, 154.23, 145.98], [174.37, 154.62, 146.03], [173.7, 154.99, 146.11], [173.05, 155.34, 146.23], [172.39, 155.67, 146.38], [171.75, 156.0, 146.55], [171.11, 156.3, 146.74], [170.47, 156.6, 146.94], [169.84, 156.9, 147.15], [169.21, 157.19, 147.38], [168.58, 157.47, 147.6], [167.95, 157.76, 147.83], [167.32, 158.05, 148.04], [166.69, 158.35, 148.25], [166.05, 158.66, 148.45], [165.4, 158.97, 148.62], [164.75, 159.3, 148.78], [164.1, 159.65, 148.9], [163.43, 160.01, 149.0]];
const rooms = [{"title": "Living room", "start": 0}, {"title": "Kitchen", "start": 4.4}, {"title": "Hallway", "start": 10.8}, {"title": "Bathroom", "start": 15.6}, {"title": "Walk-in closet", "start": 22.55}, {"title": "Bedroom", "start": 30.65}];
const cues = [[0.18, 4.2, "Sunlight falls across the round walnut table and the linen sofa."], [4.42, 7.47, "A wide doorway leads straight into the kitchen."], [7.67, 9.96, "Olive cabinets run beneath the window."], [10.82, 12.39, "Turn right into the hall."], [12.72, 14.86, "A patterned runner connects the rooms."], [15.7, 18.47, "On the left, the tub sits under its own window."], [18.85, 20.67, "Brass frames the round mirror."], [22.56, 25.17, "The next door opens into a walk-in closet."], [25.64, 29.12, "Open shelves keep folded linens within easy reach."], [30.72, 32.37, "Across the hall is the bedroom."], [32.63, 37.36, "Two framed prints hang above the bed. A green throw picks up the color of the trees."]];
const icons = {
  play: '<path fill="currentColor" stroke="none" d="M7 4.5v15L20 12z"/>',
  pause: '<path d="M9 5v14m6-14v14" stroke-width="2.6"/>',
  volume: '<path d="M3 9h4l5-4v14l-5-4H3zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',
  muted: '<path d="M3 9h4l5-4v14l-5-4H3zm12 0 6 6m0-6-6 6"/>'
};

let activeRoom = -1;
let captionsOn = false;
let resumeOnClose = false;
let animationFrame = 0;

function icon(button, name) {
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[name] + '</svg>';
}

function formatTime(seconds) {
  const whole = Math.floor(seconds);
  return Math.floor(whole / 60) + ':' + String(whole % 60).padStart(2, '0');
}

function syncProgress() {
  const time = video.currentTime;
  const duration = Number.isFinite(video.duration) ? video.duration : 38;
  const index = rooms.reduce((current, room, i) => time >= room.start ? i : current, 0);
  const [x,y,heading] = positions[Math.min(380,Math.round(time*10))];
  document.getElementById('position').setAttribute('transform', `translate(${x} ${y}) rotate(${heading})`);
  const room = rooms[index];
  if (index !== activeRoom) {
    activeRoom = index;
    number.textContent = 'Room 0' + (index + 1) + ' / 06';
    title.textContent = room.title;
    document.querySelectorAll('[data-room]').forEach((item) => {
      const current = Number(item.dataset.room) === index;
      item.classList.toggle('current', current);
      if (item.matches('button')) {
        if (current) item.setAttribute('aria-current', 'true');
        else item.removeAttribute('aria-current');
      }
    });
  }
  seek.max = duration;
  seek.value = time;
  seek.style.setProperty('--progress', (time / duration * 100) + '%');
  clock.textContent = formatTime(time) + ' / ' + formatTime(duration);
  const cue = captionsOn && cues.find(([from, to]) => time >= from && time < to);
  caption.hidden = !cue;
  if (cue && caption.textContent !== cue[2]) caption.textContent = cue[2];
}

function trackProgress() {
  syncProgress();
  if (!video.paused && !video.ended) animationFrame = requestAnimationFrame(trackProgress);
}

function syncPlayback() {
  const playing = !video.paused && !video.ended;
  icon(play, playing ? 'pause' : 'play');
  play.setAttribute('aria-label', playing ? 'Pause' : video.ended ? 'Replay' : 'Play');
  videoHit.setAttribute('aria-label', playing ? 'Pause walkthrough' : 'Play walkthrough');
  centerPlay.hidden = playing;
  centerPlay.setAttribute('aria-label', video.ended ? 'Replay walkthrough' : 'Play walkthrough');
  cancelAnimationFrame(animationFrame);
  trackProgress();
}

function start() {
  return video.play().catch(() => {
    if (video.error) error.hidden = false;
  });
}

function togglePlayback() {
  if (video.paused || video.ended) start();
  else video.pause();
}

function setPlanOpen(open) {
  plan.classList.toggle('open', open);
  openPlan.setAttribute('aria-expanded', String(open));
  if (open) closePlan.focus();
  else openPlan.focus();
}

function chooseRoom(index) {
  video.currentTime = rooms[index].start;
  syncProgress();
  if (plan.classList.contains('open')) setPlanOpen(false);
  start();
}

[videoHit, centerPlay, play].forEach((button) => button.addEventListener('click', togglePlayback));
['play', 'pause', 'ended'].forEach((event) => video.addEventListener(event, syncPlayback));
['loadedmetadata', 'seeking', 'seeked', 'timeupdate'].forEach((event) => video.addEventListener(event, syncProgress));
video.addEventListener('error', () => { error.hidden = false; });
seek.addEventListener('input', () => {
  video.currentTime = Number(seek.value);
  syncProgress();
});

function syncSound() {
  icon(sound, video.muted ? 'muted' : 'volume');
  sound.setAttribute('aria-pressed', String(video.muted));
  sound.setAttribute('aria-label', video.muted ? 'Unmute' : 'Mute');
}

sound.addEventListener('click', () => { video.muted = !video.muted; });
video.addEventListener('volumechange', syncSound);
cc.addEventListener('click', () => {
  captionsOn = !captionsOn;
  cc.setAttribute('aria-pressed', String(captionsOn));
  syncProgress();
});
plan.addEventListener('click', (event) => {
  const marker = event.target.closest('[data-room]');
  if (marker) chooseRoom(Number(marker.dataset.room));
});
openPlan.addEventListener('click', () => {
  resumeOnClose = !video.paused;
  video.pause();
  setPlanOpen(true);
});
closePlan.addEventListener('click', () => {
  setPlanOpen(false);
  if (resumeOnClose) start();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && plan.classList.contains('open')) closePlan.click();
});
matchMedia('(max-width:729px)').addEventListener('change', (event) => {
  if (!event.matches && plan.classList.contains('open')) {
    plan.classList.remove('open');
    openPlan.setAttribute('aria-expanded', 'false');
    if (resumeOnClose) start();
  }
});
syncSound();
syncPlayback();

// Local file origins cannot reliably download sibling files via <a download>.
const save = document.querySelector('.download');
if (location.protocol === 'file:') {
  save.addEventListener('click', event => {
    if (save.href.startsWith('blob:')) return;
    event.preventDefault();
    if (save.getAttribute('aria-busy')) return;
    save.setAttribute('aria-busy','true');
    const script = document.createElement('script');
    script.src = './save.js';
    script.onload = () => {
      save.href = window.localFilm;
      save.removeAttribute('aria-busy');
      save.click();
      script.remove();
    };
    script.onerror = () => {
      save.removeAttribute('aria-busy');
      window.open(save.href, '_blank');
    };
    document.head.appendChild(script);
  });
}
