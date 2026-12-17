# CODEX-HANDOFF.md — Release v1.0

Handoff for continuing the DES 481 research portfolio ("Listening as a Lived
Experience.") in Codex. Project rules: `AGENTS.md`. Design decisions: `DESIGN.md`.

- GitHub: https://github.com/rehtse-Z/Spotify-Moment (branch `main`, tag `v1.0.0`)
- Vercel production: https://spotify-moment-snowy.vercel.app (project `spotify-moment`, auto-deploys from `main`)
- Local path: `~/Desktop/Developer`

## Architecture and stack

- Vite 8 multi-page app, React 19, TypeScript. Two entry pages:
  - `index.html` → `src/pages/portfolio.tsx` — the nine-section case study.
  - `reflection/index.html` → `src/pages/reflection.tsx` — DES 481 submission cover
    (Individual Reflection + AI Use & Tools), with an 11×17in print stylesheet.
- No router, no backend. Static output in `dist/`, deployed on Vercel (`vercel.json`).
- Fonts from Fontsource (Geist, Geist Mono, Roboto Mono; all SIL OFL).

## Local development

```bash
npm install
npm run dev        # http://localhost:5173  and  /reflection/
npm run build      # tsc + vite build → dist/
npm run preview    # serve dist/ locally
```

Node is installed at `~/.local/node/bin` on Esther's Mac (add it to PATH).

## Content source of truth

- All words live in `src/content/`, one file per section (`01-introduction.ts` …
  `09-reflection.ts`, `reflection-page.ts`, `site.ts`), typed by `types.ts`.
  Copy is verbatim from Esther's private handoff (`spotify-portfolio-handoff/`,
  kept locally, not in Git).
- `src/content/assets.ts` lists every image and diagram with provenance:
  `original`, `diagram` (retrospective), `reconstruction`, or `missing` (dev-only).
- `src/content/board-notes.ts` — verbatim text for reconstructed sticky notes.

## Design system and typography

- Tokens are DialKit defaults in `src/design/controls.ts`, turned into CSS variables on
  `<html>` by `src/design/DesignProvider.tsx`. Styles: `src/styles/global.css`.
- Text: Phonic Trial (dev only, from locally installed fonts via
  `src/styles/fonts-local-dev.css`); production falls back to Geist. Labels and
  metadata: Geist Mono. Sticky notes: Geist Mono (Roboto Mono selectable).
- 12-column grid, 1440 max width, 64px margins. Section headings #111111.
- See `DESIGN.md` for rules, figure divider, two-column text and colour.

## DialKit

- DialKit 3.0.1. Panels are `useDialKit` hooks in `src/design/controls.ts`; each panel's
  defaults are the shipped values. `DialRoot` renders only in dev.
- Values persist in the browser's localStorage (`dialkit:<panel-id>`); "Save" writes a
  version back into source through the `dialkit/vite` plugin (dev server only).
  At v1.0 every saved value equals the source defaults.
- `src/design/DialKitShell.tsx` + `dialkit-editor.css` (dev only) add search,
  categories (Global / Sections / Components / Motion), one-group-at-a-time,
  280–480px resize and a docked sidebar. Its own UI prefs: localStorage `dk-editor-ui`.
- "Diagram Export" panel exports SVGs of the diagrams (dev only).

## Reusable components

- `src/components/primitives.tsx`: `Section`, `Grid`, `Col`, `Text`, `Label`,
  `LabelRow`, `CopyBlock`, `Figure`, `FigureCaption`, `FigureDivider`,
  `EditorialColumns`, `Verify` (dev only), `GridOverlay` (dev only).
- `StickyNote.tsx` — reconstructed research notes (one shared token set).
- `PersonalContributionLabel.tsx` — `[Esther]` labels and the contribution legend.
- `diagram/` — `Diagram`, `DiagramFigure`, `FlowDiagram`, `Proportion` (SVG, token-driven).
- `sections/` — one layout component per section.
- `src/proto/hero/` — dev-only first-screen variant picker; production uses Quiet Editorial.

## Research asset organization

- `public/assets/prototype/` — Moments prototype screens (original Figma exports).
- `public/assets/exploration/` — earlier light/dark exploration screens.
- Private and never committed: `asset-inbox/`, `source-exports/` (FigJam exports with
  participant material), `spotify-portfolio-handoff/`.

## Approved art direction and decisions

Quiet Editorial Minimalism: black and white, whitespace over rules, Spotify green only
in product UI. Full list with dates in `DESIGN.md`.

## Known issues and unfinished work

- Phonic webfont licence not confirmed; production uses Geist.
- Some research artifacts are missing or private pending redaction and permission
  (dev-only placeholders in `assets.ts`).
- Course requirement "I / TEAM on every block" vs the current `[Esther]` attribution
  style: awaiting Esther's decision.

## Emil Kowalski skills (installed locally, paid, never committed)

Installed under `.claude/skills/`, `.codex/skills/`, `.cursor/skills/`. Names only:
emil-typography (type scale, measure), emil-ui-polish (final polish checklist),
emil-component-design (component APIs), emil-interaction-details (states, hit areas),
emil-design-system-review / -setup (tokens), emil-color, emil-surfaces,
emil-fix-layout-shift, emil-touch-and-accessibility, emil-mobile-native,
emil-animate / emil-review-animations / emil-improve-animations / emil-remove-animations
(motion), emil-ui-review, emil-unslop-design, emil-prep-for-prod, and others
(emil-*: animate-expo, animation-vocabulary, apple-design, ask-emil, ask-lapse,
ask-sonner, borrow-a-brain, break-ui, build-a-tool, choreograph, design-eng,
design-foundations, design-vocabulary, engineering-vocabulary,
find-animation-opportunities, forms-and-inputs, gestures, get-creative, interrupt-ui,
kitchen-sink, learn-taste, package-my-work, performance, pick-ui-library,
product-thinking, prototype, unslop-writing, writing-skills), plus write-swift.
Do not run writing skills on approved copy.
