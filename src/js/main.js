import '../styles/tokens.css';
import '../styles/typography.css';
import '../styles/animations.css';
import '../styles/layout.css';
import '../styles/components.css';
import '../styles/main.css';

import { initParticles } from './particles.js';
import { initAnimations } from './animations.js';
import { initCharacter } from './character.js';
import { initMissions } from './missions.js';
import { initBoot } from './boot.js';
import { initResume } from './resume.js';
import { routeFor } from './panels.js';

/* ── Custom cursor ── */
function initCursor() {
  const isTouch = window.matchMedia('(hover: none)').matches;
  if (isTouch) return;

  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  document.body.appendChild(ring);
  document.body.appendChild(dot);

  let ringX = 0, ringY = 0;
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  function lerp(a, b, t) { return a + (b - a) * t; }

  let raf;
  function updateRing() {
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    raf = requestAnimationFrame(updateRing);
  }
  updateRing();

  const interactive = 'a, button, .mission-card, .social-link, .mode-toggle, .panel-close, .form-submit, .form-input, .form-textarea, [role="button"]';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(interactive)) {
      ring.style.width       = '36px';
      ring.style.height      = '36px';
      ring.style.borderColor = 'var(--color-gold)';
      dot.style.transform    = 'translate(-50%, -50%) scale(0)';
    }
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest(interactive)) {
      ring.style.width       = '24px';
      ring.style.height      = '24px';
      ring.style.borderColor = 'var(--color-violet)';
      dot.style.transform    = 'translate(-50%, -50%) scale(1)';
    }
  });

  document.addEventListener('mousedown', () => {
    ring.style.transform = 'translate(-50%, -50%) scale(0.8)';
    dot.style.transform  = 'translate(-50%, -50%) scale(0.8)';
  });

  document.addEventListener('mouseup', () => {
    ring.style.transform = 'translate(-50%, -50%)';
    dot.style.transform  = 'translate(-50%, -50%)';
  });
}

/* ── Live clock ── */
function initClock() {
  const clockEl = document.getElementById('live-clock');
  if (!clockEl) return;

  const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  function update() {
    const now = new Date();
    const hh  = String(now.getHours()).padStart(2, '0');
    const mm  = String(now.getMinutes()).padStart(2, '0');
    const ss  = String(now.getSeconds()).padStart(2, '0');
    const day = DAYS[now.getDay()];
    const date = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    clockEl.textContent = `${hh}:${mm}:${ss} — ${day} ${date}`;
  }

  update();
  setInterval(update, 1000);
}

/* ── Professional mode toggle ── */
function initProfessionalMode() {
  const btn = document.getElementById('mode-toggle');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isPro = document.body.classList.toggle('professional-mode');
    btn.textContent = isPro ? '[ BUREAU MODE ]' : '[ PROFESSIONAL MODE ]';
    btn.setAttribute('aria-pressed', String(isPro));
    localStorage.setItem('bureau-professional', isPro ? 'true' : 'false');
  });
}

/* ── DOMContentLoaded ── */
document.addEventListener('DOMContentLoaded', () => {
  const isPro        = localStorage.getItem('bureau-professional') === 'true';
  const alreadyBooted = sessionStorage.getItem('bureau-booted');
  const app          = document.getElementById('app');
  const btn          = document.getElementById('mode-toggle');

  if (isPro) {
    document.body.classList.add('professional-mode');
    if (btn) {
      btn.textContent = '[ BUREAU MODE ]';
      btn.setAttribute('aria-pressed', 'true');
    }
  } else {
    if (btn) btn.textContent = '[ PROFESSIONAL MODE ]';
  }

  initParticles();
  initAnimations();
  initCharacter();
  initMissions();
  initCursor();
  initClock();
  initProfessionalMode();
  initResume();

  if (isPro || alreadyBooted || routeFor(location.pathname)) {
    // boot skipped (repeat visit, pro mode, deep link): the overlay must not stay on top
    document.getElementById('boot-screen').style.display = 'none';
    app.style.opacity = '1';
  } else {
    initBoot();
  }
});
