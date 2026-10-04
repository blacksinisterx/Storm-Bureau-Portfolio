// Single source of truth for everything the portfolio says about itself.
// Consumed by BOTH the animated mission panels (src/js/missions.js, at runtime)
// and the static, crawlable pages generated at build time
// (scripts/seo/*, via the Vite plugin). Add a project here and it appears in
// the panel, gets its own /projects/<slug> page, and lands in the sitemap.
//
// Project schema (all optional except name/slug/summary/bodyHtml):
//   name        Full display name used in the panel and as the page heading
//   shortName   Short name for breadcrumbs, related links, <title>
//   kind        What it is, in a few words (used in <title>)
//   slug        URL slug -> /projects/<slug> (lowercase, hyphenated, stable!)
//   summary     Plain-text, ~150 chars. Used as meta description and in lists
//   bodyHtml   The panel paragraph (HTML, may contain <strong>)
//   meta        e.g. ["2026"]
//   tags        Technologies
//   links       [{ label, url }]
//   related / relatedResearch   slugs shown as "Related" links
//   why / howItWorks[] / engineering[]   Only render when present; never pad.

export const SITE = {
  url: 'https://storm-bureau-portfolio.vercel.app',
  name: 'Aiza Ali',
  jobTitle: 'Agentic AI Engineer',
  title: 'Aiza Ali | Agentic AI Engineer | Generative AI & AI Automation',
  description:
    'Aiza Ali is an Agentic AI Engineer building multi-agent systems, Generative AI apps, AI automation workflows and AI security tools with LangGraph, CrewAI, MCP and Python.',
  github: 'https://github.com/blacksinisterx',
  linkedin: 'https://www.linkedin.com/in/aiza-ali-03-ai',
  email: 'aiza.ali03@gmail.com',
  ogImage: '/og-image.png',
  resumes: [
    { label: 'AI / ML Engineer', href: '/resume/Aiza_Ali_AI_ML_Engineer.pdf' },
    { label: 'Generative AI Engineer', href: '/resume/Aiza_Ali_Generative_AI_Engineer.pdf' },
    { label: 'Automation AI Engineer', href: '/resume/Aiza_Ali_Automation_AI_Engineer.pdf' },
  ],
}

export const EXPERIENCE = [
  {
    "name": "Teaching Assistant — Agentic AI",
    "links": [],
    "pub": null,
    "meta": [
      "Jan 2026 – Jun 2026",
      "FAST-NUCES",
      "Islamabad"
    ],
    "tags": [
      "B.S. Program",
      "Agentic AI",
      "Multi-Agent Systems",
      "LLMs"
    ],
    "bodyHtml": "Assisted in delivering course content on <strong>LLM-based autonomous agents</strong>, multi-agent systems, and tool-use frameworks for undergraduate students (Spring 2026). Supported student evaluations and mentored on agentic system implementation."
  },
  {
    "name": "Teaching Assistant — Applied Programming",
    "links": [],
    "pub": null,
    "meta": [
      "Aug 2025 – Dec 2025",
      "FAST-NUCES",
      "Islamabad"
    ],
    "tags": [
      "M.S. Program",
      "Python",
      "Computing Fundamentals"
    ],
    "bodyHtml": "Graded assignments and mentored <strong>graduate (M.S.) students</strong> on applied programming and computing fundamentals (Fall 2025)."
  },
  {
    "name": "AI Engineering Intern",
    "links": [],
    "pub": null,
    "meta": [
      "Jul – Aug 2024",
      "LMKR",
      "Islamabad, Pakistan"
    ],
    "tags": [
      "OpenCV",
      "dlib",
      "Flask",
      "MySQL"
    ],
    "bodyHtml": "Built real-time <strong>facial recognition and geolocation security system</strong> achieving <strong>90% identification accuracy</strong>. Integrated MySQL database and geofence enforcement for laptop access control based on webcam identification and office geolocation."
  },
  {
    "name": "Fellow: Game Artist & Designer",
    "links": [],
    "pub": null,
    "meta": [
      "Jun – Jul 2023",
      "Mindstorm Studios",
      "Lahore, Pakistan"
    ],
    "tags": [
      "Blender",
      "Unity"
    ],
    "bodyHtml": "<strong>Won 2nd place</strong> in Rookie Game Jam. Designed and shipped hyper-casual game <em>Tower Guardian</em> with Blender 3D assets. Applied 3D modeling to create high-quality assets and optimized game mechanics for cohesive player experience."
  }
]

