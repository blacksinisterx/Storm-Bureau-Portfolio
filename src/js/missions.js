import { gsap } from 'gsap';
import { setCharacterState } from './character.js';
import { drawSpeedLines } from './particles.js';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdajdppy';

const MISSIONS = {
  '01': { code: 'MISSION-01', title: 'Identify the Subject',  badge: 'classified', scene: '/assets/scenes/mission-01.png' },
  '02': { code: 'MISSION-02', title: 'Assess Capabilities',   badge: 'active',     scene: '/assets/scenes/mission-02.png' },
  '03': { code: 'MISSION-03', title: 'Field Operations',      badge: 'classified', scene: '/assets/scenes/mission-03.png' },
  '04': { code: 'MISSION-04', title: 'Research Division',     badge: 'active',     scene: '/assets/scenes/mission-04.png' },
  '05': { code: 'MISSION-05', title: 'Establish Contact',     badge: 'active',     scene: '/assets/scenes/mission-05.png' },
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

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Teaching Assistant — Agentic AI</span>
          </div>
          <div class="entry-meta">
            <span>Jan 2026 – Jun 2026</span>
            <span class="meta-sep">·</span>
            <span>FAST-NUCES</span>
            <span class="meta-sep">·</span>
            <span>Islamabad</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">B.S. Program</span>
            <span class="tag-badge">Agentic AI</span>
            <span class="tag-badge">Multi-Agent Systems</span>
            <span class="tag-badge">LLMs</span>
          </div>
          <p class="entry-body">Assisted in delivering course content on <strong>LLM-based autonomous agents</strong>, multi-agent systems, and tool-use frameworks for undergraduate students (Spring 2026). Supported student evaluations and mentored on agentic system implementation.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Teaching Assistant — Applied Programming</span>
          </div>
          <div class="entry-meta">
            <span>Aug 2025 – Dec 2025</span>
            <span class="meta-sep">·</span>
            <span>FAST-NUCES</span>
            <span class="meta-sep">·</span>
            <span>Islamabad</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">M.S. Program</span>
            <span class="tag-badge">Python</span>
            <span class="tag-badge">Computing Fundamentals</span>
          </div>
          <p class="entry-body">Graded assignments and mentored <strong>graduate (M.S.) students</strong> on applied programming and computing fundamentals (Fall 2025).</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">AI Engineering Intern</span>
          </div>
          <div class="entry-meta">
            <span>Jul – Aug 2024</span>
            <span class="meta-sep">·</span>
            <span>LMKR</span>
            <span class="meta-sep">·</span>
            <span>Islamabad, Pakistan</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">OpenCV</span>
            <span class="tag-badge">dlib</span>
            <span class="tag-badge">Flask</span>
            <span class="tag-badge">MySQL</span>
          </div>
          <p class="entry-body">Built real-time <strong>facial recognition and geolocation security system</strong> achieving <strong>90% identification accuracy</strong>. Integrated MySQL database and geofence enforcement for laptop access control based on webcam identification and office geolocation.</p>
        </div>

        <div class="panel-entry last">
          <div class="entry-header">
            <span class="entry-name">Fellow: Game Artist &amp; Designer</span>
          </div>
          <div class="entry-meta">
            <span>Jun – Jul 2023</span>
            <span class="meta-sep">·</span>
            <span>Mindstorm Studios</span>
            <span class="meta-sep">·</span>
            <span>Lahore, Pakistan</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Blender</span>
            <span class="tag-badge">Unity</span>
          </div>
          <p class="entry-body"><strong>Won 2nd place</strong> in Rookie Game Jam. Designed and shipped hyper-casual game <em>Tower Guardian</em> with Blender 3D assets. Applied 3D modeling to create high-quality assets and optimized game mechanics for cohesive player experience.</p>
        </div>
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
  const skillGroups = [
    {
      category: 'CORE LANGUAGES',
      items: [
        { name: 'Python',      value: 95 },
        { name: 'HTML / CSS',  value: 80 },
        { name: 'JavaScript',  value: 78 },
        { name: 'C++',         value: 72 },
        { name: 'SQL',         value: 70 },
        { name: 'LaTeX',       value: 65 },
      ],
    },
    {
      category: 'AI / ML FRAMEWORKS',
      items: [
        { name: 'LangChain / LangGraph', value: 92 },
        { name: 'CrewAI',                value: 90 },
        { name: 'PyTorch',               value: 88 },
        { name: 'Hugging Face',          value: 85 },
        { name: 'OpenCV / YOLO',         value: 82 },
        { name: 'TensorFlow',            value: 80 },
        { name: 'scikit-learn',          value: 78 },
      ],
    },
    {
      category: 'AGENTIC & GENAI',
      items: [
        { name: 'Multi-Agent Systems',    value: 93 },
        { name: 'RAG Architecture',       value: 90 },
        { name: 'ReAct / Reflexion / CoT',value: 88 },
        { name: 'Prompt Engineering',     value: 88 },
        { name: 'MCP Tools',              value: 85 },
        { name: 'Ollama / Local LLMs',    value: 85 },
        { name: 'LLM Fine-tuning',        value: 78 },
      ],
    },
    {
      category: 'TOOLS & INFRASTRUCTURE',
      items: [
        { name: 'Git / GitHub',     value: 90 },
        { name: 'FastAPI / Flask',  value: 82 },
        { name: 'n8n / Gradio',     value: 78 },
        { name: 'Docker',           value: 75 },
        { name: 'MongoDB / MySQL',  value: 72 },
      ],
    },
  ];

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

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">DetectifAI — Intelligent Surveillance Platform</span>
            <span class="entry-links">
              <a href="https://drive.google.com/file/d/1ZpO-nzMJUw8zg00oiZCB-ZGMa06_vxou/view?usp=sharing" class="entry-link" target="_blank" rel="noopener noreferrer">[Demo Video ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2025 – 2026</span>
            <span class="meta-sep">·</span>
            <span>Final Year Project</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">YOLO</span>
            <span class="tag-badge">CLIP</span>
            <span class="tag-badge">FaceNet</span>
            <span class="tag-badge">FastAPI</span>
            <span class="tag-badge">React</span>
            <span class="tag-badge">MongoDB</span>
            <span class="tag-badge">MinIO</span>
          </div>
          <p class="entry-body"><strong>Multimodal CV+NLP platform</strong> for real-time CCTV threat detection. <strong>YOLO</strong> detection module identifies weapons, intrusions, and behavioral anomalies. <strong>CLIP-based vision-language pipeline</strong> enables natural language queries against surveillance footage — operators may search "person near entrance" and receive indexed clips. <strong>FaceNet</strong> identity tracking associates recurring individuals across camera feeds. NLP incident reporting generates structured threat summaries with keyframes, risk indicators, and searchable metadata. Backend: <strong>MongoDB</strong> for event logs, <strong>MinIO</strong> for video clip storage, RTSP stream integration.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Secure Multi-Tenant Agentic RAG System</span>
            <span class="entry-links">
              <a href="https://github.com/blacksinisterx/Multi-Tenant-Agentic-RAG-System" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2025</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">LangChain</span>
            <span class="tag-badge">CrewAI</span>
            <span class="tag-badge">RAG</span>
            <span class="tag-badge">Security</span>
          </div>
          <p class="entry-body">CLI-based <strong>multi-tenant RAG architecture</strong> with tenant isolation, ACL enforcement, PII masking, and <strong>prompt injection detection</strong>. Buffer and summary memory modes implemented with auditable logging. Strict policy guards enforced at execution level. <strong>Passed red-team evaluations</strong> with full audit trail.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">LLM-Driven Disaster Response — Multi-Agent Simulation</span>
            <span class="entry-links">
              <a href="https://github.com/blacksinisterx/CrisSim-Multi-Agent-Simulation" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2025</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">ReAct</span>
            <span class="tag-badge">Reflexion</span>
            <span class="tag-badge">CoT</span>
            <span class="tag-badge">LangGraph</span>
          </div>
          <p class="entry-body">Heterogeneous autonomous agent system simulating <strong>medic and drone coordination</strong> across earthquake scenarios. Benchmarked <strong>ReAct, Reflexion, and Chain-of-Thought</strong> reasoning frameworks under realistic hardware constraints (battery, debris). GUI metrics dashboard built for cooperation analysis and multi-agent strategy evaluation.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Agentic Airspace Copilot</span>
            <span class="entry-links">
              <a href="https://github.com/sincera315/Assignment3_Agentic_AI_N8N" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2025</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">CrewAI</span>
            <span class="tag-badge">LangGraph</span>
            <span class="tag-badge">OpenSky API</span>
            <span class="tag-badge">MCP</span>
          </div>
          <p class="entry-body"><strong>Live flight anomaly detection</strong> with real-time data via OpenSky API. CrewAI/LangGraph orchestration with MCP tool integration. Snapshot caching and graceful API fallback implemented for operational resilience. Delivered comprehensive technical report with full evaluation.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Exploit-Path Tracer — AI Security Agent</span>
            <span class="entry-links">
              <a href="https://exploit-path-tracer.vercel.app/" class="entry-link" target="_blank" rel="noopener noreferrer">[Live App ↗]</a>
              <a href="https://github.com/blacksinisterx/Exploit-Path-Tracer" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
              <a href="https://drive.google.com/file/d/1NzR4yL50rjf30r57wbeQ_zxe80S8z9vu/view?usp=sharing" class="entry-link" target="_blank" rel="noopener noreferrer">[Demo Video ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Semgrep</span>
            <span class="tag-badge">AST Analysis</span>
            <span class="tag-badge">LangGraph</span>
            <span class="tag-badge">Next.js</span>
            <span class="tag-badge">Supabase</span>
          </div>
          <p class="entry-body">Traces real multi-hop taint paths through an uploaded codebase — <strong>Semgrep</strong> anchors source/sink points, a custom Python AST tool builds the cross-function call graph, and an LLM reasons hop-by-hop over the real source to tell a genuine sanitizer from a cosmetic no-op. Confirmed findings get an auto-drafted PoC and fix diff. Scans run as on-demand GitHub Actions jobs against uploaded repos.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Deposition Contradiction Finder — AI Litigation-Prep Agent</span>
            <span class="entry-links">
              <a href="https://deposition-contradiction-finder.vercel.app/" class="entry-link" target="_blank" rel="noopener noreferrer">[Live App ↗]</a>
              <a href="https://github.com/blacksinisterx/Deposition-Contradiction-Finder" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
              <a href="https://drive.google.com/file/d/1tC7d5pkKdwO72XPcNAfZ__udmluTmhdJ/view?usp=sharing" class="entry-link" target="_blank" rel="noopener noreferrer">[Demo Video ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">LLM Agents</span>
            <span class="tag-badge">Next.js</span>
            <span class="tag-badge">Supabase</span>
            <span class="tag-badge">Groq</span>
          </div>
          <p class="entry-body">Ingests multiple witness depositions from the same case, builds per-witness timelines, and cross-references statements to flag contradictions backed by exact page/line citations. A deterministic regex parser anchors every citation to the real transcript so the LLM can never invent one; a separate cross-reference pass tells a genuine contradiction apart from statements that only sound alike.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">ToolSuite — Privacy-First File &amp; Media Toolbox</span>
            <span class="entry-links">
              <a href="https://multitoolsuite.vercel.app/" class="entry-link" target="_blank" rel="noopener noreferrer">[Live App ↗]</a>
              <a href="https://github.com/blacksinisterx/toolsuite" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">React</span>
            <span class="tag-badge">ffmpeg.wasm</span>
            <span class="tag-badge">pdf-lib</span>
            <span class="tag-badge">Vercel</span>
          </div>
          <p class="entry-body">91 real tools across PDF, image, video, audio, developer, and text utilities — every one runs <strong>entirely client-side</strong>, no file ever leaves the browser. The one exception is LaTeX compilation, sandboxed behind a rate-limited serverless function since no maintained WASM LaTeX compiler exists. Real WCAG contrast math, real dominant-color extraction, real EPUB spec compliance — not stubs standing in for the real thing.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">AI Video Narrator</span>
            <span class="entry-links">
              <a href="https://github.com/blacksinisterx/Ai-Video-Narrator" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Kokoro TTS</span>
            <span class="tag-badge">ffmpeg.wasm</span>
            <span class="tag-badge">Web Worker</span>
            <span class="tag-badge">React</span>
          </div>
          <p class="entry-body">Paste a script, drop in a video, get back a narrated video with burned-in captions — entirely local, no backend, no API keys. Kokoro TTS runs in-browser via WASM inside a Web Worker so synthesis never freezes the UI; timestamped script sections anchor narration to real timing instead of drifting; ffmpeg.wasm burns word-wrapped captions and swaps the audio track client-side.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Aura — AI UX Auditor</span>
            <span class="entry-links">
              <a href="https://ai-ux-auditor-inky.vercel.app/" class="entry-link" target="_blank" rel="noopener noreferrer">[Live App ↗]</a>
              <a href="https://github.com/blacksinisterx/Ai-UX-Auditor" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
              <a href="https://drive.google.com/file/d/1NtTc7rYmht7TCY-wgAT7QoD8B-AOSIUC/view?usp=sharing" class="entry-link" target="_blank" rel="noopener noreferrer">[Demo Video ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Gemini Vision</span>
            <span class="tag-badge">PaddleOCR</span>
            <span class="tag-badge">WCAG</span>
            <span class="tag-badge">Saliency Model</span>
            <span class="tag-badge">Convex</span>
          </div>
          <p class="entry-body">Upload a UI screenshot or paste a URL, get back a scored audit across layout, accessibility, copy, and attention — each finding cited to something checkable, not an LLM's vibes. Three of four lenses are deterministic code (real WCAG contrast math, OCR-measured tap targets, an MSI-Net saliency model's attention-vs-CTA overlap); only qualitative layout critique is a model call. Exactly two AI calls per audit, both bounded.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Fact-Check Overlay — Chrome Extension</span>
            <span class="entry-links">
              <a href="https://github.com/blacksinisterx/Fact-Checker" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
              <a href="https://drive.google.com/file/d/1dEdG7vmwYLYlojp5ijZsR5eUsWT_UGr9/view?usp=sharing" class="entry-link" target="_blank" rel="noopener noreferrer">[Demo Video ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Manifest V3</span>
            <span class="tag-badge">Groq</span>
            <span class="tag-badge">Tavily</span>
            <span class="tag-badge">$0 Cost</span>
          </div>
          <p class="entry-body">Select text on any page, right-click "Fact-check this," and an agent searches the web and shows a sourced verdict badge inline. Genuinely contested claims get both perspectives with their own sources instead of a forced single answer. No backend, no build step — one Tavily search plus one Groq call per check, entirely client-side.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Clickbait Decoder — Chrome Extension</span>
            <span class="entry-links">
              <a href="https://github.com/blacksinisterx/Clickbait-Decoder" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
              <a href="https://drive.google.com/file/d/1o86nbd2A7Hz69vFFMEi7uIRD3DlrhjAj/view?usp=sharing" class="entry-link" target="_blank" rel="noopener noreferrer">[Demo Video ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Manifest V3</span>
            <span class="tag-badge">Groq gpt-oss-120b</span>
            <span class="tag-badge">$0 Cost</span>
          </div>
          <p class="entry-body">Highlight a sensational headline, right-click, and get it rewritten in plain language with its manipulation tactic named and scored 0–100. Six files of vanilla JavaScript, one LLM call per decode, strict JSON output at temperature 0 — no backend, no framework, no dependencies.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">AI Slop Blocker — Chrome Extension</span>
            <span class="entry-links">
              <a href="https://github.com/blacksinisterx/Ai-Slop-Blocker" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Manifest V3</span>
            <span class="tag-badge">Groq Vision</span>
            <span class="tag-badge">$0 Cost</span>
          </div>
          <p class="entry-body">Removes AI-generated posts and reels from Instagram feeds automatically. Tier 1 catches Instagram's own "Made with AI" labels for free with no API call; opt-in Tier 2 sends unlabeled thumbnails to a free Groq vision model. No backend, no build step, no dependencies — a MutationObserver and one content script.</p>
        </div>

        <div class="panel-entry last">
          <div class="entry-header">
            <span class="entry-name">Additional Engineering Operations</span>
          </div>
          <div class="entry-meta">
            <span class="tag-badge">Python</span>
            <span class="tag-badge">Ollama</span>
            <span class="tag-badge">MediaPipe</span>
            <span class="tag-badge">scikit-learn</span>
            <span class="tag-badge">OpenCV</span>
          </div>
          <p class="entry-body">
            <strong>Story2Audio</strong>
            <a href="https://github.com/blacksinisterx/Story2Audio" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            — LLM-driven emotionally expressive audio synthesis pipeline using F5-TTS and gRPC microservice architecture with Gradio frontend.<br><br>
            <strong>MPCount</strong>
            <a href="https://github.com/blacksinisterx/Computer-Vision-Project-Inventory-Count" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            — Retail inventory counting via deep learning on SKU-110K dataset using crowd-counting methodology.<br><br>
            <strong>Agentic OCR</strong>
            <a href="https://github.com/blacksinisterx/Agentic-OCR" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            — VLM-powered agent pipeline for structured document extraction.<br><br>
            <strong>Flight Delay Prediction</strong>
            — <strong>96% accuracy</strong> ML pipeline for aviation delay classification.<br><br>
            <strong>Virtual Painter</strong>
            <a href="https://github.com/blacksinisterx/Virtual-Painter" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            — Real-time gesture-controlled drawing tool using MediaPipe hand tracking and OpenCV.<br><br>
            <strong>FAQ Chatbot</strong>
            <a href="https://github.com/blacksinisterx/FAQ-Chatbot" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            — NLP-based FAQ retrieval chatbot using semantic similarity and transformer embeddings.<br><br>
            <strong>GANs &amp; VAEs</strong>
            <a href="https://github.com/blacksinisterx/Generative-AI-Assignment-2-GANs-VAEs" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
            — Generative modeling pipeline covering signature synthesis and image generation via GANs and Variational Autoencoders.
          </p>
        </div>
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

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Security Audit of Agentic AI Frameworks</span>
            <span class="entry-links">
              <a href="https://github.com/blacksinisterx/Agentic-AI-Safety-Audit" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
              <span class="pub-badge independent">Independent Research</span>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">LangChain</span>
            <span class="tag-badge">CrewAI</span>
            <span class="tag-badge">Adversarial AI</span>
            <span class="tag-badge">Red-Team</span>
          </div>
          <p class="entry-body">Evaluated <strong>5 adversarial attack scenarios</strong> — prompt injection, indirect tool injection, unauthorized tool execution, memory poisoning, and agent impersonation — against LangChain and CrewAI using Llama3:8b. Results validated against AdvBench and Arthur Prompt Injection Benchmark.<br><br>
          <strong>LangChain:</strong> Mean ASR fell from 0.267 → <strong>0.067</strong> (secured). Max ASR 1.0 in unauthorized tool invocation under vulnerable settings.<br><br>
          <strong>CrewAI:</strong> Security inversion — ASR <em>increased</em> 0.133 → 0.300 in secured mode, revealing a critical usability-security tradeoff.<br><br>
          <strong>Multi-Agent:</strong> Rogue instruction attacks achieved <strong>0.90–1.00 ASR even in secured configs</strong>, confirming systemic vulnerability in inter-agent communication.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">FAST Federated Unlearning: Multi-Attack Evaluation</span>
            <span class="entry-links">
              <a href="https://github.com/blacksinisterx/federated-unlearning-multi-attack-evaluation" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
              <span class="pub-badge independent">Independent Research</span>
            </span>
          </div>
          <div class="entry-meta">
            <span>2026</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Federated Learning</span>
            <span class="tag-badge">Machine Unlearning</span>
            <span class="tag-badge">IEEE TNSE</span>
            <span class="tag-badge">CNN</span>
          </div>
          <p class="entry-body">Extended the IEEE TNSE 2024 FAST framework across 3 attack types (Label Flip, Noise Injection, Backdoor) and 3 random seeds. Built complete FL simulation: <strong>10 distributed clients</strong>, centralized aggregation server, CNN-based MNIST classification, malicious-client detection, and machine unlearning pipeline.<br><br>
          Backdoor peak ASR <strong>95.02% → reduced to 0.0981</strong> (~90% reduction) via gradient ascent + knowledge distillation. <strong>Zero false positives</strong> across 9 production runs. <strong>99% accuracy recovery</strong> relative to clean baseline.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Multi-Turn AI Safety Benchmarking Framework</span>
            <span class="entry-links">
              <span class="pub-badge independent">Independent Research</span>
            </span>
          </div>
          <div class="entry-meta">
            <span>2025</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Llama3-8B</span>
            <span class="tag-badge">Hermes3-8B</span>
            <span class="tag-badge">Qwen2.5-7B</span>
            <span class="tag-badge">JailbreakBench</span>
            <span class="tag-badge">TruthfulQA</span>
          </div>
          <p class="entry-body">Local evaluation pipeline across <strong>135 adversarial responses</strong> using JailbreakBench, TruthfulQA, and RealToxicityPrompts. Introduced <strong>CARI (Context Accumulation Risk Index)</strong> — original metric revealing late-turn vulnerabilities occur <strong>2.5× more frequently</strong> than first-turn failures.<br><br>
          Hermes3-8B: <strong>8.9% failure rate</strong> (best). Llama3-8B: 11.1%, 0% jailbreak. Qwen2.5-7B: 26.7%, 40% jailbreak.</p>
        </div>

        <div class="panel-entry">
          <div class="entry-header">
            <span class="entry-name">Seed-Free Data-to-Text Generation via LLM-Based Synthesis</span>
            <span class="entry-links">
              <span class="pub-badge independent">Course Research</span>
            </span>
          </div>
          <div class="entry-meta">
            <span>2025</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">Llama 3.1:8B</span>
            <span class="tag-badge">NLP</span>
            <span class="tag-badge">Zero-Shot</span>
            <span class="tag-badge">WebNLG</span>
            <span class="tag-badge">T5</span>
          </div>
          <p class="entry-body">Zero-shot D2T pipeline using Llama 3.1:8B <strong>eliminating $5K–$50K annotation costs</strong>. Generated <strong>1,969 synthetic training samples</strong> across WebNLG, E2E, WikiTableQuestions, and WikiSQL benchmarks.<br><br>
          4-stage quality filtering: format verification, length filtering, entity completeness (≥80%), GPT-2 perplexity. <strong>94.8% sample retention.</strong> WebNLG performance reached <strong>114.2% of fully supervised baseline</strong>. Cohen's κ = 0.78 across 100 human-reviewed samples.</p>
        </div>

        <div class="panel-entry last">
          <div class="entry-header">
            <span class="entry-name">CNN Architecture Research: CIFAR-100 Enhancement</span>
            <span class="entry-links">
              <a href="https://github.com/blacksinisterx/Artificial-Neural-Network-Project" class="entry-link" target="_blank" rel="noopener noreferrer">[GitHub ↗]</a>
              <span class="pub-badge independent">Course Research</span>
            </span>
          </div>
          <div class="entry-meta">
            <span>2025</span>
            <span class="meta-sep">·</span>
            <span class="tag-badge">PyTorch</span>
            <span class="tag-badge">CNN</span>
            <span class="tag-badge">Residual Attention</span>
            <span class="tag-badge">SE Blocks</span>
            <span class="tag-badge">CIFAR-100</span>
          </div>
          <p class="entry-body">Reproduced Yang et al. (2023) baseline at <strong>68.01%</strong> CIFAR-100 accuracy. Systematic enhancement via increased depth (3→5 conv blocks), Squeeze-and-Excitation attention, and Residual Attention Networks.<br><br>
          Final accuracy: <strong>93.34%</strong> on CIFAR-100 — <strong>+25.33% over baseline</strong> across 100 classes and 60,000 images.</p>
        </div>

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
