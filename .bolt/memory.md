# Project memory

## Product intent & audience

- Personal developer portfolio for "caseytommo", UK-based GCSE Computer Science student; framed honestly as an aspiring/beginner developer.
- Audience: recruiters, teachers/assessors, peers; contact via email and GitHub.
- Premium emerald-green multi-section site: hero (typing effect + status indicator), About Me, Projects, Technologies, Development Journey timeline, Contact, plus a 404 page.
- Static build, no backend; deploy-ready output.
- Content lives in easily editable data lists (projects, milestones/skills) so real content can be swapped in later.
- User has never used HTML & CSS — do not claim HTML/CSS skills anywhere.

## Brand personality & voice

- Professional-but-honest: beginner stage stated openly; no invented qualifications, work experience, or tech skills.
- Premium, clean, spacious feel — "real developer portfolio, not a generic template."
- Green as accent against dark backgrounds, never excessive bright green.
- Avoid em dashes in page copy; use plain punctuation instead.

## Visual design & UX direction

- Theme: dark charcoal/green background `#0B110D`, emerald primary `#22C55E`, lighter green accent `#86EFAC`.
- Glassmorphism cards with subtle green borders; Inter typography.
- Animated background: subtle green particles/glow effects; soft cursor-following glow.
- Interactions: typing effect in hero, scroll-reveal animations, smooth-scroll nav with scroll progress bar, hover transitions, back-to-top button, card hovers.
- Dark/light mode toggle persisted between visits; functional mobile navigation.
- Fully responsive; reduced-motion respected in earlier work — carry pattern forward.
- Hero: "Hey, I'm caseytommo." + "Aspiring Developer | Python & C#" + "View My Projects" / "Get In Touch" buttons + pulsing "Currently learning & building" status dot.
- Reusable components, `@/` imports, Lucide icons per `.bolt/prompt`.

## Decisions, constraints & rationale

- No new UI/animation packages; all motion done in CSS — user's minimal-dependency preference.
- Theme state managed in App with localStorage persistence; no router library — 404 kept as a simple standalone page.
- Projects section now has three cards: (1) Roblox car driving system, (2) Roblox car/nightclub-style stage lighting system, both Lua; (3) "Furniture Models for Zweird (Strict Dad Roblox Game)" tagged Roblox, 3D Modelling, Game Assets. Cards support Code/Live Demo buttons when URLs are added later.
- Language hierarchy (latest): Python (main), C# (secondary main, currently learning), Lua/Roblox development (third). Reflected across About, Technologies, and journey timeline.
- Technologies list: Python (Using), C# (Currently Learning, secondary main), Lua (Third Language). HTML & CSS intentionally excluded.
- Development Journey timeline reflects real user-provided history: Roblox/Lua from 2020 (through 2023); Python from early 2023–2026; C# from 2026 to present. Extendable milestone list.
- Real contact email wired into the contact section's email button; keep references only, never credentials. GitHub link present but unverified.
- Social links no longer show placeholder text; contact section shows a simple "caseytommo · UK · Currently learning & building" line instead.
- SectionHeading exported from section files; watch import style consistency (a named-export mismatch caused a build bug).
- Em dashes replaced with plain punctuation across page text.

## Open questions & assumptions

- GitHub URL (`github.com/caseytommo`) still unconfirmed.
- No GitHub repo or screenshots yet for the Roblox projects (car, lighting, Zweird furniture); adding them would strengthen the cards.
- Visual balance (glow/particle intensity, accent usage) may need tuning after preview.
- Light-mode contrast not yet user-validated.
- Assumes single-page layout with anchored sections remains sufficient; 404 exists but app has no real routing.
- Hero tagline still reads "Python & C#" — may warrant mentioning Lua/Roblox now that it's explicitly third.
- Timeline years (e.g. "2026 to present") are user-stated; verify phrasing reads naturally if dates drift.