export const PROJECTS = [
  {
    "name": "DetectifAI — Intelligent Surveillance Platform",
    "links": [
      {
        "label": "Demo Video",
        "url": "https://drive.google.com/file/d/1ZpO-nzMJUw8zg00oiZCB-ZGMa06_vxou/view?usp=sharing"
      }
    ],
    "pub": null,
    "meta": [
      "2025 – 2026",
      "Final Year Project"
    ],
    "tags": [
      "YOLO",
      "CLIP",
      "FaceNet",
      "FastAPI",
      "React",
      "MongoDB",
      "MinIO"
    ],
    "bodyHtml": "<strong>Multimodal CV+NLP platform</strong> for real-time CCTV threat detection. <strong>YOLO</strong> detection module identifies weapons, intrusions, and behavioral anomalies. <strong>CLIP-based vision-language pipeline</strong> enables natural language queries against surveillance footage — operators may search \"person near entrance\" and receive indexed clips. <strong>FaceNet</strong> identity tracking associates recurring individuals across camera feeds. NLP incident reporting generates structured threat summaries with keyframes, risk indicators, and searchable metadata. Backend: <strong>MongoDB</strong> for event logs, <strong>MinIO</strong> for video clip storage, RTSP stream integration.",
    "slug": "detectifai",
    "shortName": "DetectifAI",
    "kind": "Intelligent Surveillance Platform",
    "summary": "Multimodal computer-vision and NLP platform for real-time CCTV threat detection, using YOLO, CLIP semantic search and FaceNet identity tracking.",
    "related": [
      "aura-ai-ux-auditor",
      "ai-video-narrator",
      "agentic-airspace-copilot"
    ]
  },
  {
    "name": "Secure Multi-Tenant Agentic RAG System",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Multi-Tenant-Agentic-RAG-System"
      }
    ],
    "pub": null,
    "meta": [
      "2025"
    ],
    "tags": [
      "LangChain",
      "CrewAI",
      "RAG",
      "Security"
    ],
    "bodyHtml": "CLI-based <strong>multi-tenant RAG architecture</strong> with tenant isolation, ACL enforcement, PII masking, and <strong>prompt injection detection</strong>. Buffer and summary memory modes implemented with auditable logging. Strict policy guards enforced at execution level. <strong>Passed red-team evaluations</strong> with full audit trail.",
    "slug": "secure-multi-tenant-agentic-rag",
    "shortName": "Secure Multi-Tenant Agentic RAG",
    "kind": "Security-First RAG System",
    "summary": "CLI multi-tenant agentic RAG system with tenant isolation, ACL enforcement, PII masking and prompt-injection detection, built with LangChain and CrewAI.",
    "related": [
      "exploit-path-tracer",
      "deposition-contradiction-finder",
      "agentic-airspace-copilot"
    ],
    "relatedResearch": [
      "security-audit-agentic-ai-frameworks"
    ]
  },
  {
    "name": "LLM-Driven Disaster Response — Multi-Agent Simulation",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/CrisSim-Multi-Agent-Simulation"
      }
    ],
    "pub": null,
    "meta": [
      "2025"
    ],
    "tags": [
      "ReAct",
      "Reflexion",
      "CoT",
      "LangGraph"
    ],
    "bodyHtml": "Heterogeneous autonomous agent system simulating <strong>medic and drone coordination</strong> across earthquake scenarios. Benchmarked <strong>ReAct, Reflexion, and Chain-of-Thought</strong> reasoning frameworks under realistic hardware constraints (battery, debris). GUI metrics dashboard built for cooperation analysis and multi-agent strategy evaluation.",
    "slug": "disaster-response-multi-agent-simulation",
    "shortName": "Disaster Response Multi-Agent Simulation",
    "kind": "LLM Multi-Agent System",
    "summary": "Multi-agent simulation of medic and drone coordination in earthquake scenarios, benchmarking ReAct, Reflexion and Chain-of-Thought reasoning.",
    "related": [
      "agentic-airspace-copilot",
      "secure-multi-tenant-agentic-rag",
      "exploit-path-tracer"
    ],
    "relatedResearch": [
      "security-audit-agentic-ai-frameworks"
    ]
  },
  {
    "name": "Agentic Airspace Copilot",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/sincera315/Assignment3_Agentic_AI_N8N"
      }
    ],
    "pub": null,
    "meta": [
      "2025"
    ],
    "tags": [
      "CrewAI",
      "LangGraph",
      "OpenSky API",
      "MCP"
    ],
    "bodyHtml": "<strong>Live flight anomaly detection</strong> with real-time data via OpenSky API. CrewAI/LangGraph orchestration with MCP tool integration. Snapshot caching and graceful API fallback implemented for operational resilience. Delivered comprehensive technical report with full evaluation.",
    "slug": "agentic-airspace-copilot",
    "shortName": "Agentic Airspace Copilot",
    "kind": "Flight Anomaly Detection",
    "summary": "Live flight-anomaly detection on OpenSky data, orchestrated with CrewAI and LangGraph and wired to MCP tools, with snapshot caching and API fallback.",
    "related": [
      "disaster-response-multi-agent-simulation",
      "secure-multi-tenant-agentic-rag",
      "exploit-path-tracer"
    ],
    "relatedResearch": [
      "security-audit-agentic-ai-frameworks"
    ]
  },
  {
    "name": "Exploit-Path Tracer — AI Security Agent",
    "links": [
      {
        "label": "Live App",
        "url": "https://exploit-path-tracer.vercel.app/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Exploit-Path-Tracer"
      },
      {
        "label": "Demo Video",
        "url": "https://drive.google.com/file/d/1NzR4yL50rjf30r57wbeQ_zxe80S8z9vu/view?usp=sharing"
      }
    ],
    "pub": null,
    "meta": [
      "2026"
    ],
    "tags": [
      "Semgrep",
      "AST Analysis",
      "LangGraph",
      "Next.js",
      "Supabase"
    ],
    "bodyHtml": "Traces real multi-hop taint paths through an uploaded codebase — <strong>Semgrep</strong> anchors source/sink points, a custom Python AST tool builds the cross-function call graph, and an LLM reasons hop-by-hop over the real source to tell a genuine sanitizer from a cosmetic no-op. Confirmed findings get an auto-drafted PoC and fix diff. Scans run as on-demand GitHub Actions jobs against uploaded repos.",
    "slug": "exploit-path-tracer",
    "shortName": "Exploit-Path Tracer",
    "kind": "AI Security Agent",
    "summary": "AI security agent that traces multi-hop taint paths with Semgrep, a Python AST call graph and LLM reasoning to tell real sanitizers from cosmetic ones.",
    "related": [
      "deposition-contradiction-finder",
      "secure-multi-tenant-agentic-rag",
      "aura-ai-ux-auditor"
    ],
    "relatedResearch": [
      "security-audit-agentic-ai-frameworks",
      "multi-turn-ai-safety-benchmarking"
    ],
    "why": "Source-to-sink pattern matching is what any linter does. The point of this project is the hop-by-hop reasoning: given a flow that looks mitigated, can the agent tell a real sanitizer from a cosmetic no-op that only looks like one? A confirmed vulnerability versus a correctly dismissed false positive is the whole product.",
    "howItWorks": [
      "Upload a .zip of the codebase.",
      "Semgrep OSS finds candidate source and sink points with high precision.",
      "A custom Python ast tool walks the call graph to connect a source to a sink through intermediate functions.",
      "An LLM (via Groq) reads the real source at each hop and judges it as source, tainted, sanitized or sink.",
      "Confirmed findings get a drafted proof-of-concept and a fix diff."
    ],
    "engineering": [
      "Semgrep’s taint mode is intra-procedural, so it cannot follow a value across function calls. The AST call-graph tool exists to fill exactly that gap.",
      "Scans run as on-demand GitHub Actions jobs against uploaded repos, with live progress streamed to the browser through Supabase Realtime.",
      "Scope is a static, defensive code-review tool for code you upload, not a live attack tool."
    ]
  },
  {
    "name": "Deposition Contradiction Finder — AI Litigation-Prep Agent",
    "links": [
      {
        "label": "Live App",
        "url": "https://deposition-contradiction-finder.vercel.app/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Deposition-Contradiction-Finder"
      },
      {
        "label": "Demo Video",
        "url": "https://drive.google.com/file/d/1tC7d5pkKdwO72XPcNAfZ__udmluTmhdJ/view?usp=sharing"
      }
    ],
    "pub": null,
    "meta": [
      "2026"
    ],
    "tags": [
      "LLM Agents",
      "Next.js",
      "Supabase",
      "Groq"
    ],
    "bodyHtml": "Ingests multiple witness depositions from the same case, builds per-witness timelines, and cross-references statements to flag contradictions backed by exact page/line citations. A deterministic regex parser anchors every citation to the real transcript so the LLM can never invent one; a separate cross-reference pass tells a genuine contradiction apart from statements that only sound alike.",
    "slug": "deposition-contradiction-finder",
    "shortName": "Deposition Contradiction Finder",
    "kind": "AI Litigation-Prep Agent",
    "summary": "AI litigation-prep agent that cross-references witness depositions and flags contradictions with exact page and line citations.",
    "related": [
      "exploit-path-tracer",
      "secure-multi-tenant-agentic-rag",
      "aura-ai-ux-auditor"
    ],
    "why": "Finding two statements that share a keyword is easy. The hard part is telling statements that genuinely conflict from statements that only sound alike but refer to different facts, which needs multi-document memory and structured comparison rather than a single-pass chat response.",
    "howItWorks": [
      "Upload deposition transcripts in the standard [page:line] court-reporter format.",
      "A deterministic regex parser extracts the exact page, line, speaker and text of every exchange.",
      "An LLM extracts discrete factual claims per document, tagged by topic and by who each claim is about.",
      "Claims are grouped deterministically by shared topic vocabulary or shared subject, with no extra LLM calls.",
      "An LLM cross-references each candidate pair as confirmed, consistent or needs-review, with its reasoning.",
      "Per-witness timelines and contradictions are persisted and shown live."
    ],
    "engineering": [
      "The LLM never invents a citation. It refers to claims by index into a list the parser already produced, and the real page and line are stitched back on from the parser’s own output.",
      "Each claim carries an explicit about-person tag, because a witness describing their own status rarely names themselves while another witness always does. Keyword tuning alone could not close that gap.",
      "Scope is a litigation-prep research aid for transcripts you upload, not a substitute for attorney review."
    ]
  },
  {
    "name": "ToolSuite — Privacy-First File & Media Toolbox",
    "links": [
      {
        "label": "Live App",
        "url": "https://multitoolsuite.vercel.app/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/toolsuite"
      }
    ],
    "pub": null,
    "meta": [
      "2026"
    ],
    "tags": [
      "React",
      "ffmpeg.wasm",
      "pdf-lib",
      "Vercel"
    ],
    "bodyHtml": "91 real tools across PDF, image, video, audio, developer, and text utilities — every one runs <strong>entirely client-side</strong>, no file ever leaves the browser. The one exception is LaTeX compilation, sandboxed behind a rate-limited serverless function since no maintained WASM LaTeX compiler exists. Real WCAG contrast math, real dominant-color extraction, real EPUB spec compliance — not stubs standing in for the real thing.",
    "slug": "toolsuite",
    "shortName": "ToolSuite",
    "kind": "Privacy-First Browser Toolbox",
    "summary": "A privacy-first toolbox of PDF, image, video, audio, developer and text tools that run entirely client-side, so no file leaves the browser.",
    "related": [
      "ai-video-narrator",
      "aura-ai-ux-auditor",
      "fact-check-overlay"
    ],
    "why": "Most online file converters upload your file to someone else’s server. ToolSuite does the same jobs in the browser tab instead, so there is nothing to upload, store or trust.",
    "engineering": [
      "Video and audio tools run on ffmpeg.wasm, PDF tools on pdf-lib and PDF.js, and OCR on tesseract.js, all client-side.",
      "LaTeX is the one server call: it is compiled by Tectonic in a rate-limited serverless function, because no maintained WASM LaTeX compiler exists.",
      "Tools are real implementations rather than stubs: WCAG contrast math, dominant-colour extraction, EPUB output that follows the spec (mimetype first, spine order read from the OPF), and a coordinate map covering every IANA time zone.",
      "Long-running video jobs are guarded by a stall detector rather than a flat timeout, so a slow encode that is still making progress is not killed."
    ]
  },
  {
    "name": "AI Video Narrator",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Ai-Video-Narrator"
      }
    ],
    "pub": null,
    "meta": [
      "2026"
    ],
    "tags": [
      "Kokoro TTS",
      "ffmpeg.wasm",
      "Web Worker",
      "React"
    ],
    "bodyHtml": "Paste a script, drop in a video, get back a narrated video with burned-in captions — entirely local, no backend, no API keys. Kokoro TTS runs in-browser via WASM inside a Web Worker so synthesis never freezes the UI; timestamped script sections anchor narration to real timing instead of drifting; ffmpeg.wasm burns word-wrapped captions and swaps the audio track client-side.",
    "slug": "ai-video-narrator",
    "shortName": "AI Video Narrator",
    "kind": "In-Browser Narration and Captions",
    "summary": "Narrated video generator that runs fully in the browser: Kokoro TTS in a Web Worker plus ffmpeg.wasm for burned-in captions, with no backend or API keys.",
    "related": [
      "toolsuite",
      "detectifai",
      "aura-ai-ux-auditor"
    ],
    "why": "Turning a script and a video into a narrated, captioned video normally means cloud TTS and uploads. This version keeps everything in the browser tab, with no API keys, no cloud calls and no uploads.",
    "howItWorks": [
      "The script is parsed into timed sections, and bracketed [MM:SS] headings become real timing anchors.",
      "Kokoro TTS synthesizes each chunk locally (ONNX via WASM) inside a Web Worker.",
      "Narration is placed at each section’s real timestamp, with silence inserted to align it, rather than concatenated from zero.",
      "ffmpeg.wasm swaps the video’s audio track and burns word-wrapped captions with one drawtext filter per chunk."
    ],
    "engineering": [
      "It uses the single-threaded ffmpeg.wasm core. The multi-threaded core hung in testing while the single-threaded one encoded the same clip in under a second.",
      "Captions use drawtext instead of the subtitles filter, which silently rendered no text in testing.",
      "TTS runs in a Web Worker because synthesizing inline froze the entire tab for the duration of every chunk.",
      "When narration and video lengths differ, the shorter one is padded rather than trimmed, so a mismatch never loses footage or cuts off a sentence.",
      "Known limit: encode speed drops as caption count grows. A 4:49 video with 19 captions encoded at about 0.65× realtime."
    ]
  },
  {
    "name": "Aura — AI UX Auditor",
    "links": [
      {
        "label": "Live App",
        "url": "https://ai-ux-auditor-inky.vercel.app/"
      },
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Ai-UX-Auditor"
      },
      {
        "label": "Demo Video",
        "url": "https://drive.google.com/file/d/1NtTc7rYmht7TCY-wgAT7QoD8B-AOSIUC/view?usp=sharing"
      }
    ],
    "pub": null,
    "meta": [
      "2026"
    ],
    "tags": [
      "Gemini Vision",
      "PaddleOCR",
      "WCAG",
      "Saliency Model",
      "Convex"
    ],
    "bodyHtml": "Upload a UI screenshot or paste a URL, get back a scored audit across layout, accessibility, copy, and attention — each finding cited to something checkable, not an LLM's vibes. Three of four lenses are deterministic code (real WCAG contrast math, OCR-measured tap targets, an MSI-Net saliency model's attention-vs-CTA overlap); only qualitative layout critique is a model call. Exactly two AI calls per audit, both bounded.",
    "slug": "aura-ai-ux-auditor",
    "shortName": "Aura",
    "kind": "AI UX Auditor",
    "summary": "AI UX auditor that scores layout, accessibility, copy and attention using real WCAG math, OCR and a saliency model, with just two bounded AI calls.",
    "related": [
      "exploit-path-tracer",
      "toolsuite",
      "deposition-contradiction-finder"
    ],
    "why": "Vision models are good at qualitative judgment but unreliable at quantitative judgment such as exact contrast ratios, pixel dimensions or where attention peaks, and an audit tool that fabricates those numbers is worse than useless. So the work is split: three of the four lenses are deterministic code, and only the qualitative layout critique is an LLM call.",
    "howItWorks": [
      "Input is a screenshot upload or a URL, captured full-page with Playwright and SSRF-validated.",
      "PaddleOCR extracts text and pixel bounding boxes.",
      "A rule book computes WCAG contrast from sampled pixel colours and checks 44×44px tap targets.",
      "An MSI-Net saliency model measures attention against the likely primary call-to-action.",
      "One Gemini vision call critiques hierarchy, whitespace and the CTA, and one Groq call writes the executive summary and copy rewrites.",
      "The report renders an issue overlay, a saliency heatmap and a “see it fixed” contrast preview."
    ],
    "engineering": [
      "Exactly two AI calls per audit, both bounded.",
      "The “see it fixed” preview is deterministic pixel recolouring computed to just clear the WCAG threshold, not AI image generation, which was unavailable on the free tier when tested.",
      "The vision model was chosen by testing alternatives: a free auto-router gave shallow critiques, and Groq’s vision-capable reasoning model never converged to structured JSON."
    ]
  },
  {
    "name": "Fact-Check Overlay — Chrome Extension",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Fact-Checker"
      },
      {
        "label": "Demo Video",
        "url": "https://drive.google.com/file/d/1dEdG7vmwYLYlojp5ijZsR5eUsWT_UGr9/view?usp=sharing"
      }
    ],
    "pub": null,
    "meta": [
      "2026"
    ],
    "tags": [
      "Manifest V3",
      "Groq",
      "Tavily",
      "$0 Cost"
    ],
    "bodyHtml": "Select text on any page, right-click \"Fact-check this,\" and an agent searches the web and shows a sourced verdict badge inline. Genuinely contested claims get both perspectives with their own sources instead of a forced single answer. No backend, no build step — one Tavily search plus one Groq call per check, entirely client-side.",
    "slug": "fact-check-overlay",
    "shortName": "Fact-Check Overlay",
    "kind": "Chrome Extension",
    "summary": "Chrome extension that fact-checks selected text with a Tavily search and one Groq call, showing a sourced verdict inline, with both sides for contested claims.",
    "related": [
      "clickbait-decoder",
      "ai-slop-blocker",
      "deposition-contradiction-finder"
    ],
    "howItWorks": [
      "Select text on any page and choose “Fact-check this” from the right-click menu.",
      "The background service worker runs one Tavily web search for up to five sources.",
      "One Groq call returns strict JSON: a verdict of true, false, misleading, unverified or disputed, with confidence, reasoning and sources.",
      "A card renders beside the selection. Disputed claims show two perspectives, each with its own sources."
    ],
    "engineering": [
      "Manifest V3 with no backend: API keys stay in chrome.storage.local and requests go straight to Groq and Tavily.",
      "The content script is injected on demand through activeTab and scripting, so it works on tabs that were already open.",
      "The last 50 checks are kept locally and shown in the popup."
    ]
  },
  {
    "name": "Clickbait Decoder — Chrome Extension",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Clickbait-Decoder"
      },
      {
        "label": "Demo Video",
        "url": "https://drive.google.com/file/d/1o86nbd2A7Hz69vFFMEi7uIRD3DlrhjAj/view?usp=sharing"
      }
    ],
    "pub": null,
    "meta": [
      "2026"
    ],
    "tags": [
      "Manifest V3",
      "Groq gpt-oss-120b",
      "$0 Cost"
    ],
    "bodyHtml": "Highlight a sensational headline, right-click, and get it rewritten in plain language with its manipulation tactic named and scored 0–100. Six files of vanilla JavaScript, one LLM call per decode, strict JSON output at temperature 0 — no backend, no framework, no dependencies.",
    "slug": "clickbait-decoder",
    "shortName": "Clickbait Decoder",
    "kind": "Chrome Extension",
    "summary": "Chrome extension that rewrites a clickbait headline in plain language, names its manipulation tactic and scores it 0–100 with one LLM call.",
    "related": [
      "fact-check-overlay",
      "ai-slop-blocker",
      "toolsuite"
    ],
    "howItWorks": [
      "Select a headline on any page and choose “Decode this headline” from the right-click menu.",
      "One Groq call at temperature 0 returns strict JSON.",
      "A card shows a plain-language rewrite, the named manipulation tactic and a 0–100 clickbait score."
    ],
    "engineering": [
      "Six files of vanilla JavaScript with no build step and no dependencies.",
      "There is no search step: rewriting and classifying a headline is a pure language task, so a single call keeps it near-instant.",
      "Malformed model output falls back to a safe default, so the card always renders something.",
      "On-demand injection through activeTab avoids the “read your data on all websites” install warning."
    ]
  },
  {
    "name": "AI Slop Blocker — Chrome Extension",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Ai-Slop-Blocker"
      }
    ],
    "pub": null,
    "meta": [
      "2026"
    ],
    "tags": [
      "Manifest V3",
      "Groq Vision",
      "$0 Cost"
    ],
    "bodyHtml": "Removes AI-generated posts and reels from Instagram feeds automatically. Tier 1 catches Instagram's own \"Made with AI\" labels for free with no API call; opt-in Tier 2 sends unlabeled thumbnails to a free Groq vision model. No backend, no build step, no dependencies — a MutationObserver and one content script.",
    "slug": "ai-slop-blocker",
    "shortName": "AI Slop Blocker",
    "kind": "Chrome Extension",
    "summary": "Chrome extension that hides AI-generated Instagram posts, using Instagram’s own AI labels for free plus an opt-in vision-model check.",
    "related": [
      "fact-check-overlay",
      "clickbait-decoder",
      "detectifai"
    ],
    "howItWorks": [
      "A content script on instagram.com watches the feed with a MutationObserver.",
      "Tier 1 removes posts carrying Instagram’s own “AI info” or “Made with AI” label, with no API call.",
      "Tier 2 is opt-in: thumbnails of unlabeled posts are sent to a free Groq vision model."
    ],
    "engineering": [
      "Flagged posts are hidden with display:none rather than removed from the DOM, because deleting nodes out from under Instagram’s React app crashes its reconciliation.",
      "Each scanned post is stamped with a dataset flag instead of tracked in an ID map, so deduplication needs no extra state.",
      "Tier 2 calls go through a sequential queue to stay inside free-tier rate limits.",
      "There is no background service worker: a content script with host permission can call the API directly."
    ]
  }
]

