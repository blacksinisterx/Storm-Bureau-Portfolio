import { gsap } from 'gsap';
import { setCharacterState } from './character.js';
import { drawSpeedLines } from './particles.js';
import { EXPERIENCE, PROJECTS, EXTRA_PROJECTS, RESEARCH, SKILLS } from '../data/content.js';
import { entriesHTML } from './entries.js';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdajdppy';

const MISSIONS = {
  '01': { code: 'MISSION-01', title: 'Identify the Subject',  badge: 'classified', scene: '/assets/scenes/mission-01.webp' },
  '02': { code: 'MISSION-02', title: 'Assess Capabilities',   badge: 'active',     scene: '/assets/scenes/mission-02.webp' },
  '03': { code: 'MISSION-03', title: 'Field Operations',      badge: 'classified', scene: '/assets/scenes/mission-03.webp' },
  '04': { code: 'MISSION-04', title: 'Research Division',     badge: 'active',     scene: '/assets/scenes/mission-04.webp' },
  '05': { code: 'MISSION-05', title: 'Establish Contact',     badge: 'active',     scene: '/assets/scenes/mission-05.webp' },
};

let currentMission = null;
let currentCard = null;

/* ════════════════════════════════════════
   CONTENT RENDERERS
════════════════════════════════════════ */

function renderMission01(body) {
  body.innerHTML = `
    <div class="panel-grid">
      <div class="panel-main-col">
        <div class="panel-profile">
          <p class="entry-body" style="font-size:15px; font-weight:500; color:var(--color-text-primary); margin-bottom:var(--space-4);">
            Final-year <strong>B.S. Artificial Intelligence</strong> candidate at <strong>FAST-NUCES, Islamabad</strong>.
            Specializes in autonomous agentic system design, adversarial AI threat modeling, and production-grade multi-agent orchestration.
          </p>
          <div class="profile-highlights">
            <div class="highlight-item">
              <span class="highlight-value">3.62</span>
              <span class="highlight-label">CGPA / 4.0</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-value">5×</span>
              <span class="highlight-label">Dean's List</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-value">1×</span>
              <span class="highlight-label">Rector's List</span>
            </div>
            <div class="highlight-item">
              <span class="highlight-value">Jun 2026</span>
              <span class="highlight-label">Available</span>
            </div>
          </div>
          <p class="entry-body" style="margin-top:var(--space-4);">
            Semesters on Dean's List: 1st, 2nd, 4th, 6th, 7th. Rector's List: 8th semester.
            Security clearance assessment complete — no known alignment risks detected.
          </p>
        </div>

${entriesHTML(EXPERIENCE)}
      </div>

      <aside class="analyst-notes-column">
        <div class="analyst-header">ANALYST NOTES</div>
        <div class="analyst-body">
          <p>Capability profile rated <span class="redacted">SIGMA-7</span> across adversarial AI domains. The combination of theoretical research depth and production engineering breadth is rare for a candidate at this career stage.</p>
          <p>Dean's List across 5 semesters while simultaneously teaching graduate-level Agentic AI is noteworthy. Subject operates at a level above their academic classification.</p>
          <p><span class="redacted">Bureau intelligence assessment confirms subject as highest-priority acquisition target in South Asian AI talent pool. Full dossier access requires handler authorization. Contact assigned recruiter immediately.</span></p>
        </div>
      </aside>
    </div>`;
}

function renderMission02(body) {
  const skillGroups = SKILLS;

  let skillsHTML = '';
  for (const g of skillGroups) {
    skillsHTML += `<h3 class="skills-category">${g.category}</h3><div class="skills-group">`;
    for (const s of g.items) {
      skillsHTML += `
        <div class="skill-row">
          <span class="skill-label">${s.name}</span>
          <div class="skill-bar-container">
            <div class="skill-bar-fill" data-value="${s.value}"></div>
          </div>
          <span class="skill-value">0%</span>
        </div>`;
    }
    skillsHTML += `</div>`;
  }

  body.innerHTML = `
    <div class="panel-grid">
      <div class="panel-main-col">${skillsHTML}</div>
      <aside class="analyst-notes-column">
        <div class="analyst-header">ANALYST NOTES</div>
        <div class="analyst-body">
          <p>The breadth of this subject's skill stack is <span class="redacted">UNPRECEDENTED</span> for someone at this career stage.</p>
          <p>Simultaneous expertise in agentic system construction AND adversarial attack surfaces is extremely rare. Most researchers specialize in one domain. Subject operates fluently across both.</p>
          <p>LangChain + LangGraph + CrewAI proficiency in a single profile suggests this subject has worked across competing frameworks and formed independent architectural opinions.</p>
          <p><span class="redacted">Classification review pending: dual-use capability assessment required by Section 7 of Bureau Acquisition Protocol. Do not approach without cleared handler.</span></p>
        </div>
      </aside>
    </div>`;
}

