# DESIGN.md — Listening as a Lived Experience. (DES 481)

## Quiet Editorial · Current Build

Esther approved this as the sole visual baseline. Refine the existing implementation
in place. Do not introduce alternate layouts, restore earlier prototypes, or add a
variant picker. Historical reports and checkpoint `bac846e` are archival references.
Keep approved text, research assets, attribution, interactions and saved DialKit
settings intact. Use `src/design/controls.ts` for defaults and preserve panel IDs.


Standing design decisions for the portfolio website. Each entry records what
was decided, by whom, and where it lives in the code. Esther has final
creative and design authority. ChatGPT reviews and coding agents implement.

## Structure: whitespace over rules (Esther, 2026-12-17)

> "Use whitespace and typography to establish structure. Use dividing lines only when they serve a clear informational purpose."

- Multi-column text follows the Research Turning Points layout: hierarchy from
  type size, weight, alignment and space, not from rules above columns.
- Removed: decorative top rules above text columns and list rows (personalization
  framework stages, stats, facts, prompts, pipeline, participants, codes, themes,
  recommendations, touchpoints, decisions, indexed lists, evidence lists, the
  first-screen stats rule). Each removal is marked in `src/styles/global.css`.
- Kept, because they carry information:
  - the 0.5px gray divider between a visual and its caption (`FigureDivider`);
  - section dividers between the nine sections and the header/footer rules;
  - the subtle separators between Starting Assumptions, with whitespace between research questions;
  - lines inside research diagrams, the interview timeline bars, and original or
    reconstructed product interfaces (tags, library rows, phone UI).

## Figure divider (Esther, 2026-12-17)

0.5px, #C8C8C8, 12px above, 8px below, exactly the visual's rendered width,
left-aligned. One per visual; each prototype screen in a gallery has its own.
Component: `FigureDivider` in `src/components/primitives.tsx`. DialKit: "Figure Divider".

## Two-column editorial text (Esther, 2026-12-17)

Side-by-side editorial text uses `EditorialColumns`: equal top-aligned columns,
about 8–10 words a line at 1440 (440px measure, Phonic), 120px central gutter,
stacked below 900px. DialKit: Global Layout → two-column text max width, gutter,
ratio, breakpoint. Not used for galleries, diagrams, sticky notes or text beside a visual.

## Section headings (Esther, 2026-12-17)

Section number and title: #111111 through `--color-section-heading`.
Secondary descriptions and captions stay gray.

## Typefaces

- Text: Phonic Trial for local evaluation only (installed fonts via `local()`,
  dev builds only). Production falls back to Geist until a Phonic webfont
  licence is confirmed. Never bundle, convert or commit the trial files.
- Labels, metadata, section numbers, contribution labels: Geist Mono.
- Reconstructed sticky notes (all of them): Roboto Mono Medium 500, 12px, line height 1.5, -0.011em,
  matching the original FigJam coding notes (Esther, 2026-12-17). Roboto Mono is SIL OFL 1.1,
  bundled from Fontsource. Geist Mono, the previous default, stays selectable in DialKit.

## Colour

Black and white. Spotify green only in original product UI and meaningful
interaction states.


## Section 03 and 04 refinements

Section 03 places the personal question and assumption on the left, then a balanced
team framework after 80px. Both columns share body typography and align their
introductions and first items. Keep the 120px default gutter and stack on mobile.

Section 04 uses four unboxed transformation buttons on a common arrow axis.
Start collapsed and allow one open row. Keep the three evidence columns on wide
screens, preserve links and contribution labels, and respect reduced motion.
The default height transition is 220ms. Keep the provenance caption and divider.

### Submission handoff · Section 06

Quiet Editorial · Current Build remains the sole baseline. Keep the five anchor links and omit the duplicate flow diagram. Preserve the full-column Code 22 / Code 03 pair. Only Theme 01–03 use HorizontalResearchBoard with shared StickyNote typography, measured widths, equal heights per row, 24px gaps and native keyboard, touch and mouse scrolling. Keep theme labels beside keywords without arrows. Omit the standalone novelty question while retaining report questions and original notes.

Keep all six board controls in DialKit. Browser adjustments persist per origin. Pending before a new production release, confirm any browser-only overrides against committed defaults and verify both hosted builds. Never merge the development branch automatically.
