# Project memory

## Product intent & audience

- Single-page static developer portfolio for "caseytommo", a UK-based developer.
- Target audience: recruiters, teachers/assessors, and peers viewing projects and contacting via GitHub/email.
- Sections: intro header, projects grid, skills list, contact links.
- Must build cleanly to a static `dist/` output — no backend or database.
- Projects live in `src/data/projects.ts` (title, summary, tags, liveUrl, repoUrl) so new projects only require editing that array.
- User is early-career: studying GCSE Computer Science; portfolio framed as "start of journey" rather than experienced dev.

## Brand personality & voice

- Minimal, honest, developer-to-developer tone; no marketing fluff.
- Authenticity matters: reflect the user's actual stage (GCSE student, beginner) and real skill levels rather than inventing experience or fake projects.

## Visual design & UX direction

- Dark slate background `#0f172a`, light text `#e2e8f0`, **green accent** (user's favourite colour) — used on highlights, badges, and links (replaced prior sky-blue `#38bdf8`).
- Mobile-friendly, clean spacing, single-column feel; no placeholder stock photos.
- Project cards use gentle lift/highlight hover interactions; tags rendered as small badges.
- Intro highlight badge reads "Studying GCSE Computer Science".
- Skills grouped by level: Python (Primary), C# (Learning), Lua (Also used).

## Decisions, constraints & rationale

- Static-site-only architecture — no server, API, or data store; content sourced from a typed data array.
- Two starter project entries (Python Automation Script — Python/CLI; Lua Script Tool — Lua/Scripting) are placeholders for real repos.
- Contact email confirmed by user: `caseytommo.dev@gmail.com`; wired into the contact section's email button (replaces earlier placeholder). GitHub link still uses `github.com/caseytommo` (unconfirmed username).
- Tech stack and global instructions are defined in `.bolt/prompt` and are followed as-is.
- Green chosen as accent per user preference; kept dark slate base for consistency and contrast.

## Open questions & assumptions

- GitHub username/URL still unconfirmed — user was asked to verify `github.com/caseytommo`.
- liveUrl/repoUrl fields on starter projects are empty until the user swaps in real repos.
- Encouraged user to replace placeholder projects with real GCSE coursework/side projects as they build them — not yet done.
- Assumes no additional pages/routes needed; portfolio remains a single scrollable page.
- Exact green shade not specified by user — currently an inferred green accent; may need confirmation/tweaking.