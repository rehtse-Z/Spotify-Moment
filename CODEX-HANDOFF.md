# CODEX-HANDOFF.md — Quiet Editorial · Current Build

## Quiet Editorial · Current Build

Esther approved this as the sole visual baseline. Refine the existing implementation
in place. Do not introduce alternate layouts, restore earlier prototypes, or add a
variant picker. Historical reports and checkpoint `bac846e` are archival references.
Keep approved text, research assets, attribution, interactions and saved DialKit
settings intact. Use `src/design/controls.ts` for defaults and preserve panel IDs.


Development handoff for continuing the DES 481 research portfolio ("Listening as a Lived
Experience.") in Codex. Project rules: `AGENTS.md`. Design decisions: `DESIGN.md`.

- GitHub: https://github.com/rehtse-Z/Spotify-Moment (branch `main`, tag `v1.0.0`)
- Vercel production: https://spotify-moment-snowy.vercel.app (project `spotify-moment`, auto-deploys from `main`)
- Hosted editor: https://spotify-moment-dialkit.vercel.app (project `spotify-moment-dialkit`).
- The latest design is on `dev/phase-03c`. The public deployment was prepared from
  this branch. Check for newer work before a future push to `main` triggers a deployment.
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
  metadata: Geist Mono. Sticky notes: Roboto Mono 12px, -0.011em (FigJam original); body and code numbers 400, titles and labels 500, original emphasis 600.
- 12-column grid, 1440 max width, 64px margins. Section headings #111111.
- See `DESIGN.md` for rules, figure divider, two-column text and colour.

## DialKit

- DialKit 3.0.1. Panels are `useDialKit` hooks in `src/design/controls.ts`; each panel's
  defaults are the shipped values. The public site uses `npm run build` and `dist/`.
  The separate hosted editor uses `npm run build:dialkit` and `dist-dialkit/`.
  Both share the same design. Hosted edits persist only in the current browser.
- Values persist in the browser's localStorage (`dialkit:<panel-id>`); "Save" writes a
  version back into source through the `dialkit/vite` plugin (dev server only).
  At v1.0 every saved value equals the source defaults.
- `src/design/DialKitShell.tsx` + `dialkit-editor.css` (local and hosted editors) add search,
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
- `src/components/sections/Introduction.tsx` renders the same FirstScreen in development and production.
- Device Screens keeps the original `hero-facts` ID for saved device height. Turning Points controls row spacing, expanded spacing and motion. The original overview SVG remains available for development export.

## Research asset organization

- `public/assets/prototype/` — Moments prototype screens (original Figma exports).
- `public/assets/exploration/` — earlier light/dark exploration screens.
- Private and never committed: `asset-inbox/`, `source-exports/` (FigJam exports with
  participant material), `spotify-portfolio-handoff/`.

## Approved art direction and decisions

Quiet Editorial · Current Build: black and white, whitespace over rules, Spotify green only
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

### Submission handoff · Section 06

Quiet Editorial · Current Build remains the sole baseline. Keep the five anchor links and omit the duplicate flow diagram. Preserve the full-column Code 22 / Code 03 pair. Only Theme 01–03 use HorizontalResearchBoard with shared StickyNote typography, measured widths, equal heights per row, 24px gaps and native keyboard, touch and mouse scrolling. Keep theme labels beside keywords without arrows. Omit the standalone novelty question while retaining report questions and original notes.

Keep all six board controls in DialKit. Browser adjustments persist per origin. Pending before a new production release, confirm any browser-only overrides against committed defaults and verify both hosted builds. Never merge the development branch automatically.

## Shared low-credit checkpoints

Claude Code and Codex share one checkpoint tool, `~/.agent-workflow/bin/agent-checkpoint`.
Project settings live in `.agent-workflow.conf`. The shared global hooks read it.

- After each completed, validated design task, run
  `~/.agent-workflow/bin/agent-checkpoint --agent <claude|codex> --reason task -m "Task summary" --task "Remaining work"`.
  Add `--only <path>` (repeatable) to commit only the approved files and leave other edits uncommitted.
  Save approved DialKit values to `src/design/controls.ts` first. The tool never deletes that file
  and never touches browser storage.
- The tool takes a shared lock, so two agents never run Git at the same time. It checks the
  branch (`dev/phase-03c` only, never `main`) and blocks private folders, trial fonts, course
  skills, credentials and internal source links. It runs `npm run build && npm run build:dialkit`,
  then commits, pushes without force, and checks the Vercel Preview built from that commit.
- Five-hour usage: hooks read Claude `rate_limits.five_hour` and Codex `account/rateLimits/read`.
  At 80%, checkpoint after every sub-step. At 85%, finish and save the current task. At 90% or
  more, start no new development tasks; work is saved locally, and you record unfinished work in
  `HANDOFF.md` (local, git-ignored). If usage is unknown, checkpoint at task completion.
- Only a finished task pushes (Esther, 2026-12-17). Saves at the end of a turn or at 90% usage
  stay local (`refs/agent-checkpoints/wip-*`) and are never pushed to GitHub or Vercel.
- When a build fails or a privacy check matches, nothing is committed. The work is kept in a local
  `refs/agent-checkpoints/wip-*` ref. Report the blocker and do not bypass the check.
- Production: every 10 minutes a local job promotes the newest `--reason task` checkpoint to
  production, only after its Vercel Preview built successfully. Stop-hook and usage checkpoints
  only make previews. Run `--reason task` only when the task is finished and Esther would accept
  it going live. Never push `main`, because Vercel deploys `main` to production.
- Esther's controls: `~/.agent-workflow/bin/agent-workflow status | on | off`.
