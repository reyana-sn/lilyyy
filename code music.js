const bgm = document.getElementById('bgm');
bgm.volume = 0.6;

function startMusic() {
  if (!bgm.paused) return;
  bgm.play().catch(err => console.log('Musik gagal diputar:', err));
}

// Musik mulai di klik/sentuh pertama (syarat autoplay browser)
addEventListener('pointerdown', startMusic);

addEventListener('keydown', e => {
  startMusic();
  if (e.key === ' ') { paused = !paused; e.preventDefault(); }
});
