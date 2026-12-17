# DESIGN.md — Listening as a Lived Experience. (DES 481)

Standing design decisions for the portfolio website. Each entry records what
was decided, by whom, and where it lives in the code. Esther has final
creative and design authority; ChatGPT reviews; Claude implements.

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
  - the separators between the four Research Turning Points (the reference layout);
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
- Reconstructed sticky notes: Geist Mono by default; Roboto Mono Medium (the face of the original
  FigJam coding notes, SIL OFL 1.1) is selectable in DialKit.

## Colour

Black and white. Spotify green only in original product UI and meaningful
interaction states.
