/* ================================================
   CRACKCODE ARCADE — Main Script
   ================================================
   - Game registry (add new games here)
   - Dynamic card rendering
   - Background particle system
   ================================================ */

// GAME REGISTRY
// To add a new game, just push a new entry here.
// Set `comingSoon: true` to show it as a dimmed preview.

const GAMES = [
  {
    id: 'binary-blitz',
    title: 'Binary Blitz',
    emoji: '⚡',
    accent: 'cyan',          // cyan | green | magenta | yellow | red
    tagLabel: 'Number Systems',
    tagColor: 'cyan',
    thumbClass: 'binary',    // maps to .card__thumb-bg--{value}
    description:
      'Convert between binary, decimal and hex under time pressure. Build streaks for score multipliers and climb the leaderboard.',
    features: ['DEC ↔ BIN ↔ HEX', '4 Difficulties', 'Streak System', 'Keyboard Controls'],
    url: './binary-blitz/dist/index.html',
    comingSoon: false,
  },
  {
    id: 'code-defense',
    title: 'Code Defense',
    emoji: '🛡️',
    accent: 'green',
    tagLabel: 'Tower Defense',
    tagColor: 'green',
    thumbClass: 'defense',
    description:
      'Defend your server from marching bugs by answering programming questions. Survive wave after wave of increasingly tough enemies.',
    features: ['50+ Questions', 'Wave System', '4 Bug Types', 'Multiple Categories'],
    url: './code-defense/dist/index.html',
    comingSoon: false,
  },

  {
    id: 'wordhunt',
    title: 'WordHunt',
    emoji: '🔍',
    accent: 'magenta',
    tagLabel: 'Word Matching',
    tagColor: 'magenta',
    thumbClass: 'binary',
    description:
      'Hunt for hidden words and sharpen your vocabulary!',
    features: ['Word Search', 'Multiple Levels', 'Level-based Hints'],
    url: './wordhunt/dist/index.html',
    comingSoon: false,
  },
];

// RENDER GAME CARDS
function renderCards() {
  const grid = document.getElementById('arcade-grid');
  if (!grid) return;

  grid.innerHTML = GAMES.map((game) => {
    const soonClass = game.comingSoon ? 'card--soon' : '';
    const pillsHtml = game.features
      .map((f) => `<span class="card__pill">${f}</span>`)
      .join('');

    return `
      <article
        class="card ${soonClass}"
        data-accent="${game.accent}"
        data-url="${game.url}"
        role="link"
        tabindex="0"
        aria-label="Play ${game.title}"
      >
        <!-- Thumbnail -->
        <div class="card__thumb">
          <div class="card__thumb-bg card__thumb-bg--${game.thumbClass}"></div>
          <div class="card__emoji">${game.emoji}</div>
        </div>

        <!-- Body -->
        <div class="card__body">
          <span class="card__tag card__tag--${game.tagColor}">${game.tagLabel}</span>
          <h2 class="card__title">${game.title}</h2>
          <p class="card__desc">${game.description}</p>
          <div class="card__features">${pillsHtml}</div>
          <button class="card__play" ${game.comingSoon ? 'disabled' : ''}>
            ${game.comingSoon ? 'Coming Soon' : 'Play Now'}
            <span class="card__play-arrow">${game.comingSoon ? '' : '→'}</span>
          </button>
        </div>
      </article>
    `;
  }).join('');

  // Attach click / keyboard handlers
  grid.querySelectorAll('.card:not(.card--soon)').forEach((card) => {
    const url = card.dataset.url;

    card.addEventListener('click', () => navigateToGame(url));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigateToGame(url);
      }
    });
  });
}

function navigateToGame(url) {
  if (!url || url === '#') return;
  window.location.href = url;
}

// BACKGROUND PARTICLE SYSTEM
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height, particles;

  const PARTICLE_COUNT = 60;
  const COLORS = ['#00d4ff', '#ff00ff', '#00ff88'];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.4 + 0.1,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
}

// BOOT
document.addEventListener('DOMContentLoaded', () => {
  renderCards();
  initParticles();
});
