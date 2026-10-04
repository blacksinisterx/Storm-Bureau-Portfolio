// Panel content as pure HTML strings. Used by the browser (missions.js) and at
// build time (scripts/seo) so crawlers get exactly what visitors see.
import { EXPERIENCE, PROJECTS, EXTRA_PROJECTS, RESEARCH, SKILLS } from '../data/content.js';
import { entriesHTML } from './entries.js';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdajdppy';

export const MISSIONS = {
  '01': { code: 'MISSION-01', title: 'Identify the Subject',  badge: 'classified', scene: '/assets/scenes/mission-01.webp', path: '/about' },
  '02': { code: 'MISSION-02', title: 'Assess Capabilities',   badge: 'active',     scene: '/assets/scenes/mission-02.webp', path: '/skills' },
  '03': { code: 'MISSION-03', title: 'Field Operations',      badge: 'classified', scene: '/assets/scenes/mission-03.webp', path: '/projects' },
  '04': { code: 'MISSION-04', title: 'Research Division',     badge: 'active',     scene: '/assets/scenes/mission-04.webp', path: '/research' },
  '05': { code: 'MISSION-05', title: 'Establish Contact',     badge: 'active',     scene: '/assets/scenes/mission-05.webp', path: '/contact' },
};

// "/projects/exploit-path-tracer" -> { id: '03', expand: 'exploit-path-tracer' }
export function routeFor(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const [, base, slug] = clean.match(/^(\/[^/]+)(?:\/([^/]+))?$/) || [];
  const id = Object.keys(MISSIONS).find((k) => MISSIONS[k].path === base);
  return id ? { id, expand: slug || null } : null;
}

function renderMission01(opts) {
  return `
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

function renderMission02(opts) {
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

  return `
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

function renderMission03(opts) {
  return `
    <div class="panel-grid">
      <div class="panel-main-col">

${entriesHTML([...PROJECTS, EXTRA_PROJECTS], { basePath: '/projects', expand: opts.expand })}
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

function renderMission04(opts) {
  return `
    <div class="panel-grid">
      <div class="panel-main-col">

${entriesHTML(RESEARCH, { basePath: '/research', detailLabel: 'Details', expand: opts.expand })}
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

function renderMission05(opts) {
  return `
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

const RENDERERS = { '01': renderMission01, '02': renderMission02, '03': renderMission03, '04': renderMission04, '05': renderMission05 };

export const missionHTML = (id, opts = {}) => RENDERERS[id](opts);
