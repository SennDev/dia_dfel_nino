/* ── NAV TOGGLE ── */
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

/* ── COUNTER ANIMATION ── */
const counters = document.querySelectorAll('.counter-num');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = +el.dataset.target;
      const step = Math.ceil(target / 60);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current.toLocaleString('es-MX');
        if (current >= target) clearInterval(timer);
      }, 25);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObs.observe(c));

/* ── WISHES ── */
const preloaded = [
  "Que cada niño tenga un hogar lleno de amor y risas. 💛",
  "¡Feliz día a todos los niños y niñas del mundo! 🌍",
  "Que nunca dejen de soñar y de imaginar universos infinitos. ✨"
];

const list = document.getElementById('wishes-list');
preloaded.forEach(w => addWish(w));

document.getElementById('wishBtn').addEventListener('click', () => {
  const input = document.getElementById('wishInput');
  const text = input.value.trim();
  if (!text) return;
  addWish(text);
  input.value = '';
});

function addWish(text) {
  const div = document.createElement('div');
  div.className = 'wish-bubble';
  div.textContent = '🎈 ' + text;
  list.prepend(div);
}

/* ── GALLERY ── */
const emojis = ['🎨','🧸','🚀','🌈','🎭','⚽','🎮','🌟','🦄','🐬','🦋','🎪','🎠','🍦','🎵','🎁','🌺','🏖️','🐾','🦊','🌙','🏅','🎯','🎲'];
const colors = ['#FFF0F5','#FFF0E0','#F0F8FF','#F0FFF4','#F5F0FF','#FFFDE7','#E0F7FA','#FCE4EC'];
const grid = document.getElementById('galleryGrid');

emojis.forEach(emoji => {
  const item = document.createElement('div');
  item.className = 'gallery-item';
  item.textContent = emoji;
  item.style.background = colors[Math.floor(Math.random() * colors.length)];
  item.addEventListener('click', () => {
    item.style.transform = 'rotate(720deg) scale(1.2)';
    item.style.transition = 'transform .5s ease';
    setTimeout(() => {
      item.style.transform = '';
      item.style.transition = 'transform .25s, box-shadow .25s';
    }, 500);
    spawnConfetti();
  });
  grid.appendChild(item);
});

/* ── CONFETTI ── */
function spawnConfetti() {
  const confettiEmojis = ['🎉','⭐','💥','🌟','✨','🎊','🎈'];
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('span');
    el.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
    el.style.cssText = `
      position:fixed; pointer-events:none; z-index:9999;
      font-size:${1.5 + Math.random()}rem;
      left:${Math.random() * 100}vw;
      top:${Math.random() * 60 + 20}vh;
      animation: floatUp 1.2s ease forwards;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }
}

/* ── BACK TO TOP ── */
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', () => {
  topBtn.style.display = window.scrollY > 400 ? 'flex' : 'none';
});
topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
