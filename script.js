/* ══════════════════════════════════════
   PORTFOLIO · PIXEL / RETRO GAME STYLE
   script.js
══════════════════════════════════════ */

// ── TYPEWRITER ──────────────────────────
const phrases = [
  'DESARROLLADOR WEB',
  'FRONTEND DEV',
  'BACKEND DEV',
  'AUTOMATIZACIÓN N8N',
  'AMANTE DEL CÓDIGO',
];

let phraseIndex = 0;
let charIndex   = 0;
let deleting    = false;

const typeEl = document.getElementById('typewriter-text');

function type() {
  const full = phrases[phraseIndex];
  typeEl.textContent = deleting
    ? full.slice(0, charIndex--)
    : full.slice(0, charIndex++);

  if (!deleting && charIndex > full.length) {
    deleting = true;
    setTimeout(type, 1200);
    return;
  }
  if (deleting && charIndex < 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    charIndex = 0;
  }
  setTimeout(type, deleting ? 40 : 80);
}

type();


// ── SCROLL REVEAL ───────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => revealObserver.observe(el));


// ── SKILL BARS ──────────────────────────
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.skill-bar-fill');
      if (fill) fill.style.width = fill.dataset.pct + '%';
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-item').forEach(item => barObserver.observe(item));


// ── COUNTER ANIMATION ───────────────────
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const target = +el.dataset.target;
      let current  = 0;
      const step   = Math.ceil(target / 20);

      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(timer);
      }, 60);

      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(num => counterObserver.observe(num));
