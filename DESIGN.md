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

## Editorial system (Esther, 2026-12-17, layout audit)

One grid, one type scale, one spacing scale for all nine sections. Audit and rationale:
`design-review/LAYOUT-AUDIT-PHASE-1.md` (local).

**Grid.** 12 columns, 64px margins, 24px gutter, 1312px content at 1440. Every text
measure is a span of it, never a pixel offset (`--grid-col`, `--measure`, `--ed-w`).

| Primitive | Columns | Width at 1440 |
| --- | --- | --- |
| Reading block (body, lead) | 1–5 | 533px, ~72 characters |
| Statement (key findings, key statements) | 1–7 | 755px |
| Two-column text (`EditorialColumns`, Project Overview, recommendations) | 1–5 · 7–11 | 533 + 135 gutter |
| Text + aside (quote, evidence, metadata) | text 1–7 (measure 533) · aside 8–12 | |
| Three-column comparison (stages, participants, Top Line findings, Section 02 gallery) | 4 · 4 · 4 | 421 |
| Full-width visual, board, diagram | 1–12 | 1312 |

DialKit Global Layout: readingSpan, twoColumnSpan, twoColumnBreakpoint (stack below 900px).

**Type roles.** Inter Tight 400/500 is the primary sans-serif for this preview. One token per semantic level (DialKit Typography);
line height and tracking belong to the role (`--lh-*`, `--ls-*` in global.css).

| Role | Size / line height | Used by |
| --- | --- | --- |
| display | 48 / 1.05 | H1 only |
| section | 36 / 1.15 | section titles 02–09 (Section 02 uses the same header) |
| statement | 28 / 1.2 | key statements, Section 06 theme findings, turning point titles, touchpoints, Moments name, Top Line recommendations (Regular) |
| finding | 22 / 1.3 | key findings, Top Line categories |
| heading | 18 / 1.4, 500 | stages, codes, participants, finding titles |
| lead | 18 / 1.55 | lead paragraphs |
| body | 16 / 1.6 | all running text, Turning Points included |
| caption | 12 / 1.45, gray | captions |
| label | Roboto Mono 11, uppercase | labels, section numbers, metadata |

Content headings are Medium 500; no 700. Below 720px: display 34, section 28, statement 24,
finding 20, so phones keep five levels. Section 01 keeps its approved subtitle and metadata block.

**Spacing by relationship** (DialKit Spacing): tight 8 (label → heading, divider → caption),
heading 16 (heading → text), paragraph 24 (paragraphs, list items, findings), block 48 (next
block inside a subsection, section header → content), subsection 80 (a new subsection).
Sections keep 96px padding and the divider.

**Narrative weight.** Section 06 theme findings are statements (28); supporting evidence steps
down through heading, body and caption. Section 06–08 findings and decisions keep the finding
role (22). Supporting findings (06 "Supporting finding") and the Section 09 reflections use
`key-finding--supporting`, the heading role (18), so they read below the core findings. The
Section 09 closing question stays a statement. Hierarchy comes from scale and space only.

**One rule per selector.** Type, spacing and measure live in one declaration per class
(duplicates merged 2026-12-17). Labels sit `--space-tight` (8) above what they label.

## Two-column editorial text (Esther, 2026-12-17)

Side-by-side editorial text uses `EditorialColumns`: equal top-aligned columns on the editorial
grid, columns 1–5 | 7–11 (533px measure, ~72 characters, one-column central gutter at 1440),
stacked below 900px. Not used for galleries, diagrams, sticky notes or text beside a visual.

## Section headings (Esther, 2026-12-17)

Section number and title: #111111 through `--color-section-heading`.
Secondary descriptions and captions stay gray.

## Typefaces

- Headings and body: self-hosted Inter Tight 400/500, under SIL OFL 1.1.
  This is the SF Compact-style preview. No Apple font binary is included.
  Geist stays available for existing DialKit settings. Phonic Trial is available
  only for local evaluation and is excluded from hosted builds.
