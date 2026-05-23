# BUREAU FILE — AIZA

**Classified intelligence bureau-themed portfolio** for Aiza Ali — AI Security Researcher & Computer Science student at FAST-NUCES (Expected Jun 2026).

**Live site:** https://storm-bureau-portfolio.vercel.app/

---

## Overview

The recruiter plays the role of an intelligence analyst reviewing a classified dossier. Five "missions" map to resume sections: subject profile, capabilities assessment, field operations (projects), research archives, and secure contact. A boot sequence plays on first visit; professional mode strips the aesthetic while preserving all content.

---

## Stack

| Layer | Tech |
|---|---|
| Build | [Vite 5](https://vitejs.dev) (vanilla JS, no framework) |
| Animations | [GSAP 3.12](https://greensock.com/gsap/) |
| Fonts | Google Fonts — Syne, JetBrains Mono, DM Sans |
| Contact form | [Formspree](https://formspree.io) |
| Deployment | [Vercel](https://vercel.com) |

---

## Local Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview production build
```

---

## Project Structure

```
storm-bureau/
├── public/
│   ├── assets/
│   │   ├── character/          # Character expression images (idle/look/blink/focus)
│   │   ├── scenes/             # Mission panel background images (mission-01 → 05)
│   │   ├── emblem.svg          # Bureau emblem
│   │   └── stamp.svg           # Classified stamp
│   ├── 404.html                # Standalone 404 page with neural canvas
│   ├── favicon.svg
│   └── og-image.svg            # OpenGraph social preview (1200×630)
├── src/
│   ├── js/
│   │   ├── main.js             # Entry point — cursor, clock, professional mode, init
│   │   ├── boot.js             # Boot sequence (typewriter, progress bar, shatter)
│   │   ├── missions.js         # Mission panel content + open/close + skill bars + contact terminal
│   │   ├── character.js        # Character expression system with crossfade
│   │   ├── particles.js        # Neural network canvas + speed lines
│   │   └── animations.js       # Ambient glitch timer
│   └── styles/
│       ├── tokens.css          # All CSS custom properties (design tokens)
│       ├── layout.css          # CSS Grid layout + responsive breakpoints
│       ├── components.css      # All component styles
│       ├── typography.css      # Type scale
│       ├── animations.css      # Keyframe definitions
│       └── main.css            # Global resets + custom cursor + scrollbars
├── index.html
├── vite.config.js
└── vercel.json                 # Build config + SPA rewrites
```

---

## Features

- **Boot sequence** — typewriter scan, progress bar with milestone injections, name slam, shatter exit; skip with ESC
- **Neural network canvas** — 40 nodes with connection lines, 20 floating particles; pauses when tab is hidden
- **Character sidebar** — expression system (idle / look / blink / focus) with 150ms crossfade
- **Mission panels** — slide in from right with GSAP; skill bars animate on open; contact terminal types in real time
- **Redacted text** — hover to reveal classified content via CSS clip-path
- **Professional mode** — toggle top-right; removes aesthetic, persists via `localStorage`
- **Custom cursor** — lerp-tracked ring + dot, expands on interactive elements
- **Keyboard accessible** — full ARIA attributes, focus management, arrow key mission navigation, ESC to close

---

## Deployment

This repo is configured for zero-config Vercel deployment:

1. Push to GitHub (already done)
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Click **Deploy** — `vercel.json` handles everything

Auto-deploys on every push to `main`.

---

## Content

All resume data belongs to **Aiza Ali** — aiza.ali03@gmail.com  
GitHub: [github.com/blacksinisterx](https://github.com/blacksinisterx)  
LinkedIn: [linkedin.com/in/aiza-ali-03-ai](https://linkedin.com/in/aiza-ali-03-ai)
