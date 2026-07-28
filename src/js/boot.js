import { gsap } from 'gsap';
import { drawSpeedLines } from './particles.js';

let skipExecuted = false;
let activeTypers = [];

function typeText(container, text, colorVar, speed = 40) {
  return new Promise(resolve => {
    const line = document.createElement('div');
    line.className = 'boot-line';
    line.style.color = `var(${colorVar})`;
    container.appendChild(line);

    let i = 0;
    const interval = setInterval(() => {
      line.textContent += text[i];
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        activeTypers = activeTypers.filter(t => t !== interval);
        resolve(line);
      }
    }, speed);
    activeTypers.push(interval);
  });
}

function pause(ms) {
  return new Promise(resolve => {
    const t = setTimeout(resolve, ms);
    activeTypers.push(t);
  });
}

export function initBoot() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    showMain();
    return;
  }

  const bootScreen = document.getElementById('boot-screen');
  const app = document.getElementById('app');
  const skipBtn = document.getElementById('boot-skip');
  const linesContainer = bootScreen.querySelector('.boot-lines');
  const progressContainer = bootScreen.querySelector('.boot-progress-container');
  const progressBar = bootScreen.querySelector('.boot-progress-bar');

  function showMain() {
    if (skipExecuted) return;
    skipExecuted = true;
    sessionStorage.setItem('bureau-booted', '1');
    activeTypers.forEach(t => { clearInterval(t); clearTimeout(t); });
    bootScreen.style.display = 'none';
    gsap.fromTo(app, { opacity: 0 }, { opacity: 1, duration: 0.6 });
  }

  function skip() {
    if (skipExecuted) return;
    skipExecuted = true;
    sessionStorage.setItem('bureau-booted', '1');
    activeTypers.forEach(t => { clearInterval(t); clearTimeout(t); });

    // Kill any active GSAP tweens on boot elements
    gsap.killTweensOf([bootScreen, app]);
    const nameEl = document.querySelector('.boot-name');
    const subtitleEl = document.querySelector('.boot-subtitle');
    if (nameEl) gsap.killTweensOf(nameEl);
    if (subtitleEl) gsap.killTweensOf(subtitleEl);

    bootScreen.style.display = 'none';
    app.style.opacity = '1';
  }

  skipBtn.addEventListener('click', skip);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') skip();
  });

  // Show skip button at 1.2s
  setTimeout(() => {
    gsap.to(skipBtn, { opacity: 1, duration: 0.2 });
  }, 1200);

  runSequence(linesContainer, progressContainer, progressBar, showMain);
}

async function runSequence(lines, progressContainer, progressBar, onComplete) {
  // Line 1
  await pause(100);
  if (skipExecuted) return;
  await typeText(lines, 'BUREAU OF TALENT ACQUISITION', '--color-text-muted', 20);
  await pause(150);
  if (skipExecuted) return;

  // Line 2
  await typeText(lines, 'CLASSIFIED FEED INTERCEPTED', '--color-red', 20);
  await pause(100);
  if (skipExecuted) return;

  // Line 3
  await typeText(lines, 'VERIFYING CLEARANCE...', '--color-text-ghost', 20);
  await pause(200);
  if (skipExecuted) return;

  // Scan line sweep
  const scanEl = document.createElement('div');
  scanEl.className = 'boot-scan-line';
  document.getElementById('boot-screen').appendChild(scanEl);
  gsap.fromTo(scanEl, { top: 0 }, { top: '100vh', duration: 0.35, ease: 'none', onComplete: () => scanEl.remove() });
  await pause(350);
  if (skipExecuted) return;

  // Line 4
  await typeText(lines, 'CLEARANCE GRANTED', '--color-gold', 20);
  await pause(250);
  if (skipExecuted) return;

  // Line 5
  await typeText(lines, 'LOADING SUBJECT FILE...', '--color-text-muted', 20);
  await pause(100);
  if (skipExecuted) return;

  // Progress bar
  progressContainer.style.display = 'block';

  // Animate progress 0→100% over 700ms
  // Use gsap to tween a proxy object so we can fire callbacks at %
  const proxy = { v: 0 };
  const milestones = [
    { pct: 60, text: 'DECRYPTING NEURAL PROFILE...' },
    { pct: 80, text: 'LOADING MISSION PARAMETERS...' },
    { pct: 95, text: 'ESTABLISHING SECURE CHANNEL...' },
  ];
  const firedMilestones = new Set();

  await new Promise(resolve => {
    gsap.to(proxy, {
      v: 100,
      duration: 0.7,
      ease: 'power1.in',
      onUpdate() {
        if (skipExecuted) return;
        progressBar.style.width = proxy.v + '%';

        for (const m of milestones) {
          if (!firedMilestones.has(m.pct) && proxy.v >= m.pct) {
            firedMilestones.add(m.pct);
            const l = document.createElement('div');
            l.className = 'boot-line';
            l.style.color = 'var(--color-text-ghost)';
            l.textContent = m.text;
            lines.appendChild(l);
          }
        }
      },
      onComplete: resolve,
    });
  });

  if (skipExecuted) return;
  await pause(150);

  // Name slam
  const nameEl = document.createElement('div');
  nameEl.className = 'boot-name';
  nameEl.textContent = 'AIZA';
  document.getElementById('boot-screen').appendChild(nameEl);

  gsap.fromTo(nameEl,
    { scale: 1.4, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.2, ease: 'power4.out' }
  );

  // Speed lines from center
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    drawSpeedLines(window.innerWidth / 2, window.innerHeight / 2);
  }

  // Subtitle
  await pause(200);
  if (skipExecuted) return;

  const subtitleEl = document.createElement('div');
  subtitleEl.className = 'boot-subtitle';
  subtitleEl.textContent = 'BUREAU FILE INITIATED — CLEARANCE LEVEL: MAXIMUM';
  document.getElementById('boot-screen').appendChild(subtitleEl);
  gsap.to(subtitleEl, { opacity: 1, duration: 0.25 });

  // Hold
  await pause(500);
  if (skipExecuted) return;

  // Shatter
  const allLines = Array.from(lines.querySelectorAll('.boot-line'));

  gsap.to(nameEl,     { scale: 1.2, opacity: 0, duration: 0.2 });
  gsap.to(subtitleEl, { opacity: 0, duration: 0.15 });
  gsap.to(progressBar, { scaleX: 0, duration: 0.15, transformOrigin: 'center' });

  allLines.forEach((line, i) => {
    gsap.to(line, { y: '-100vh', opacity: 0, duration: 0.25, delay: i * 0.03 });
  });

  // Glitch flash at 100ms
  await pause(100);
  if (skipExecuted) return;
  document.body.classList.add('glitch');
  setTimeout(() => document.body.classList.remove('glitch'), 80);

  await pause(250);
  if (skipExecuted) return;

  // Boot screen fade out → main in
  const bootScreen = document.getElementById('boot-screen');
  gsap.to(bootScreen, {
    opacity: 0,
    duration: 0.2,
    onComplete: () => {
      bootScreen.style.display = 'none';
      const app = document.getElementById('app');
      gsap.fromTo(app, { opacity: 0 }, { opacity: 1, duration: 0.6 });
    }
  });
}
