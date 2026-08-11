---
name: figh.dev
description: A man page rendered on a modern terminal — FIGH(7) overview and FIGH(5) manual for the figh template language
colors:
  paper: "#ffffff"
  ink: "#1c2128"
  muted: "#57606a"
  teal-accent: "#0b7f76"
  teal-bright: "#0a6a63"
  hairline: "#d8dee4"
  code-bg: "#f6f8fa"
  syn-directive-violet: "#6f42c1"
  syn-interp-cyan: "#077280"
  syn-string-green: "#2f7d32"
  syn-keyword-pink: "#b34576"
  syn-function-blue: "#0b63ce"
  syn-comment: "#67707b"
typography:
  title:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "clamp(1.05rem, 3.5vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0"
  headline:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.65
    letterSpacing: "0.05em"
  body:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.65
  code:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: "2px"
  md: "4px"
  lg: "6px"
spacing:
  block: "1rem"
  section: "2rem"
  sect-indent: "3ch"
  page-gutter: "1.25rem"
components:
  link:
    textColor: "{colors.teal-accent}"
  link-hover:
    textColor: "{colors.teal-bright}"
  manual-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "0.55rem 1.1rem"
  code-block:
    backgroundColor: "{colors.code-bg}"
    rounded: "{rounded.lg}"
    padding: "1rem 1.25rem"
  code-inline:
    backgroundColor: "{colors.code-bg}"
    rounded: "{rounded.md}"
    padding: "0.05em 0.3em"
---

# Design System: figh.dev

## Overview

**Creative North Star: "A man page on a modern terminal"**

The whole site is one artifact rendered twice: FIGH(7) and FIGH(5), a Unix
manual page displayed on a good modern terminal emulator. Everything follows
from that frame — monospace throughout, a single centered 86ch column, man's
header/footer running titles, uppercase section names, ch-based indentation,
and a palette split into two first-class schemes: crisp paper in light, cool
slate in dark. The page chrome speaks in one quiet voice (ink, muted gray,
teal); all of the color lives inside the code samples, where a multi-hue
syntax palette does the talking. The one ornament is the weave: a four-color
woven hairline under the header, echoed by the favicon's warp-and-weft mark.

Density is documentation density: long measure capped at 86ch, generous 1.65
line height, hairline rules instead of boxes, no imagery, no shadows, no
JavaScript. Hierarchy comes from weight, indentation, and space — almost
never from size. The build rejects the SaaS hero-with-gradient arrangement
entirely; the "hero" is the NAME section and a lit code sample.

**Key Characteristics:**
- Man-page structure worn literally: running heads, NAME/SEE ALSO sections, § markers, a date-stamped footer.
- Mono-only typography (self-hosted JetBrains Mono), near-flat type ramp.
- Quiet chrome, loud code: teal is the site's only UI accent; violet/cyan/green/pink/blue belong to syntax.
- Lit-vs-dim code samples as a product argument: figh syntax bright, host HTML dimmed.
- Flat, hairline-ruled surfaces; light and dark equally canonical via `prefers-color-scheme`.

## Colors

Every token is a CSS custom property with a light value on `:root` (the
canonical values in the frontmatter) and a dark counterpart under
`prefers-color-scheme: dark`; components only ever reference the variables,
never a scheme-specific literal.

