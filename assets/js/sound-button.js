// Plays the sound and shakes the page sideways in time with it. The shake is computed from
// the audio's own clock, so it starts, stalls and ends exactly when the sound does.
(function () {
  const root = document.querySelector('.sound-button');
  if (!root) return;

  const audio = root.querySelector('audio');
  const page = document.querySelector('.site-shell');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  const HUSS_START = 3.8; // seconds: the spoken intro ends and the huss huss begins
  const SWING = 0.85; // seconds for one full left-right swing (two beats)
  const DISTANCE = Math.min(40, window.innerWidth * 0.05); // pixels each way

  root.querySelector('.sound-play').addEventListener('click', () => {
    if (root.classList.contains('playing')) stop();
    else start();
  });
  root.querySelector('.sound-stop').addEventListener('click', stop);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') stop();
  });
  audio.addEventListener('playing', () => requestAnimationFrame(shake));
  audio.addEventListener('ended', stop);
  audio.addEventListener('error', stop);

  function start() {
    root.classList.add('played', 'playing');
    audio.currentTime = 0;
    audio.play().catch((err) => {
      if (err.name !== 'AbortError') stop(); // AbortError just means STOP was pressed early
    });
  }

  function stop() {
    audio.pause();
    root.classList.remove('playing');
    page.style.transform = '';
  }

  function shake() {
    if (audio.paused) return;
    const t = audio.currentTime - HUSS_START;
    if (t >= 0 && !calm.matches) {
      page.style.transform = 'translateX(' + DISTANCE * Math.sin((2 * Math.PI * t) / SWING) + 'px)';
    }
    requestAnimationFrame(shake);
  }
})();
