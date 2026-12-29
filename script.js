document.addEventListener('DOMContentLoaded', () => {
  const game = document.getElementById('game');
  const dino = document.getElementById('dino');
  const cactus = document.getElementById('cactus');
  const scoreEl = document.getElementById('score');
  const bestEl = document.getElementById('best');
  const overlay = document.getElementById('overlay');
  const overlayText = document.getElementById('overlayText');
  const restartBtn = document.getElementById('restartBtn');

  let score = 0;
  let best = Number(localStorage.getItem('dinoBestScore') || 0);
  let gameOver = false;
  let isJumping = false;

  bestEl.textContent = best;

  const jump = () => {
    if (gameOver || isJumping) return;
    isJumping = true;
    dino.classList.add('animate');
    setTimeout(() => {
      dino.classList.remove('animate');
      isJumping = false;
    }, 550);
  };

  const endGame = () => {
    gameOver = true;
    cactus.classList.remove('moving');
    if (score > best) {
      best = score;
      localStorage.setItem('dinoBestScore', String(best));
      bestEl.textContent = best;
    }
    overlayText.textContent = `Game Over! Score: ${score}`;
    overlay.hidden = false;
  };

  const startGame = () => {
    gameOver = false;
    score = 0;
    scoreEl.textContent = '0';
    overlay.hidden = true;
    cactus.classList.remove('moving');
    void cactus.offsetWidth; // Restart animation cleanly
    cactus.classList.add('moving');
  };

  document.addEventListener('keydown', (event) => {
    if (event.code === 'Space' || event.code === 'ArrowUp') {
      event.preventDefault();
      if (gameOver) startGame();
      else jump();
    }
  });

  game.addEventListener('click', (event) => {
    if (event.target === restartBtn) return;
    jump();
  });

  restartBtn.addEventListener('click', startGame);

  setInterval(() => {
    if (gameOver) return;
    score += 1;
    scoreEl.textContent = Math.floor(score / 4);

    const dinoRect = dino.getBoundingClientRect();
    const cactusRect = cactus.getBoundingClientRect();

    const paddingX = 14;
    const paddingY = 10;
    const hit =
      cactusRect.left + paddingX < dinoRect.right - paddingX &&
      cactusRect.right - paddingX > dinoRect.left + paddingX &&
      cactusRect.top + paddingY < dinoRect.bottom - paddingY &&
      cactusRect.bottom - paddingY > dinoRect.top + paddingY;

    if (hit) {
      score = Math.floor(score / 4);
      endGame();
    }
  }, 30);

  startGame();
});
