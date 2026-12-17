# Spotify-Moment

[Portfolio](https://spotify-moment-snowy.vercel.app/) · [DialKit editor](https://spotify-moment-dialkit.vercel.app/) · [Individual Reflection](https://spotify-moment-snowy.vercel.app/reflection/)

The hosted editor stores adjustments in your browser. It cannot change the public portfolio.
Use `npm run build` for the public site and `npm run build:dialkit` for the editor.

Esther's Personal Portfolio Page for DES 481 | Spotify

**Listening as a Lived Experience.** — research portfolio, release v1.0 (Quiet Editorial).
See `CODEX-HANDOFF.md` for architecture and `AGENTS.md` for project rules.

## Run
    npm run dev        # http://localhost:5173  (portfolio)  ·  /reflection/  (reflection page)
    npm run build      # production build in dist/ (no DialKit, no drafts, no dev notes)

## Where things live
- `src/content/` — all words, one file per section:
  `01-introduction.ts`, `02-overview.ts`, `03-context.ts`, `04-turning-points.ts`,
  `05-fieldwork.ts`, `06-synthesis.ts`, `07-concept.ts`, `08-design-response.ts`,
  `09-reflection.ts` (draft), `reflection-page.ts`, `site.ts`.
  Copy is verbatim from CONTENT.md / COURSE-REFLECTION.md. Shapes are in `types.ts`.
- `src/content/assets.ts` — every image and diagram, with provenance:
  `original` (exported from Figma / FigJam), `diagram` (retrospective, from the handoff),
  `reconstruction` (interactive, documented states only) or `missing` (dev-only placeholder).
- `public/assets/` — prototype, exploration, research and diagram files that ship.
- `source-exports/` — private FigJam / presentation exports with participant material.
  Git-ignored and never served. Do not move these into `public/` before redaction and permission.
- `src/components/sections/` — layout for each section. `src/styles/global.css` — styles.
- `src/design/controls.ts` — DialKit panels; their defaults are the design tokens.

## Draft and dev-only content
- To publish Section 09, set `status: "approved"` in `09-reflection.ts`, then remove the
  `import.meta.env.DEV &&` guard around `<Reflection />` in `src/pages/portfolio.tsx` and the
  `DRAFT_09` line in `src/components/SiteHeader.tsx`.
- Missing assets, verify notes, the Theme 1 participant quote and source locations are
  compiled out of production builds (`import.meta.env.DEV`).

## DialKit
- Panel opens at the top right in dev only. Drag sliders; the page updates live.
- "New version" snapshots values; "Save" writes the selected version back into `src/design/controls.ts`.
- Turn on "Show Grid Overlay" in Global Layout to see the live column grid.
