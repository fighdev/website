# PRODUCT.md — figh.dev

🤖 Product truth for the figh website. Visual decisions live in DESIGN.md.

## What this is

The website for **figh**, a small template language for templates you didn't
write: a customer uploads a theme and it renders on your infrastructure, next
to everybody else's data. figh escapes by default, always halts, sees nothing
but the data it is handed, and is implemented twice (Go and JavaScript) with
a golden corpus asserting byte-identical output.

Two pages: `/` is FIGH(7), the overview (what it is, why you'd use it, how to
use it); `/manual/` is FIGH(5), the complete language reference.

## Audience and job

Developers who render untrusted, user-authored templates — platform and
multi-tenant SaaS engineers. The site's job: make figh's mechanism and safety
posture legible in one screen per question, then hand over the full reference.
Primary actions: read the manual, visit the repo.

## Facts that must stay true

- figh runs in production at Tito; it is **not yet an installable
  dependency** — extraction is in progress. Never imply a stable public API.
- All figh syntax, filters (14), directives (8), limits, and API shapes on
  the site are sourced from the live implementation, not invented.

## Brand commitments

- The site **is a man page**: FIGH(7) and FIGH(5), man structure, mono type.
  This direction is user-pinned.
- The recursive bacronym: "figh — figh interpolates guarded HTML … the only
  recursion in the language."
- The weave favicon mark, unexplained.
- In code samples, figh's syntax is lit while host HTML is dimmed: the visual
  proof that figh never parses your markup.
- Palette: cool slate dark / crisp paper light, teal accent, multi-hue syntax
  tokens. No warm browns.

## Constraints

- Served site: static files only — no JavaScript, no analytics, no
  third-party fetches. Fonts, if any, are self-hosted.
- Built locally with Eleventy (`src/` → `docs/`); `docs/` is committed and
  GitHub Pages serves it without building (`.nojekyll`).
- Light and dark via `prefers-color-scheme`, both first-class.
- AI authorship is always marked with a visible 🤖; person-emoji blocks are
  certified human and off-limits to LLM edits.
