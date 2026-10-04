import { gsap } from 'gsap';
import { setCharacterState } from './character.js';
import { drawSpeedLines } from './particles.js';
import { MISSIONS, missionHTML, routeFor } from './panels.js';

let currentMission = null;
let currentCard = null;

/* ════════════════════════════════════════
   INITIALIZERS
════════════════════════════════════════ */

function initSkillBars(body) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bars   = body.querySelectorAll('.skill-bar-fill');
  const values = body.querySelectorAll('.skill-value');

  bars.forEach((bar, i) => {
    const target = parseInt(bar.dataset.value, 10);
    const valueEl = values[i];

    if (prefersReduced) {
      bar.style.width = target + '%';
      valueEl.textContent = target + '%';
      return;
    }

    gsap.to(bar, {
      width: target + '%',
      duration: 0.8,
      delay: i * 0.06,
      ease: 'power2.out',
      onUpdate() {
        const w = parseFloat(bar.style.width) || 0;
        valueEl.textContent = Math.round(w) + '%';
      },
      onComplete() {
        valueEl.textContent = target + '%';
      },
    });
  });
}

async function initContactTerminal(body) {
  const output = body.querySelector('#terminal-output');
  if (!output) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const lines = [
    { text: 'SECURE CHANNEL ESTABLISHED',   cls: 'gold' },
    { text: 'SUBJECT IS OPEN TO:',           cls: 'secondary' },
    { text: '→ AI Research roles',           cls: 'violet', delay: 200 },
    { text: '→ Security Engineering positions', cls: 'violet', delay: 400 },
    { text: '→ Agentic Systems development', cls: 'violet', delay: 600 },
    { text: '→ Research collaborations',     cls: 'violet', delay: 800 },
    { text: '→ Interesting problems',        cls: 'violet', delay: 1000 },
    { text: 'TRANSMISSION METHODS:',         cls: 'secondary', delay: 1200 },
  ];

  if (prefersReduced) {
    for (const l of lines) {
      const el = document.createElement('div');
      el.className = `terminal-line ${l.cls}`;
      el.textContent = l.text;
      output.appendChild(el);
    }
    return;
  }

  async function typeLine(text, cls, speed = 30) {
    const el = document.createElement('div');
    el.className = `terminal-line ${cls}`;
    output.appendChild(el);
    for (const ch of text) {
      el.textContent += ch;
      await new Promise(r => setTimeout(r, speed));
    }
  }

  for (const l of lines) {
    await typeLine(l.text, l.cls, 28);
    await new Promise(r => setTimeout(r, 120));
  }

  // Handle form submission
  const form = body.querySelector('#contact-form');
  const statusEl = body.querySelector('#form-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('.form-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = '[ TRANSMITTING... ]';

    try {
      const data = new FormData(form);
      const res = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' },
      });

      if (res.ok) {
        statusEl.className = 'form-status success';
        await typeStatusLine(statusEl, 'TRANSMISSION SUCCESSFUL — STANDING BY');
        form.reset();
      } else {
        statusEl.className = 'form-status error';
        await typeStatusLine(statusEl, 'TRANSMISSION FAILED — RETRY CHANNEL');
      }
    } catch {
      statusEl.className = 'form-status error';
      await typeStatusLine(statusEl, 'TRANSMISSION FAILED — RETRY CHANNEL');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = '[ TRANSMIT ]';
    }
  });
}

async function typeStatusLine(el, text) {
  el.textContent = '';
  for (const ch of text) {
    el.textContent += ch;
    await new Promise(r => setTimeout(r, 30));
  }
}

function initRedactedText(body) {
  // Redacted reveal is handled entirely via CSS :hover — no JS needed
  // This function is reserved for future enhancements
}

/* ════════════════════════════════════════
   PANEL MANAGEMENT
════════════════════════════════════════ */

