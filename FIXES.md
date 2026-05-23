# BUREAU FILE — Site Review & Fixes Required

Reviewed as: Recruiter + Layman perspective  
Site: https://storm-bureau-portfolio.vercel.app/

---

## Overall Rating

| Perspective | Score | Summary |
|---|---|---|
| **Technical / Creative Recruiter** | **8.5 / 10** | Memorable, stands out, content backs the aesthetic |
| **Layman / HR Generalist** | **5 / 10** | Theme creates friction, key info is hard to scan quickly |
| **Overall** | **7 / 10** | Impressive execution, but barriers to fast info retrieval hurt |

---

## What Works

- Concept is immediately memorable — no recruiter reviewing 50 portfolios forgets this one
- Research metrics are real, specific, and impressive (90% backdoor ASR reduction, CARI metric, 114.2% baseline)
- "Analyst Notes" column adds personality that static PDFs never have
- Boot sequence is technically impressive and sets a strong first impression
- Professional mode toggle is a genuinely smart practical addition
- Skill bar animations are smooth and not overdone
- Mobile responsive layout handles collapse gracefully

---

## Critical Fixes (Break the Experience)

### 1. No project links anywhere
**Impact: High — kills technical credibility**
Every project in Mission 03 and every research entry in Mission 04 has zero external links.
A recruiter or hiring manager who wants to verify the work — look at the GitHub repo, read the paper, try the demo — has no path forward. This is the #1 thing technical recruiters check.

**Fix:** Add `[GitHub]` and/or `[Demo]` links per project entry. For research, add `[Preprint]` or `[Report PDF]`.

```html
<!-- Example for each project entry-meta -->
<a href="https://github.com/blacksinisterx/detectifai" class="entry-link" target="_blank">[GitHub]</a>
```

---

### 2. No CV / Resume download button
**Impact: High — friction for every recruiter**
Recruiters need to forward a PDF to hiring managers, ATS systems, and interview panels. There is currently no way to get a traditional resume from this site. The entire portfolio has no download path.

**Fix:** Add a `[DOWNLOAD DOSSIER — PDF]` button in the sidebar below the social links.

---

### 3. Boot sequence replays every visit
**Impact: High — annoying for returning visitors**
A recruiter who bookmarks the site and comes back the next day sits through the full 8–10 second sequence again. Professional mode skips it but requires intentional setup.

**Fix:** Use `sessionStorage` — play boot once per browser session, skip on repeat visits.

```js
// In boot.js / main.js DOMContentLoaded
if (sessionStorage.getItem('bureau-booted')) {
  // skip boot, show app immediately
} else {
  sessionStorage.setItem('bureau-booted', '1');
  runSequence();
}
```

---

### 4. Mode toggle label is backwards
**Impact: Medium — causes confusion immediately**
The button reads **"STANDARD VIEW"** when you are already in bureau mode. Clicking it switches you TO professional mode — but the label implies you're already in standard. Every user reads the label as the current state, not the action.

**Fix:** Label should reflect what clicking DOES, not what you're in.
- In bureau mode → button reads: `[ PROFESSIONAL MODE ]`
- In professional mode → button reads: `[ BUREAU MODE ]`

---

### 5. Contact form field labels are opaque
**Impact: Medium — confuses non-technical users**
`SENDER_ID:`, `RETURN_CHANNEL:`, `TRANSMISSION:` are themed but a recruiter filling in a contact form will pause and second-guess themselves. No placeholder text makes it worse.

**Fix:** Keep the themed labels but add descriptive placeholders.

```html
<input placeholder="Your name" ...>
<input placeholder="your@email.com" ...>
<textarea placeholder="Write your message here..."></textarea>
```

---

## Significant Fixes (Reduce Professional Impact)

### 6. Graduation date / availability not visible at a glance
The sidebar shows STATUS: Active — Available but says nothing about *when*. "Expected Jun 2026" is buried inside a paragraph in Mission 01. A recruiter's first question after "who is this" is "are they available now or in 6 months?"

**Fix:** Add to sidebar stats table:
```
AVAILABLE : Jun 2026
```

---

### 7. Actual name "Aiza Ali" never appears prominently
The sidebar says `CODENAME: AIZA`. A recruiter opening the site sees a bureau emblem, a silhouette, and the word "AIZA". The full name **Aiza Ali** only appears inside Mission 01 paragraph text. An ATS or a recruiter copying info from the site will not find the full name without digging.

**Fix:** Add full name as a stat row, or subtitle under the codename:
```
SUBJECT  : Aiza Ali
```

Or add it as a smaller line under the AIZA monogram display.

---

### 8. Mission card labels have no plain-language hint
A non-technical HR person sees:
- `MISSION-01 / Identify the Subject / DOSSIER FILE`