// "Additional Engineering Operations": a single panel entry that lists several
// smaller repos inline. Rendered on /projects as its own section.
export const EXTRA_PROJECTS = {
  "name": "Additional Engineering Operations",
  "links": [],
  "pub": null,
  "meta": [],
  "tags": [
    "Python",
    "Ollama",
    "MediaPipe",
    "scikit-learn",
    "OpenCV"
  ],
  "bodyHtml": "<strong>Story2Audio</strong>\n            <a href=\"https://github.com/blacksinisterx/Story2Audio\" class=\"entry-link\" target=\"_blank\" rel=\"noopener noreferrer\">[GitHub ↗]</a>\n            — LLM-driven emotionally expressive audio synthesis pipeline using F5-TTS and gRPC microservice architecture with Gradio frontend.<br><br>\n            <strong>MPCount</strong>\n            <a href=\"https://github.com/blacksinisterx/Computer-Vision-Project-Inventory-Count\" class=\"entry-link\" target=\"_blank\" rel=\"noopener noreferrer\">[GitHub ↗]</a>\n            — Retail inventory counting via deep learning on SKU-110K dataset using crowd-counting methodology.<br><br>\n            <strong>Agentic OCR</strong>\n            <a href=\"https://github.com/blacksinisterx/Agentic-OCR\" class=\"entry-link\" target=\"_blank\" rel=\"noopener noreferrer\">[GitHub ↗]</a>\n            — VLM-powered agent pipeline for structured document extraction.<br><br>\n            <strong>Flight Delay Prediction</strong>\n            — <strong>96% accuracy</strong> ML pipeline for aviation delay classification.<br><br>\n            <strong>Virtual Painter</strong>\n            <a href=\"https://github.com/blacksinisterx/Virtual-Painter\" class=\"entry-link\" target=\"_blank\" rel=\"noopener noreferrer\">[GitHub ↗]</a>\n            — Real-time gesture-controlled drawing tool using MediaPipe hand tracking and OpenCV.<br><br>\n            <strong>FAQ Chatbot</strong>\n            <a href=\"https://github.com/blacksinisterx/FAQ-Chatbot\" class=\"entry-link\" target=\"_blank\" rel=\"noopener noreferrer\">[GitHub ↗]</a>\n            — NLP-based FAQ retrieval chatbot using semantic similarity and transformer embeddings.<br><br>\n            <strong>GANs &amp; VAEs</strong>\n            <a href=\"https://github.com/blacksinisterx/Generative-AI-Assignment-2-GANs-VAEs\" class=\"entry-link\" target=\"_blank\" rel=\"noopener noreferrer\">[GitHub ↗]</a>\n            — Generative modeling pipeline covering signature synthesis and image generation via GANs and Variational Autoencoders."
}

