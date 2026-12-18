// Mobile menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }),
);

// Typing effect in hero
const words = ['fast websites.', 'clean interfaces.', 'future-ready apps.'];
const typed = document.getElementById('typed');
let w = 0,
  c = 0,
  deleting = false;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) {
    deleting = true;
    return setTimeout(type, 1400);
  } else if (c > 0) c--;
  else {
    deleting = false;
    w = (w + 1) % words.length;
  }
  setTimeout(type, deleting ? 40 : 90);
}
type();

// Live clock
const clock = document.getElementById('clock');
function tick() {
  clock.textContent = new Date().toLocaleTimeString('en-GB');
}
tick();
setInterval(tick, 1000);

// Cursor glow (mouse devices only)
const glow = document.getElementById('glow');
if (window.matchMedia('(hover:hover)').matches) {
  window.addEventListener('pointermove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
} else {
  glow.style.display = 'none';
}

// 3D tilt on project cards
if (window.matchMedia('(hover:hover)').matches) {
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    card.addEventListener('pointerleave', () => (card.style.transform = ''));
  });
}

// Count-up stats when visible
const counters = document.querySelectorAll('[data-count]');
const io = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const end = +el.dataset.count;
      let n = 0;
      const step = setInterval(() => {
        n++;
        el.textContent = n;
        if (n >= end) clearInterval(step);
      }, 40);
      io.unobserve(el);
    });
  },
  { threshold: 0.6 },
);
counters.forEach(el => io.observe(el));

// Contact form validation
const form = document.getElementById('form');
const note = document.getElementById('note');
form.addEventListener('submit', e => {
  e.preventDefault();
  const fields = ['name', 'email', 'msg'].map(id =>
    document.getElementById(id),
  );
  let valid = true;
  fields.forEach(f => {
    const ok =
      f.value.trim() !== '' &&
      (f.type !== 'email' || /^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle('bad', !ok);
    if (!ok) valid = false;
  });
  note.className = valid ? 'ok' : 'err';
  note.textContent = valid
    ? 'Message sent. I will reply within 24 hours.'
    : 'Please fill in every field with a valid email address.';
  if (valid) form.reset();
});

// Copy email
document.getElementById('copy').addEventListener('click', async e => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText('mahmudmahim42@gmail.com');
    btn.textContent = 'Copied';
  } catch {
    btn.textContent = 'Copy failed';
  }
  setTimeout(() => (btn.textContent = 'Copy email'), 1800);
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Calculator
const screen = document.getElementById('calc-screen');
let expr = '';
function show(v) {
  screen.value = v === '' ? '0' : v;
}
document.getElementById('keys').addEventListener('click', e => {
  const k = e.target.dataset.k;
  if (!k) return;
  if (k === 'C') expr = '';
  else if (k === 'del') expr = expr.slice(0, -1);
  else if (k === '=') {
    try {
      if (/^[0-9+\-*/%.\s]+$/.test(expr)) {
        const r = Function(
          '"use strict";return (' + expr.replace(/%/g, '/100') + ')',
        )();
        expr = Number.isFinite(r) ? String(+r.toFixed(8)) : '';
        if (!expr) return show('Error');
      }
    } catch {
      expr = '';
      return show('Error');
    }
  } else expr += k;
  show(expr);
});

// Catch the orb game
const arena = document.getElementById('arena');
const target = document.getElementById('target');
const gTime = document.getElementById('g-time');
const gScore = document.getElementById('g-score');
const gBest = document.getElementById('g-best');
const gStart = document.getElementById('g-start');
let score = 0,
  best = 0,
  left = 15,
  timer = null;
function moveTarget() {
  target.style.left = Math.random() * (arena.clientWidth - 52) + 'px';
  target.style.top = Math.random() * (arena.clientHeight - 52) + 'px';
}
target.addEventListener('click', () => {
  score++;
  gScore.textContent = score;
  moveTarget();
});
gStart.addEventListener('click', () => {
  clearInterval(timer);
  score = 0;
  left = 15;
  gScore.textContent = 0;
  gTime.textContent = left;
  target.hidden = false;
  moveTarget();
  gStart.textContent = 'Restart';
  timer = setInterval(() => {
    left--;
    gTime.textContent = left;
    if (left <= 0) {
      clearInterval(timer);
      target.hidden = true;
      if (score > best) {
        best = score;
        gBest.textContent = best;
      }
      gStart.textContent = 'Play again';
    }
  }, 1000);
});

// ertraaa ///////////////////////////////////////////
const heroImg = document.getElementById('heroImg');
const card = heroImg.querySelector('.img-card');

// entrance animation
window.addEventListener('load', () => {
  setTimeout(() => heroImg.classList.add('show'), 200);
});

// 3D tilt effect on mouse move (desktop only)
if (window.matchMedia('(hover: hover)').matches) {
  heroImg.addEventListener('mousemove', e => {
    const rect = heroImg.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });

  heroImg.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateY(0) rotateX(0)';
  });
}