They do not immediately know this means "About Me / Work Experience." The sub-label `Personal Profile — Clearance Required` helps but is still thematic.

**Fix:** Add a one-word plain label to each card's subtitle:
- Mission 01: `Personal Profile — About Me`
- Mission 02: `Technical Skills — Full Spectrum`
- Mission 03: `Engineering Projects — Deployed`
- Mission 04: `Academic Research — Peer Reviewed`
- Mission 05: `Open Channel — Get in Touch`

Mission 03, 04, and 05 already have decent subtitles. 01 and 05 need the most improvement.

---

### 9. OG image is SVG — social previews may break
`/og-image.svg` is referenced as the OpenGraph image. Twitter, LinkedIn, and Slack do not reliably render SVG og-images. When you share the link, the preview card may show a broken image or nothing.

**Fix:** Export `og-image.png` at 1200×630 and reference that instead.

```html
<meta property="og:image" content="/og-image.png">
```

---

### 10. Redacted text reveal is invisible to most visitors
The hover-to-reveal mechanic on classified text is a nice easter egg but most users will never discover it. No visual affordance indicates the text is interactive.

**Fix:** Add a subtle pulsing underline or a `[REDACTED]` label that has a visible hover cursor, or add a one-time tooltip hint: "Hover classified text to reveal."

---

### 11. Email is missing from sidebar
GitHub `[GH]` and LinkedIn `[LI]` are in the sidebar but email is nowhere visible without opening Mission 05. A recruiter who wants to immediately copy the email address to send a quick message has to navigate into a panel first.

**Fix:** Add email to social links row in the sidebar, or add it as a stat row:
```
CHANNEL  : aiza.ali03@gmail.com
```

---

## Minor Fixes (Polish)

### 12. `[GH]` and `[LI]` labels are too compressed
A non-technical user does not recognize `[GH]` as GitHub. At minimum these need aria-labels (they already have them — but visual label should match too). Consider `[GitHub]` and `[LinkedIn]`.

---

### 13. "THREAT: Hire Immediately" stat row
Clever, but some corporate recruiters filter for red flags in unusual content. The word "THREAT" in a sidebar stat — even as a joke — may trigger caution from risk-averse HR departments. Consider renaming to `VERDICT` or `ASSESSMENT`.

---

### 14. Skill percentages lack context
Self-rated percentages (Python 95%, JS 78%) are universally viewed with skepticism by hiring managers. No benchmark means they're unverifiable.

**Fix:** Replace percentages with proficiency tiers instead:
`Expert | Proficient | Familiar | Learning`
Or add a footnote: "Self-assessed. GitHub history available for verification."

---

### 15. Research entries lack publication status
It is not clear which research entries are published papers, preprints, course projects, or independent research. "IEEE TNSE" is mentioned for one entry as a tag badge, but is this published there or just a replication of an IEEE paper?

**Fix:** Add a status badge per entry: `[Submitted]`, `[In Review]`, `[Preprint]`, `[Course Project]`, `[Independent]`

---

## Layman Readability Summary

A non-technical HR person visiting this site will:

1. Be wowed by the visual — this is a strong first impression
2. Spend 30 seconds figuring out how to navigate it
3. Open Mission 01 and find dense paragraph text with no obvious structure
4. Not understand what "RAG Architecture," "ReAct/Reflexion," or "MCP Tools" mean
5. Look for a download button and not find one
6. Close the tab and move to the next candidate

The spy theme works *extremely well* for technical audiences (engineering managers, senior devs, AI researchers). It works *poorly* for generalist HR who need to quickly answer: "What degree? When do they graduate? What companies have they worked for?"

**Recommendation:** The professional mode toggle is the right solution — but it needs to be more prominent on first load. Consider adding a banner during boot: `"For standard view, click PROFESSIONAL MODE (top right)"`.

---

## Priority Order

| Priority | Fix |
|---|---|
| P0 | Add project GitHub/demo links (Mission 03) |
| P0 | Add research links / publication status (Mission 04) |
| P0 | Add CV/PDF download button |
| P1 | Fix boot replay on return visits (sessionStorage) |
| P1 | Fix mode toggle label direction |
| P1 | Add graduation/availability date to sidebar |
| P1 | Add full name "Aiza Ali" to sidebar |
| P2 | Fix contact form placeholders |
| P2 | Convert OG image to PNG |
| P2 | Add email to sidebar |
| P2 | Improve mission card plain-language subtitles |
| P3 | Redacted text affordance hint |
| P3 | Rename "THREAT" stat to "VERDICT" |
| P3 | Replace skill % with tier labels |
| P3 | Add publication status badges |
