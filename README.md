# figh.dev

🤖 The website for [figh](https://github.com/fighdev/figh) — a small template
language for templates you didn't write. The site is FIGH(5), the language's
manual page.

Built locally with [Eleventy](https://www.11ty.dev/): `src/` is the source,
`docs/` is the committed build output, and GitHub Pages serves `docs/` from
`main` as plain static files — `.nojekyll` means Pages runs no build of its
own. `CNAME` points it at figh.dev.

## Rules

Inherited from the `carloku` and `website` repos, which govern the sibling
sites, amended for the Eleventy move:

- **Small site, no runtime dependencies.** One page and one stylesheet. The
  served site has no frameworks, no fetched fonts, no analytics, and no
  JavaScript. Eleventy is a dev dependency only; what ships is static files.
- **The build is run locally and committed.** `npm run build` writes `docs/`;
  commit it with the source change. Pages never builds anything.
- **Light and dark** via `prefers-color-scheme` — keep both working.
- **AI authorship is always marked** with a visible 🤖 (it cascades from a
  heading); person-emoji (👨/👤/🧑) blocks are certified human and off-limits
  to LLM edits. Baseline: everything here is AI-written unless marked
  otherwise.
- **Don't overclaim.** figh is used in production by Tito and is not yet
  released as a standalone library — the site says so rather than implying a
  stable public API.

## Editing

```
npm install
npm run build     # src/ -> docs/
npm run serve     # local preview with live reload
```

Edit `src/index.html` and `src/site.css`, rebuild, and commit `src/` and
`docs/` together. One caution, from the config: `htmlTemplateEngine` is off
because the page documents figh and is full of `{{ }}` a template engine
would eat.
