const motion = document.querySelector('#motion');
const plain = document.querySelector('#plain');
const play = document.querySelector('#play');
const sound = document.querySelector('#sound');
const seek = document.querySelector('#seek');
const current = document.querySelector('#current');
const chapters = Array.from(document.querySelectorAll('.chapter'));
const duration = 12;
let showingPoster = true;

function display(time) {
  seek.value = time;
  seek.style.setProperty('--progress', (time / duration * 100) + '%');
  current.value = '00:' + String(Math.floor(time)).padStart(2, '0');
  const scene = Math.min(2, Math.floor(time / 4));
  chapters.forEach((chapter, i) => {
    chapter.setAttribute('aria-current', i === scene ? 'true' : 'false');
  });
}

function syncAt(time) {
  motion.currentTime = time;
  plain.currentTime = time;
  display(time);
}

async function togglePlayback() {
  if (!motion.paused) {
    motion.pause();
    plain.pause();
    return;
  }
  if (motion.ended || showingPoster) syncAt(0);
  showingPoster = false;
  try {
    await Promise.all([motion.play(), plain.play()]);
  } catch {
    motion.pause();
    plain.pause();
  }
}

function updatePlayButton() {
  const playing = !motion.paused && !motion.ended;
  play.classList.toggle('playing', playing);
  play.setAttribute('aria-label', playing ? 'Pause both cuts' : 'Play both cuts');
}

motion.addEventListener('timeupdate', () => {
  display(motion.currentTime);
  if (!motion.paused && Math.abs(plain.currentTime - motion.currentTime) > .16) {
    plain.currentTime = motion.currentTime;
  }
});
motion.addEventListener('play', updatePlayButton);
motion.addEventListener('pause', updatePlayButton);
motion.addEventListener('ended', () => {
  plain.pause();
  updatePlayButton();
});
motion.addEventListener('loadedmetadata', () => {
  if (showingPoster && motion.currentTime === 0 && motion.paused) syncAt(1.65);
}, {once:true});
play.addEventListener('click', togglePlayback);
motion.addEventListener('click', togglePlayback);
plain.addEventListener('click', togglePlayback);
sound.addEventListener('click', () => {
  motion.muted = !motion.muted;
  sound.setAttribute('aria-pressed', String(!motion.muted));
  sound.setAttribute('aria-label', motion.muted ? 'Unmute score' : 'Mute score');
});
seek.addEventListener('input', () => {
  showingPoster = false;
  syncAt(Number(seek.value));
});
chapters.forEach(chapter => chapter.addEventListener('click', () => {
  showingPoster = false;
  motion.pause();
  plain.pause();
  syncAt(Number(chapter.dataset.seek));
}));
