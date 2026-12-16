# Project memory

## Product intent & audience

- Single-page static developer portfolio for "caseytommo", a UK-based early-career developer (GCSE Computer Science student).
- Target audience: recruiters, teachers/assessors, and peers viewing projects and contacting via GitHub/email.
- Sections: intro header, projects grid, skills list, contact links; single scrollable page.
- Must build cleanly to a static `dist/` output — no backend or database.
- Projects live in `src/data/projects.ts` (title, summary, tags, liveUrl, repoUrl) so new projects only require editing that array.
- Portfolio framed as "start of journey" rather than experienced dev.

## Brand personality & voice

- Minimal, honest, developer-to-developer tone; no marketing fluff.
- Authenticity matters: reflect actual stage (GCSE student, beginner) and real skill levels rather than inventing experience or fake projects.
- User wants visual flair ("spice it up") — personality leans subtle/premium over loud.

## Visual design & UX direction

- Dark slate background `#0f172a`, light text `#e2e8f0`, green accent (user's favourite colour) on highlights, badges, links, and glows.
- Animated background: soft drifting green glows over a faint grid pattern, fixed behind all content.
- Motion system (no new packages, pure CSS):
  - Header entrance — name, subtitle, and badge rise in with staggered timing on load.
  - Scroll-in reveals — sections fade up as they enter viewport; project cards appear with a slight stagger.
  - All animations respect `prefers-reduced-motion`.
- Mobile-friendly, clean spacing, single-column feel; no placeholder stock photos.
- Project cards: gentle lift/highlight hover; tags as small badges.
- Intro badge reads "Studying GCSE Computer Science"; skills grouped by level: Python (Primary), C# (Learning), Lua (Also used).

## Decisions, constraints & rationale

- Static-site-only architecture; content sourced from a typed data array.
- Animation work done with CSS only — no animation libraries, per the user's minimal-dependency preference.
- Two starter project entries (Python Automation Script; Lua Script Tool) are placeholders for real repos.
- Contact email confirmed: `caseytommo.dev@gmail.com`, wired into the contact section's email button. GitHub link still `github.com/caseytommo` (unconfirmed).
- Green accent chosen per user preference over earlier sky-blue; dark slate base kept for consistency/contrast.
- Tech stack and global instructions are defined in `.bolt/prompt` and followed as-is.

## Open questions & assumptions

- GitHub username/URL still unconfirmed — user was asked to verify `github.com/caseytommo`.
- liveUrl/repoUrl on starter projects empty until real repos are added.
- Placeholder projects should be replaced with real GCSE coursework/side projects — not yet done.
- Assumes single scrollable page remains sufficient; no additional routes.
- Exact green shade is inferred; may need confirmation/tweaking.
- Animation intensity not explicitly calibrated with user — may want tuning after preview feedback.