- Labels, metadata, section numbers and contribution labels default to Roboto Mono.
- Reconstructed sticky notes and coding notes (all of them): Roboto Mono, 12px, line height 1.5,
  -0.011em, 20px padding, #F3EAED, matching the original FigJam coding notes. Roboto Mono is
  SIL OFL 1.1. Notes use real 400, 500, and 600 faces bundled from Fontsource.

### Sticky note weights (Esther, 2026-12-17)

| Role | Weight |
| --- | --- |
| Body text (default) | Regular 400 |
| Code numbers ("22", "03") | Regular 400 |
| Code titles, card headings, subsection labels ("Design decision:", "in:", "out:") | Medium 500 |
| Selected keywords: the original board's emphasis (`**…**` in board-notes.ts) | Semibold 600 |

Reserve Semibold for intentional source emphasis. Every research note uses the
shared `--font-research-note` token on `StickyNote`; the same CSS assigns the
role weights and disables synthetic faces with `font-synthesis: none`. Global
typography and saved DialKit family or weight overrides cannot change these
roles. DialKit still controls note size, line height, tracking, padding, colors,
and layout.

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

## Diagram connectors (Esther, 2026-12-17)

One rule for every arrow in every reconstructed diagram: it sits at the centre of the
whitespace between the two text blocks it joins.

    centreX = (sourceBlockRight + targetBlockLeft) / 2      (vertical: bottom and top)

Both ends sit symmetrically around that centre. No fixed offsets, no percentages of the SVG
width, no positions relative to the target alone. Block edges are measured from the rendered
SVG text (`getBBox`) after every layout and when fonts finish loading, so the rule holds when
text wraps, the font or size changes, columns resize, DialKit values move or the viewport
changes.

- Code: `DiagramConnector` (one relationship centred in a gap) and `ConnectorLayer` (measures
  the blocks named by `data-block` and draws every connector), in components/diagram/Diagram.tsx.
  Variants: horizontal or vertical, solid or dashed, bidirectional (two parallel lines),
  optional labels, length or "fill".
- Parallel mappings (several rows of two stages, e.g. Research → design): one shared axis,
  centred between the column boundaries (the widest source and the nearest target).
- Process arrows sit level with the first line of the node headings. A labelled relationship
  between two blocks (Translation gap, Intention / Suggestion) centres label and line as one
  group on the middle of both blocks.
- Fans (Listening Session): each line is centred between its own pair of blocks.
- DialKit "Diagrams": arrowLength 44, strokeWidth 1, arrowheadSize 6, labelSpacing 7,
  nodeGutter 14 (least space between an arrow end and text), verticalAlignment heading.
  Short, thin, centred, restrained.
- Turning Points (HTML accordion) follows the same rule: one arrow track between the two text
  columns, arrow centred in it.

## Horizontal-first diagrams (Esther, 2026-12-17)

Sequential diagrams read left to right on desktop. They stack vertically only when the content
requires it or a column would be narrower than its longest word or label (FlowDiagram
`MIN_COLUMN` 96px plus measured words), which in practice means phones and some tablets.

- Every row of a diagram shares one column grid, so corresponding stages line up across rows
  (Playlist generation vs Moments, Predefined vs Emergent intention).
- Row names are small mono labels above their rows; labelled rows get 64px between them.
- A sequence of several stages (`wide` in diagrams/index.tsx) is placed full width beneath its
  text, not in a side column.
- Original research artifacts are never redrawn by this rule.


## Section 01 metadata block (Esther, 2026-12-17)

On desktops 1280px and wider, the metadata and statistics block is 470px wide, sits 56px left of the right margin and uses a 72px column gutter (DialKit "First Screen": metadataOffset, metadataWidth, metadataGutter). Course, Duration, Role, 14 participants and 8 categories share the left axis. Term, Team, 6 interviews and 3 core themes share the right axis. Role spans both columns. Between 1025 and 1279px the block keeps its grid column so the space beside the introduction stays clear. Below 1025px it stacks as before. Section 01 only.