### Primary
- **Terminal Teal** (`--accent`, #0b7f76; dark #63d3c4): the site's own voice — links, the `.self` name in NAME, the blinking cursor, `::selection`, and the focus ring. It is the only accent that ever touches UI chrome.
- **Teal Bright** (`--accent-bright`, #0a6a63; dark #8ae5d9): hover state for links only.

### Syntax (code-only hues)
Five hues that appear exclusively inside code samples and the woven hairline:
- **Directive Violet** (`--syn-dir`, #6f42c1; dark #b9a7f9): figh directives (`<f-…>`), bold; also numbers (`--syn-num` rides with violet) and `<dt>` terms in definition lists.
- **Interpolation Cyan** (`--syn-interp`, #077280; dark #74d0e0): `{{ }}` interpolation.
- **String Green** (`--syn-str`, #2f7d32; dark #9ed08a): string literals.
- **Keyword Pink** (`--syn-kw`, #b34576; dark #f195b2): Go/JS keywords, error text, and the ✗ glyph on the refusals list.
- **Function Blue** (`--syn-fn`, #0b63ce; dark #85b8f8): functions and fields.
- **Comment Gray** (`--syn-cmt`, #67707b; dark #78849a): comments, italic.

### Neutral
- **Paper / Slate** (`--bg`, #ffffff; dark #101318): the page. Dark is a cool blue-slate, never warm, never pure black.
- **Ink** (`--ink`, #1c2128; dark #dce3ed): body text.
- **Muted** (`--muted`, #57606a; dark #8b95a5): running heads, asides, notes, list markers, TOC § markers, and dimmed host HTML in code (`--syn-dim` shares this value).
- **Hairline** (`--rule`, #d8dee4; dark #222936): all borders — footer rule, tables, refusal separators, the manual-link border.
- **Code Panel** (`--code-bg`, #f6f8fa; dark #161b23): background tint for `pre` and inline code, with its own hairline (`--code-rule`).

### Named Rules
**The Quiet Chrome Rule.** Teal is the only accent permitted on UI chrome (links, cursor, focus, selection). The five syntax hues live inside code samples and the woven hairline, nowhere else.

**The Lit-vs-Dim Rule.** In every figh sample, figh's own surface (directives, interpolation) is lit in syntax color while host HTML is dimmed to muted gray. This is a product claim rendered visually — figh never parses your markup — and no code sample may break it.

**The Two-Scheme Rule.** Light and dark are both first-class, switched only by `prefers-color-scheme` at the token layer. Never hard-code a scheme-specific color in a component; never add warm hues (no warm browns) in either scheme.

## Typography

**Body/Display/Code Font:** JetBrains Mono (with ui-monospace, SFMono-Regular, Menlo, Consolas, monospace) — the only family on the site, self-hosted woff2 (Regular 400, Bold 700, Italic 400; OFL-licensed at `/fonts/OFL.txt`), `font-display: swap`, no third-party fetches.

**Character:** Terminal text, set for reading: one monospace voice at documentation size with a tall 1.65 line height. Hierarchy is man-page hierarchy — weight, CAPITALS, and indentation — not scale.

### Hierarchy
- **Title** (700, clamp(1.05rem, 3.5vw, 1.5rem), 1.4): the NAME line only — the single place type grows beyond body size. The project name inside it takes `.self` teal.
- **Headline** (700, 0.95rem, 0.05em tracking): `h2` section heads, authored in literal UPPERCASE (no `text-transform`), each a self-anchor that reveals " #" in muted on hover.
- **Body** (400, 0.95rem, 1.65): paragraphs and lists, measure capped by the 86ch column. Notes and asides drop to muted color at the same size.
- **Code** (400, 0.875rem in blocks, 0.9em inline, 1.55 in `pre`): samples and identifiers; bold reserved for directives.

### Named Rules
**The Flat Ramp Rule.** One body size carries the site. New surfaces get hierarchy from weight, uppercase, indentation, and space; do not introduce new font sizes beyond the four roles above.

## Layout

One centered column, `max-width: 86ch`, with a 1.25rem page gutter — a
readable terminal width, shared by `main`, header, and footer. The man-page
frame encloses everything: a three-part flex running head (left title with 🤖,
center volume name, right title) over the woven hairline, and a matching
footer (project, ISO date, page title with blinking cursor) above a top
hairline with 3rem clearance.

Rhythm: sections get 2rem top padding; `h2` gets 0.9rem below; blocks
(`p`, `pre`, `table`, lists) get 1rem bottom margin. Horizontal rhythm is
measured in `ch`, man-style: section bodies (`.sect`) indent 3ch under their
heads, `dd` indents 3ch, list padding 2.5ch, TOC gutters 3ch — vertical
rhythm stays in rem.

Responsive behavior imitates a narrowing terminal. At 40rem the right-hand
running title drops ("like man itself"), the 3ch sect indent collapses to 0,
`dd` indent halves to 1.5ch, and the two-column TOC becomes one column. The
overview's side-by-side sample grid stacks at 60rem. Code blocks scroll
horizontally (`overflow-x: auto`, thin teal-on-panel scrollbar) rather than
wrap.

**The ch-Grid Rule.** Horizontal measure and indentation are specified in `ch` (86ch column, 3ch indents); vertical spacing is specified in rem. Keep new spacing on those axes.

## Elevation & Depth

None. The system is entirely flat: no `box-shadow` exists anywhere in the
stylesheet. Depth is conveyed two ways only — a tinted panel (`--code-bg`)
for code surfaces, and 1px hairlines (`--rule` / `--code-rule`) for every
edge: tables, the footer rule, refusal separators, code blocks, the
manual-link border.

### Named Rules
**The Hairline Rule.** Structure is drawn with 1px hairlines in the rule color, never with shadows, never heavier than 1px. If a surface needs separation, it gets a hairline or a code-panel tint — nothing else.

## Shapes

Terminal-soft geometry: rectangles with barely-rounded corners. The radius
scale is tiny and fixed — 6px on code blocks and the manual-link button, 4px
on inline code chips, 2px on the focus ring and the woven hairline. Borders
are always 1px hairlines. The one signature shape is the weave: a 4px-tall
band of two phase-shifted repeating four-color gradients in 1.5ch stripes,
interlacing over-and-under like the favicon's warp and weft. The favicon
itself is the mark reduced: three warp threads (violet, cyan, green) crossed
by one teal weft pass on a slate tile, unexplained. The blinking cursor is a
plain 0.6em × 1.1em teal block.

## Components

### Links
- **Style:** teal (`--accent`), underlined with 1px thickness and 3px underline offset; hover shifts to `--accent-bright`.
- **Chrome links** (running head): muted, no underline, teal on hover.
- **Anchor heads:** `h2` links inherit ink, no underline; hover appends " #" in muted.
- **Focus:** every focusable element gets `:focus-visible` — 2px solid teal outline, 2px offset, 2px radius.

### Manual Link (the one button)
- **Character:** "a SEE ALSO reference you can press" — a call-to-action styled as citation, not as a SaaS button.
- **Shape:** hairline border (1px `--rule`), gently rounded (6px).
- **Style:** transparent background, bold ink text, 0.55rem 1.1rem padding, no underline.
- **Hover:** border color shifts to teal; nothing lifts, nothing fills.

### Code Blocks
- **Surface:** code-panel tint (`--code-bg`), 1px `--code-rule` border, 6px radius, 1rem 1.25rem padding, 1.55 line height, horizontal scroll with a thin teal scrollbar.
- **Syntax classes:** `.k` directives (violet, bold), `.i` interpolation (cyan), `.s` strings (green), `.kw` keywords (pink), `.fn` functions (blue), `.n` numbers (violet), `.c` comments (comment gray, italic), `.h` host HTML (muted — the dim half of Lit-vs-Dim), `.err` errors (pink).

### Inline Code
- **Style:** same panel tint and hairline, 4px radius, 0.05em 0.3em padding, 0.9em size. Inside `<dt>` the chrome is stripped (no border, no background) so the term reads as a directive.

### Tables
- **Style:** full 1px hairline grid (`--rule`), collapsed borders, 0.35rem 0.8rem cell padding, left-aligned, top-aligned, bold headers; wrapped in `.tbl-wrap` for horizontal overflow.

### Definition Lists
- **Style:** `dt` terms in directive violet, bold, 1.1rem above; `dd` bodies indented 3ch (1.5ch under 40rem). The manual's primary reference pattern for directives and filters.

### Contents (TOC)
- **Style:** two CSS columns (one under 40rem), 3ch gutter, no list markers; each entry is a muted § sign plus an undecorated link that underlines on hover.

### Refusals List (signature)
- **Character:** the four product refusals set like terminal output.
- **Style:** unlisted hanging list; each item separated by a top hairline with 0.85rem padding; a bold ✗-prefixed lead line (✗ in keyword pink), then a muted explanation indented 2ch.

### Man Frame (signature)
- **Header:** three-part running head in muted, with the woven four-color hairline (4px, two 2px rows, 1.5ch stripes, phase-shifted) drawn as `::after`.
- **Footer:** project / ISO date / page title in muted over a 1px top hairline, ending with the blinking teal cursor (1.2s `steps(1)`, disabled under `prefers-reduced-motion`).

## Do's and Don'ts

### Do:
- **Do** set everything in JetBrains Mono; there is no second typeface.
- **Do** keep all color tokens paired — a light value on `:root`, a dark value in the `prefers-color-scheme: dark` block — and reference only the variables.
- **Do** keep syntax hues inside code samples and the weave (The Quiet Chrome Rule); teal alone touches links, cursor, focus, and selection.
- **Do** light figh syntax and dim host HTML in every figh sample (The Lit-vs-Dim Rule).
- **Do** use the world's native glyphs as ornament — §, ✗, →, the blinking cursor — set as colored text, and mark AI authorship with a visible 🤖 (product commitment).
- **Do** measure horizontal space in ch and vertical space in rem (The ch-Grid Rule), inside the 86ch column.
- **Do** gate all motion (cursor blink, smooth scroll) behind `prefers-reduced-motion`.

### Don't:
- **Don't** use box shadows, elevation, or borders heavier than 1px; the weave's repeating hard-stop gradient is the only gradient device — no soft color fades.
- **Don't** introduce new font sizes; hierarchy comes from weight, UPPERCASE, indentation, and space (The Flat Ramp Rule).
- **Don't** add warm hues in either scheme (no warm browns), and don't let dark mode drift toward pure black — it is cool slate (#101318).
- **Don't** build hero sections, gradient banners, or card grids; new surfaces are man-page sections with uppercase anchored heads.
- **Don't** ship JavaScript, third-party fonts, analytics, or images; the favicon SVG is the only graphic.
