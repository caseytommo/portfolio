# Project memory

## Product intent & audience

- Personal developer portfolio for "caseytommo", UK-based GCSE Computer Science student; framed honestly as an aspiring/beginner developer.
- Audience: recruiters, teachers/assessors, peers; contact via email and GitHub.
- Full redesign (latest turn): premium emerald-green multi-section site replacing the earlier single-page dark-slate version.
- Sections: hero (with typing effect + status indicator), About Me, Projects, Technologies, Development Journey timeline, Contact, plus a 404 page.
- Static build, no backend; deploy-ready output.
- Content lives in easily editable data lists (projects, milestones/skills) so real content can be swapped in later.

## Brand personality & voice

- Professional-but-honest: beginner stage stated openly; no invented qualifications, work experience, or completed projects.
- Premium, clean, spacious feel — "real developer portfolio, not a generic template."
- Green used as accent against dark backgrounds, never excessive bright green.

## Visual design & UX direction

- Theme: very dark charcoal/green background `#0B110D`, emerald primary `#22C55E`, lighter green accent `#86EFAC`. (Supersedes earlier slate `#0f172a` + sky/green scheme.)
- Glassmorphism cards with subtle green borders; Inter typography.
- Animated background: subtle green particles/glow effects; soft cursor-following glow.
- Interactions: animated typing effect in hero, scroll-reveal animations, smooth-scroll nav with scroll progress bar, hover transitions, back-to-top button, card hovers.
- Working dark/light mode toggle persisted between visits; functional mobile navigation.
- Fully responsive (desktop/tablet/mobile); accessibility-conscious (reduced-motion respected in earlier work — carry pattern forward).
- Hero: "Hey, I'm caseytommo." + "Aspiring Developer | Python & C#" + buttons "View My Projects" / "Get In Touch" + pulsing "Currently learning & building" status dot.
- Technologies as icon cards: Python (Using), C# (Currently Learning), HTML & CSS.
- Reusable components, `@/` imports, Lucide icons per `.bolt/prompt`.

## Decisions, constraints & rationale

- No new UI/animation packages; all motion done in CSS — user's minimal-dependency preference.
- Theme state managed in App with localStorage persistence; no router library — 404 kept as a simple standalone page (a custom router was deliberately avoided as over-engineered).
- Three placeholder projects with image placeholders; Code/Live Demo buttons render only when real URLs exist. Two earlier starter placeholders replaced by the new three-project set.
- Journey timeline backed by an extendable milestone list (three starter entries).
- Real contact email wired into the contact section's email button; store only the reference, never credentials. GitHub link present but unverified.
- SectionHeading exported from section files; watch import style consistency (a named-export mismatch caused a bug during build).

## Open questions & assumptions

- GitHub URL (`github.com/caseytommo`) still unconfirmed.
- Social media links are placeholders pending user input.
- Placeholder projects/milestones need replacing with real coursework/projects.
- Exact green shades taken from user's spec, but visual balance (glow/particle intensity, accent usage) may need tuning after preview.
- Light-mode styling inherited from toggle work — contrast under light theme not yet user-validated.
- Assumes single-page layout with anchored sections remains sufficient; 404 exists but app has no real routing.