export const RESEARCH = [
  {
    "name": "Security Audit of Agentic AI Frameworks",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Agentic-AI-Safety-Audit"
      }
    ],
    "pub": {
      "kind": "independent",
      "text": "Independent Research"
    },
    "meta": [
      "2026"
    ],
    "tags": [
      "LangChain",
      "CrewAI",
      "Adversarial AI",
      "Red-Team"
    ],
    "bodyHtml": "Evaluated <strong>5 adversarial attack scenarios</strong> — prompt injection, indirect tool injection, unauthorized tool execution, memory poisoning, and agent impersonation — against LangChain and CrewAI using Llama3:8b. Results validated against AdvBench and Arthur Prompt Injection Benchmark.<br><br>\n          <strong>LangChain:</strong> Mean ASR fell from 0.267 → <strong>0.067</strong> (secured). Max ASR 1.0 in unauthorized tool invocation under vulnerable settings.<br><br>\n          <strong>CrewAI:</strong> Security inversion — ASR <em>increased</em> 0.133 → 0.300 in secured mode, revealing a critical usability-security tradeoff.<br><br>\n          <strong>Multi-Agent:</strong> Rogue instruction attacks achieved <strong>0.90–1.00 ASR even in secured configs</strong>, confirming systemic vulnerability in inter-agent communication.",
    "slug": "security-audit-agentic-ai-frameworks",
    "shortName": "Security Audit of Agentic AI Frameworks",
    "summary": "Red-team evaluation of LangChain and CrewAI against five attack scenarios, finding a CrewAI security inversion and 0.90–1.00 ASR for rogue multi-agent instructions.",
    "relatedProjects": [
      "secure-multi-tenant-agentic-rag",
      "exploit-path-tracer",
      "agentic-airspace-copilot"
    ],
    "relatedResearch": [
      "multi-turn-ai-safety-benchmarking"
    ]
  },
  {
    "name": "FAST Federated Unlearning: Multi-Attack Evaluation",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/federated-unlearning-multi-attack-evaluation"
      }
    ],
    "pub": {
      "kind": "independent",
      "text": "Independent Research"
    },
    "meta": [
      "2026"
    ],
    "tags": [
      "Federated Learning",
      "Machine Unlearning",
      "IEEE TNSE",
      "CNN"
    ],
    "bodyHtml": "Extended the IEEE TNSE 2024 FAST framework across 3 attack types (Label Flip, Noise Injection, Backdoor) and 3 random seeds. Built complete FL simulation: <strong>10 distributed clients</strong>, centralized aggregation server, CNN-based MNIST classification, malicious-client detection, and machine unlearning pipeline.<br><br>\n          Backdoor peak ASR <strong>95.02% → reduced to 0.0981</strong> (~90% reduction) via gradient ascent + knowledge distillation. <strong>Zero false positives</strong> across 9 production runs. <strong>99% accuracy recovery</strong> relative to clean baseline.",
    "slug": "federated-unlearning-multi-attack-evaluation",
    "shortName": "Federated Unlearning: Multi-Attack Evaluation",
    "summary": "Extends the IEEE TNSE 2024 FAST framework across three attack types, cutting backdoor attack success rate by about 90% with zero false positives.",
    "relatedProjects": [],
    "relatedResearch": [
      "security-audit-agentic-ai-frameworks"
    ]
  },
  {
    "name": "Multi-Turn AI Safety Benchmarking Framework",
    "links": [],
    "pub": {
      "kind": "independent",
      "text": "Independent Research"
    },
    "meta": [
      "2025"
    ],
    "tags": [
      "Llama3-8B",
      "Hermes3-8B",
      "Qwen2.5-7B",
      "JailbreakBench",
      "TruthfulQA"
    ],
    "bodyHtml": "Local evaluation pipeline across <strong>135 adversarial responses</strong> using JailbreakBench, TruthfulQA, and RealToxicityPrompts. Introduced <strong>CARI (Context Accumulation Risk Index)</strong> — original metric revealing late-turn vulnerabilities occur <strong>2.5× more frequently</strong> than first-turn failures.<br><br>\n          Hermes3-8B: <strong>8.9% failure rate</strong> (best). Llama3-8B: 11.1%, 0% jailbreak. Qwen2.5-7B: 26.7%, 40% jailbreak.",
    "slug": "multi-turn-ai-safety-benchmarking",
    "shortName": "Multi-Turn AI Safety Benchmarking Framework",
    "summary": "Local multi-turn safety benchmark over 135 adversarial responses that introduces CARI, a Context Accumulation Risk Index, showing late-turn failures happen 2.5× more often.",
    "relatedProjects": [
      "exploit-path-tracer",
      "secure-multi-tenant-agentic-rag"
    ],
    "relatedResearch": [
      "security-audit-agentic-ai-frameworks"
    ]
  },
  {
    "name": "Seed-Free Data-to-Text Generation via LLM-Based Synthesis",
    "links": [],
    "pub": {
      "kind": "independent",
      "text": "Course Research"
    },
    "meta": [
      "2025"
    ],
    "tags": [
      "Llama 3.1:8B",
      "NLP",
      "Zero-Shot",
      "WebNLG",
      "T5"
    ],
    "bodyHtml": "Zero-shot D2T pipeline using Llama 3.1:8B <strong>eliminating $5K–$50K annotation costs</strong>. Generated <strong>1,969 synthetic training samples</strong> across WebNLG, E2E, WikiTableQuestions, and WikiSQL benchmarks.<br><br>\n          4-stage quality filtering: format verification, length filtering, entity completeness (≥80%), GPT-2 perplexity. <strong>94.8% sample retention.</strong> WebNLG performance reached <strong>114.2% of fully supervised baseline</strong>. Cohen's κ = 0.78 across 100 human-reviewed samples.",
    "slug": "seed-free-data-to-text-generation",
    "shortName": "Seed-Free Data-to-Text Generation",
    "summary": "Zero-shot data-to-text pipeline using Llama 3.1 8B that generated 1,969 synthetic training samples and reached 114.2% of a fully supervised baseline on WebNLG.",
    "relatedProjects": [],
    "relatedResearch": [
      "multi-turn-ai-safety-benchmarking"
    ]
  },
  {
    "name": "CNN Architecture Research: CIFAR-100 Enhancement",
    "links": [
      {
        "label": "GitHub",
        "url": "https://github.com/blacksinisterx/Artificial-Neural-Network-Project"
      }
    ],
    "pub": {
      "kind": "independent",
      "text": "Course Research"
    },
    "meta": [
      "2025"
    ],
    "tags": [
      "PyTorch",
      "CNN",
      "Residual Attention",
      "SE Blocks",
      "CIFAR-100"
    ],
    "bodyHtml": "Reproduced Yang et al. (2023) baseline at <strong>68.01%</strong> CIFAR-100 accuracy. Systematic enhancement via increased depth (3→5 conv blocks), Squeeze-and-Excitation attention, and Residual Attention Networks.<br><br>\n          Final accuracy: <strong>93.34%</strong> on CIFAR-100 — <strong>+25.33% over baseline</strong> across 100 classes and 60,000 images.",
    "slug": "cifar-100-cnn-architecture-research",
    "shortName": "CNN Architecture Research: CIFAR-100",
    "summary": "CNN enhancement study on CIFAR-100 that lifts a reproduced 68.01% baseline to 93.34% using added depth, Squeeze-and-Excitation attention and Residual Attention Networks.",
    "relatedProjects": [],
    "relatedResearch": [
      "seed-free-data-to-text-generation"
    ]
  }
]

// Future technical write-ups. Empty on purpose: add real articles here and
// /research/<slug> pages + sitemap entries are generated automatically.
// { slug, title, description, date: 'YYYY-MM-DD', bodyHtml, relatedProjects: [], relatedResearch: [] }
export const ARTICLES = []

export const SKILLS = [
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
  ]