## Two-column alignment (Esther, 2026-12-17)

When two columns each hold subsection headings, the headings sit on shared grid rows, not in two independently stacked columns. Each block spans a heading track and a content track of the parent grid (CSS subgrid). Every track takes the height of its tallest block, and every block is top-aligned. No manual offsets, no fixed heights.

- Project Overview: PROJECT GOAL | MY ROLE on one heading track, TOP LINE SUMMARY | DESIGN RESPONSE on the next (`.overview-v__item`).
- Section 03 Starting Assumptions | Research Questions: header and intro tracks shared (`.context-team`).
- Other EditorialColumns pairs have one heading per column; both start on the same top track.
- The Esther label sits beside its heading, centred on it. Every heading row in a pair reserves the label height, so the label never moves a heading or changes a row.
- Checked with a larger label and a much longer block in one column: heading positions still match exactly.

## Top line report (Esther, 2026-12-17)

Section 06 only. No tabs: Confirmed, Challenged and Surprised sit side by side in one three-column grid. Their headings share a top track (subgrid).

- One shared `ResearchFinding` component and one set of `--tl-*` tokens (DialKit "Top Line Report") for all three categories. No per-category overrides, and nothing resizes by content length or state.
- Category headings: finding role (22px) Medium 500. Finding titles: 18px Medium 500; a finding with no separate title (Surprised) uses its statement as the title. Descriptions: global body size, Regular 400, secondary gray. Reference numbers (A1-A4): the mono metadata style (`indexed__id`).
- Spacing: heading 16 to content, paragraph 24 between findings, subsection 80 between groups; columns on the 24px grid gutter (merged into the editorial system, 2026-12-17).
- Open questions are not shown (Esther, 2026-12-17): findings lead straight into the recommendations at the same 88px group spacing. The questions stay in the content file and the original research documentation.
- Research evidence (Esther, 2026-12-17): each recommendation ends in a gray reference link (caption size, secondary color, thin underline) on a shared third row, pointing to the finding it draws on: D01 Theme 01, D02 and D03 A2 Ownership, D04 A3 Identity. The Challenged board's two team cards sit under A2 and A3, one card each, with their own caption; they are no longer shown below the recommendations. Styles live in `src/styles/topline.css`.
- Design recommendations: a 2 x 2 grid with shared rows. D01-D04 are small gray mono labels; titles use the statement role (28px) Regular, the largest type in the subsection, on the two-column grid (1–5 | 7–11).
- Hierarchy comes from type, scale and space only: no cards, fills, shadows or extra rules. Columns stack below 900px (findings) and 640px (questions, recommendations).

## Branching diagrams: orthogonal routing (Esther, 2026-12-17)

The default for any stage with more than one source or target (`FlowDiagram` fan, drawn by `DiagramBranch` in `Diagram.tsx`).

- Horizontal and vertical segments only: no diagonals, no curves, no boxes or borders.
- One vertical trunk, centred in the whitespace between the sources' right edge and the targets' left edge.
- Fan-in (Songs, Albums, Playlists): an unheaded stub from each source to the trunk, then one arrow into the target. Fan-out (Listening Session): one unheaded line to the trunk, then an arrow to each target. Arrowheads only where a line arrives.
- Every end keeps `nodeGutter` from its text; stroke and arrowhead come from the Diagrams DialKit panel, so routing follows those controls. Paths stay plain SVG `<path>` elements, editable after export.
- An optional, independent outcome is a dashed branch of the same trunk (`branch: "dashed"` on the node), not a step after another outcome. Listening Session: taste contribution is a dashed branch beside Temporary and Saved.
- Narrow screens stack the stages with one vertical arrow between them, as before.

## Text never touches a path (Esther, 2026-12-17)

Applies to every reconstructed SVG diagram (shared rule in `components/diagram`).