function renderMission03(body) {
  body.innerHTML = `
    <div class="panel-grid">
      <div class="panel-main-col">

${entriesHTML([...PROJECTS, EXTRA_PROJECTS], { basePath: '/projects' })}
      </div>

      <aside class="analyst-notes-column">
        <div class="analyst-header">ANALYST NOTES</div>
        <div class="analyst-body">
          <p>DetectifAI is of particular interest to the Bureau. A <span class="redacted">SURVEILLANCE-GRADE</span> multimodal system of this scope, built by a student team, represents capabilities well above the expected threshold.</p>
          <p>The combination of CLIP semantic search + FaceNet identity tracking + NLP incident reporting in a unified platform suggests architectural thinking that goes beyond coursework.</p>
          <p><span class="redacted">Bureau field assessment: DetectifAI represents a dual-use capability asset. Acquisition is strategically advisable before subject receives competing offers. This is not a drill.</span></p>
        </div>
      </aside>
    </div>`;
}

function renderMission04(body) {
  body.innerHTML = `
    <div class="panel-grid">
      <div class="panel-main-col">

${entriesHTML(RESEARCH, { basePath: '/research', detailLabel: 'Details' })}
      </div>

      <aside class="analyst-notes-column">
        <div class="analyst-header">ANALYST NOTES</div>
        <div class="analyst-body">
          <p>The federated unlearning work — <strong>90% backdoor ASR reduction</strong> without full model retraining — has independently attracted the attention of <span class="redacted">DIVISION-9 COUNTERINTELLIGENCE</span>.</p>
          <p>The agentic framework security audit reveals non-intuitive findings (CrewAI becoming <em>less</em> secure in secured mode). Few researchers catch architectural inversions like this.</p>
          <p>The CARI metric is an <strong>original contribution</strong>. Introducing a new safety metric as an undergraduate is not a typical outcome.</p>
          <p><span class="redacted">Level-5 clearance required to view full operational assessment and recruitment priority score. Contact your assigned Bureau handler directly. Do not let this candidate sign with a competitor.</span></p>
        </div>
      </aside>
    </div>`;
}

function renderMission05(body) {
  body.innerHTML = `
    <div class="terminal-body">
      <div class="terminal-output" id="terminal-output"></div>

      <div class="terminal-contact-row">
        <span class="terminal-contact-label">EMAIL</span>
        <span class="terminal-contact-val">
          <a href="mailto:aiza.ali03@gmail.com">aiza.ali03@gmail.com</a>
        </span>
      </div>
      <div class="terminal-contact-row">
        <span class="terminal-contact-label">GITHUB</span>
        <span class="terminal-contact-val">
          <a href="https://github.com/blacksinisterx" target="_blank" rel="noopener noreferrer">github.com/blacksinisterx</a>
        </span>
      </div>
      <div class="terminal-contact-row">
        <span class="terminal-contact-label">LINKEDIN</span>
        <span class="terminal-contact-val">
          <a href="https://www.linkedin.com/in/aiza-ali-03-ai" target="_blank" rel="noopener noreferrer">linkedin.com/in/aiza-ali-03-ai</a>
        </span>
      </div>

      <form class="terminal-form" id="contact-form" action="${FORMSPREE_ENDPOINT}" method="POST">
        <div class="form-field">
          <label class="form-label" for="sender-id">&gt; SENDER_ID: <span style="color:var(--color-text-ghost);font-size:9px;font-weight:400;">(your name)</span></label>
          <input class="form-input" type="text" id="sender-id" name="name" required autocomplete="name" placeholder="Your name">
        </div>
        <div class="form-field">
          <label class="form-label" for="return-channel">&gt; RETURN_CHANNEL: <span style="color:var(--color-text-ghost);font-size:9px;font-weight:400;">(email)</span></label>
          <input class="form-input" type="email" id="return-channel" name="email" required autocomplete="email" placeholder="your@email.com">
        </div>
        <div class="form-field">
          <label class="form-label" for="transmission">&gt; TRANSMISSION: <span style="color:var(--color-text-ghost);font-size:9px;font-weight:400;">(message)</span></label>
          <textarea class="form-textarea" id="transmission" name="message" rows="4" required placeholder="Write your message here..."></textarea>
        </div>
        <button class="form-submit" type="submit">[ TRANSMIT ]</button>
        <div class="form-status" id="form-status" role="status" aria-live="polite"></div>
      </form>
    </div>`;
}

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

function openPanel(missionId, card) {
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

  setCharacterState('focus');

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
  body.innerHTML = '';
  const renderers = { '01': renderMission01, '02': renderMission02, '03': renderMission03, '04': renderMission04, '05': renderMission05 };
  renderers[missionId](body);

  // Show overlay
  overlay.style.display = 'block';
  gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.3 });

  // Show panel
  panel.style.display = 'flex';
  panel.setAttribute('aria-hidden', 'false');
  gsap.fromTo(panel,
    { x: '100%', opacity: 0 },
    { x: '0%',   opacity: 1, duration: 0.5, ease: 'power3.out' }
  );

  // Focus close button after animation
  setTimeout(() => {
    document.getElementById('panel-close').focus();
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