// opts.instant: deep-link load (no slide-in); opts.expand: entry slug to scroll to
function openPanel(missionId, card, { instant = false, expand = null } = {}) {
  const panel    = document.getElementById('mission-panel');
  const overlay  = document.getElementById('board-overlay');
  const body     = document.getElementById('panel-body');
  const mission  = MISSIONS[missionId];

  // Close any existing panel instantly before opening new one
  if (currentMission && currentMission !== missionId) {
    if (currentCard) {
      currentCard.classList.remove('selected');
      const ch = currentCard.querySelector('.card-chevron');
      if (ch) ch.textContent = '→';
    }
    gsap.set(panel, { x: '100%', opacity: 0 });
    panel.style.display = 'none';
  }

  currentMission = missionId;
  currentCard    = card;

  card.classList.add('selected');
  const chevron = card.querySelector('.card-chevron');
  if (chevron) chevron.textContent = '↓';

  // character keeps its idle/blink/look loop while a panel is open (no locked 'focus' pose)

  // Populate header
  panel.querySelector('.panel-mission-code').textContent  = mission.code;
  panel.querySelector('.panel-mission-title').textContent = mission.title;

  const badge = panel.querySelector('.panel-classification-badge');
  badge.textContent = mission.badge === 'classified' ? 'CLASSIFIED' : 'ACTIVE';
  badge.className = `panel-classification-badge classification-badge ${mission.badge}`;

  const headerBg = panel.querySelector('.panel-header-bg');
  headerBg.src = mission.scene;
  headerBg.alt = `Mission ${missionId} scene`;

  // Render content
  body.innerHTML = missionHTML(missionId, { expand });

  // Show overlay
  overlay.style.display = 'block';
  gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: instant ? 0 : 0.3 });

  // Show panel
  panel.style.display = 'flex';
  panel.setAttribute('aria-hidden', 'false');
  gsap.fromTo(panel,
    { x: '100%', opacity: 0 },
    { x: '0%',   opacity: 1, duration: instant ? 0 : 0.5, ease: 'power3.out' }
  );

  // Keep the address bar in step with the open section (shareable, matches the prerendered routes)
  const path = expand ? `${mission.path}/${expand}` : mission.path;
  if (location.pathname !== path) history.replaceState(null, '', path);

  // Deep link to one entry: scroll it into view and flag it
  const target = expand && body.querySelector(`#entry-${CSS.escape(expand)}`);
  if (target) {
    target.classList.add('entry-focus');
    target.scrollIntoView({ block: 'start' });
  }

  // Focus close button after animation
  setTimeout(() => {
    document.getElementById('panel-close').focus({ preventScroll: true });
    if (missionId === '02') initSkillBars(body);
    if (missionId === '05') initContactTerminal(body);
  }, 510);
}

function closePanel() {
  if (!currentMission) return;

  const panel   = document.getElementById('mission-panel');
  const overlay = document.getElementById('board-overlay');
  const savedCard = currentCard;

  if (currentCard) {
    currentCard.classList.remove('selected');
    const ch = currentCard.querySelector('.card-chevron');
    if (ch) ch.textContent = '→';
  }

  setCharacterState('idle');
  panel.setAttribute('aria-hidden', 'true');

  gsap.to(panel, {
    x: '100%', opacity: 0, duration: 0.3, ease: 'power2.in',
    onComplete() { panel.style.display = 'none'; },
  });
  gsap.to(overlay, {
    opacity: 0, duration: 0.3,
    onComplete() { overlay.style.display = 'none'; },
  });

  currentMission = null;
  currentCard    = null;

  if (location.pathname !== '/') history.replaceState(null, '', '/');

  // Return focus to the card that opened this panel
  if (savedCard) savedCard.focus();
}

/* ════════════════════════════════════════
   INIT
════════════════════════════════════════ */

export function initMissions() {
  const cards   = document.querySelectorAll('.mission-card');
  const panel   = document.getElementById('mission-panel');
  const overlay = document.getElementById('board-overlay');
  const closeBtn = document.getElementById('panel-close');

  // Card interactions
  cards.forEach(card => {
    const id = card.id.replace('card-', '');

    card.addEventListener('click', (e) => {
      const rect = card.getBoundingClientRect();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced && !document.body.classList.contains('professional-mode')) {
        drawSpeedLines(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
      openPanel(id, card);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPanel(id, card);
      }
    });

    card.addEventListener('mouseenter', () => {
      if (!currentMission) setCharacterState('look');

      // Scanner line animation
      const scanner = card.querySelector('.card-scanner');
      if (scanner) {
        gsap.fromTo(scanner, { left: '-100%' }, {
          left: '100%', duration: 0.4, ease: 'none',
          onComplete() { scanner.style.left = '-100%'; },
        });
      }
    });

    card.addEventListener('mouseleave', () => {
      if (!currentMission) setCharacterState('idle');
    });
  });

  // Pointer over the open panel: the character glances over, like it does over a card
  panel.addEventListener('mouseenter', () => setCharacterState('look'));
  panel.addEventListener('mouseleave', () => setCharacterState('idle'));

  // Deep link: /about, /projects/<slug>, ... open straight into the matching panel
  const route = routeFor(location.pathname);
  if (route) openPanel(route.id, document.getElementById(`card-${route.id}`), { instant: true, expand: route.expand });

  // Close panel
  closeBtn.addEventListener('click', closePanel);
  overlay.addEventListener('click', closePanel);

  // Escape key closes panel
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentMission) closePanel();
  });

  // Arrow key navigation between cards
  document.addEventListener('keydown', (e) => {
    const focused = document.activeElement;
    if (!focused?.classList.contains('mission-card')) return;

    const cardArr = Array.from(cards);
    const idx     = cardArr.indexOf(focused);
    if (idx === -1) return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      cardArr[(idx + 1) % cardArr.length].focus();
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      cardArr[(idx - 1 + cardArr.length) % cardArr.length].focus();
    }
  });
}