- Text bounds keep `TEXT_CLEARANCE` (20px) from any outline they sit inside or beside, such as circles and fields. `MIN_CLEARANCE` (16px) is the floor, used only when a narrow screen leaves no room at 20.
- Connector labels clear the line's whole envelope, arrowheads included, by `labelSpacing`; connector ends stop `nodeGutter` from text.
- Placement is computed from rendered bounds (`getBBox`), never fixed offsets, and is recomputed after web fonts load, on resize and when DialKit diagram values change.
- Aesthetic Sensibility (Section 09): each label sits as high as it can in its own field while clearing every circle. "What I already know" is centred in the innermost circle and wraps to more lines only when one line would come too close. If the middle field cannot hold "Aesthetic sensibility" and its description, the description wraps wider, then the clearance drops to 16, and on the narrowest screens the description moves just below the circles.
- Check: `collide` audit in the review scripts (minimum distance from every text box to every stroked path, at 1440, 1024, 768 and 390).


## Contents and supporting evidence

The floating desktop contents rail uses a single scroll position indicator shared
with the compact header menu. The active dot keeps #F3EAED with a thin outline.
Hover and keyboard focus reveal the labels. The mobile menu supports Escape
and keeps the Reflection link separate.

Research Findings start with their evidence hidden. Independent toggles reveal
the verbatim notes and source captions. The pink note itself scrolls at up to
25dvh, and the three findings columns remain top-aligned. Theme boards retain
their horizontal layout.

Sections 07 and 08 use the shared editorial grid for paired prose. Stacked tablet
columns retain a comfortable reading measure. Visual and prototype grids
continue to use their existing layouts.

## Section 09 · Reflection navigation

Four text tabs organize the approved reflection into Learning, Intelligence & Trust,
Aesthetic Sensibility, and Future Research. Learning opens by default. Each panel
uses the same editorial columns and keeps its associated diagrams, supporting
frameworks, and attribution. The closing statement stays full-width below the tabs
and preserves its own spacing and hierarchy.

Tabs use gray monospace numbers, regular labels, and a quiet pink underline. Arrow
keys, Home, and End move focus. Enter and Space switch panels. The selected panel
has a natural height and fades in over 180ms. Reduced-motion preferences remove the
fade. On narrower screens the tab row scrolls horizontally and the columns stack.
The Reflection Navigation group in DialKit controls spacing, type, indicator,
and duration. The floating contents and Individual Reflection page stay separate.

## Section 08 · Decision prototype grid

Decisions A–D use one common prototype-column measure. The left column fits two
screens at the existing device height and prototype scale, plus the internal
screen gap. Single-screen decisions align to its left edge. The text starts at
the same position in every decision, with a 56px default Prototype-to-Text Gap
and a maximum reading measure of 80ch. The row starts are top-aligned.

The pair scales down proportionally when space is limited. At a decision
container width of 740px or less the text stacks below the screens. Captions,
markers, and contribution attribution stay attached to their original content.
The Prototype-to-Text Gap slider lives in the existing Design Response group.

## Section 07 · Research to Design

The Research to Design heading and attribution sit above a 40:60 text-and-diagram
grid with a 72px gutter. The diagram's first rendered text line aligns with the
first line of the prose, accounting for both the SVG viewBox and its text metrics.
The rows share two text columns and one centered connector column. Arrows are
24–32px with a thin stroke and the mapping uses 16px inter-row spacing. The
diagram stacks under the prose at smaller widths and stays an editable SVG.

## Section 07 · Concept Evolution

The two text columns share one subsection heading and attribution. After a 72px
gap, the full-width SVG presents four stages with short centered arrows and
Roboto Mono Regular contributor names above their nodes. Esther keeps the pink
attribution label. The attribution disclaimer sits below the figure caption.
The sequence stacks when individual nodes no longer fit at a readable width.

Section 06's collapsible evidence notes and captions take the full finding width.
The note's 25dvh maximum includes padding and its vertical scroll stays internal.
Theme coding boards keep their existing horizontal layout.
