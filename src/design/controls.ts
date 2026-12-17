/**
 * DialKit control panels.
 *
 * The defaults below ARE the site's design tokens. In development, the DialKit
 * panel edits them live; its "Save" button writes the chosen values back into
 * this file (via the dialkit/vite plugin). On the public portfolio the panel is hidden and
 * these defaults are used as they are.
 *
 * Keep each config as an inline object literal so Save can find and rewrite it.
 */
import { useDialKit } from "dialkit"

/** Persist values, versions and thumbnails across reloads, in the local and hosted editors. */
export const editorEnabled = import.meta.env.DEV || import.meta.env.MODE === "dialkit"
const persist = editorEnabled

const FONT_STACKS = [
  // Phonic Trial: local evaluation only. "Phonic Local" is defined in
  // styles/fonts-local-dev.css (dev only); in production the stack falls back to Geist.
  { value: '"Phonic Local", "Geist Variable", Geist, system-ui, sans-serif', label: "Phonic Trial (local, dev)" },
  { value: '"Geist Variable", Geist, system-ui, sans-serif', label: "Geist" },
  { value: '"Helvetica Neue", Helvetica, Arial, sans-serif', label: "Helvetica" },
  { value: "Arial, Helvetica, sans-serif", label: "Arial" },
  { value: 'system-ui, -apple-system, "Segoe UI", sans-serif', label: "System UI" },
  { value: 'Georgia, "Times New Roman", serif', label: "Georgia" },
  { value: '"Times New Roman", Times, serif', label: "Times" },
  { value: 'ui-monospace, "SF Mono", Menlo, monospace', label: "Monospace" },
  // Sticky-note face, from the original DES 481 FigJam coding notes (Roboto Mono Medium,
  // SIL OFL 1.1, bundled via @fontsource/roboto-mono). Kept above Geist Mono so
  // GEIST_MONO stays the last entry.
  { value: '"Roboto Mono", ui-monospace, "SF Mono", Menlo, monospace', label: "Roboto Mono (FigJam original)" },
  { value: '"Geist Mono", ui-monospace, "SF Mono", Menlo, monospace', label: "Geist Mono" },
]

const GEIST_MONO = FONT_STACKS[FONT_STACKS.length - 1].value
const PHONIC = FONT_STACKS[0].value
const GEIST = FONT_STACKS[1].value
/** Phonic for local evaluation; production keeps Geist until a webfont licence is confirmed. */
const TEXT_FONT = import.meta.env.DEV ? PHONIC : GEIST

export function useGlobalLayout() {
  return useDialKit(
    "Global Layout",
    {
      contentMaxWidth: [1440, 960, 1920, 10],
      pageMargin: [64, 16, 200, 1],
      gridColumns: [12, 4, 16, 1],
      gridGutter: [24, 0, 64, 1],
      sectionSpacing: [0, 0, 240, 1],
      verticalPadding: [96, 24, 240, 1],
      showGridOverlay: false,
      // Editorial grid (Esther, 2026-12-17, layout audit): every text measure is a
      // span of the 12-column grid. Reading block: columns 1–5 (533px at 1440, ~72
      // characters). Two-column text: columns 1–5 | 7–11, a one-column central gutter.
      readingSpan: [5, 4, 7, 1],
      twoColumnSpan: [5, 3, 6, 1],
      twoColumnBreakpoint: [900, 600, 1200, 10],
    },
    { id: "global-layout", persist },
  )
}

export function useTypography() {
  return useDialKit(
    "Typography",
    {
      // Phase 03B (Quiet Editorial): Geist for text, a compact scale.
      headingFont: { type: "select", options: import.meta.env.DEV ? FONT_STACKS : FONT_STACKS.slice(1), default: TEXT_FONT },
      bodyFont: { type: "select", options: import.meta.env.DEV ? FONT_STACKS : FONT_STACKS.slice(1), default: TEXT_FONT },
      labelFont: { type: "select", options: import.meta.env.DEV ? FONT_STACKS : FONT_STACKS.slice(1), default: GEIST_MONO },
      // Semantic type roles (Esther, 2026-12-17, layout audit). One size per role;
      // line height and tracking follow the role in global.css ("Type roles").
      displaySize: [48, 32, 120, 1], // H1 only
      sectionHeadingSize: [36, 18, 72, 1], // section titles 02–09
      statementSize: [28, 20, 48, 1], // key statements, turning points, touchpoints, Moments, recommendations
      keyFindingSize: [22, 18, 56, 1], // primary findings, decision titles, Top Line categories
      headingSize: [18, 15, 24, 0.5], // content headings: stages, codes, participants, finding titles
      leadSize: [18, 15, 24, 0.5], // lead paragraphs
      bodySize: [16, 13, 24, 0.5],
      captionSize: [12, 9, 16, 0.5],
      labelSize: [11, 9, 16, 0.5],
      headingWeight: [500, 300, 800, 10],
      bodyWeight: [400, 300, 600, 100],
      labelLetterSpacing: [0.04, 0, 0.2, 0.01],
      lineHeight: [1.6, 1.1, 2, 0.05],
    },
    { id: "typography", persist, defaultCollapsed: true },
  )
}

/** Spacing by relationship (Esther, 2026-12-17, layout audit). Every vertical gap in
 *  the case study is one of these; section padding stays in Global Layout. */
export function useSpacingControls() {
  return useDialKit(
    "Spacing",
    {
      tight: [8, 2, 16, 1], // label → heading, divider → caption
      heading: [16, 8, 32, 1], // heading → its text
      paragraph: [24, 12, 40, 1], // between paragraphs, list items, findings in a group
      block: [48, 24, 96, 1], // next block inside a subsection
      subsection: [80, 48, 160, 1], // a new subsection
    },
    { id: "spacing", persist, defaultCollapsed: true },
  )
}

export function useAppearance() {
  return useDialKit(
    "Appearance",
    {
      background: { type: "color", default: "#ffffff", allowGradient: false },
      text: { type: "color", default: "#000000", allowGradient: false },
      secondaryText: { type: "color", default: "#6b6b6b", allowGradient: false },
      accent: { type: "color", default: "#1DB954", allowGradient: false },
      accentText: { type: "color", default: "#127A3A", allowGradient: false },
      divider: { type: "color", default: "#d4d4d4", allowGradient: false },
      placeholder: { type: "color", default: "#ececec", allowGradient: false },
      dividerThickness: [1, 0.5, 4, 0.5],
      cornerRadius: [0, 0, 24, 1],
    },
    { id: "appearance", persist, defaultCollapsed: true },
  )
}

/** Shared by current device figures. Keep the saved panel ID across upgrades. */
export function useDeviceControls() {
  return useDialKit(
    "Device Screens",
    {
      deviceHeight: [460, 280, 680, 1],
    },
    { id: "hero-facts", persist, defaultCollapsed: true },
  )
}

export function useOverviewControls() {
  return useDialKit(
    "Project Overview",
    {
      // Columns, measure and spacing come from the shared grid and Spacing panel.
      screenHeight: [560, 360, 760, 1],
    },
    { id: "project-overview", persist, defaultCollapsed: true },
  )
}

export function useResearchQuestionControls() {
  return useDialKit(
    "Research Questions",
    {
      questionWidthPercent: [100, 50, 100, 1],
      labelSpacing: [18, 0, 40, 1],
      verticalGap: [72, 24, 120, 1],
    },
    { id: "research-questions", persist, defaultCollapsed: true },
  )
}

export function useTurningPointControls() {
  return useDialKit(
    "Turning Points",
    {
      // Title, label and body type come from the shared Typography roles.
      textMaxWidth: [410, 280, 540, 10],
      columnGap: [36, 24, 64, 1],
      changedWeight: [500, 400, 700, 100],
      rowSpacing: [56, 32, 120, 1],
      expandedContentSpacing: [24, 8, 80, 1],
      animationDuration: [220, 0, 400, 10],
      headToColumns: [24, 12, 56, 1],
    },
    { id: "turning-points", persist, defaultCollapsed: true },
  )
}

/** Section 01, Quiet Editorial · Current Build. */
export function useFirstScreenControls() {
  return useDialKit(
    "First Screen",
    {
      // Title size is Typography → displaySize (the H1 is the one display role).
      titleLeading: [1.05, 0.95, 1.4, 0.01],
      titleTracking: [-0.03, -0.06, 0.02, 0.005],
      subtitleSize: [20, 15, 28, 0.5],
      measure: [520, 420, 720, 10],
      metaSize: [13, 11, 16, 0.5],
      topSpace: [72, 16, 160, 1],
      blockGap: [32, 12, 72, 1],
      // Full-viewport hero (Esther, 2026-12-17): % of the small viewport height, minus the header.
      heroHeight: [100, 50, 100, 1],
      verticalAlignment: { type: "select", options: ["top", "center", "bottom"], default: "center" },
      // Metadata + statistics block, desktop only (Esther, 2026-12-17): pulled left of the
      // right margin, wider, with a wider gutter, so neither column is compressed.
      metadataOffset: [56, 0, 160, 1],
      metadataWidth: [470, 320, 640, 1],
      metadataGutter: [72, 24, 120, 1],
    },
    { id: "first-screen", persist, defaultCollapsed: true },
  )
}

/** The Esther label (components/PersonalContributionLabel.tsx). Its background is the
 *  Sticky Notes background, so it has no colour control of its own. */
export function useContributionLabelControls() {
  return useDialKit(
    "Contribution Label",
    {
      fontSize: [10.5, 9, 13, 0.5],
      paddingY: [3, 0, 8, 1],
      paddingX: [8, 2, 16, 1],
      cornerRadius: [2, 0, 8, 1],
      headingGap: [8, 2, 24, 1],
      textColor: { type: "color", default: "#111111", allowGradient: false },
    },
    { id: "contribution-label", persist, defaultCollapsed: true },
  )
}

/** One panel for every reconstructed sticky note (components/StickyNote.tsx). */
export function useStickyNoteControls() {
  return useDialKit(
    "Sticky Notes",
    {
      widthColumns: [3, 2, 6, 1],
      background: { type: "color", default: "#F3EAED", allowGradient: false },
      // Research-note family and role weights are fixed in the shared stylesheet.
      fontSize: [12, 10, 16, 0.5],
      lineHeight: [1.5, 1.3, 1.8, 0.05],
      letterSpacing: [-0.011, -0.03, 0.04, 0.001],
      padding: [20, 12, 32, 1],
      gap: [24, 8, 48, 1],
    },
    { id: "sticky-notes", persist, defaultCollapsed: true },
  )
}

/** Floating table of contents (Esther, 2026-12-17): desktop dot rail at the left edge. */
export function useTocControls() {
  return useDialKit(
    "Table of Contents",
    {
      horizontalPosition: [24, 8, 96, 1],
      dotSize: [7, 4, 12, 0.5],
      dotSpacing: [22, 12, 36, 1],
      activeColor: { type: "color", default: "#F3EAED", allowGradient: false },
      inactiveColor: { type: "color", default: "#D2D2D2", allowGradient: false },
      labelSize: [13, 11, 18, 0.5],
      labelSpacing: [14, 6, 32, 1],
      rowHeight: [42, 28, 60, 1],
      numberToLabelGap: [12, 6, 24, 1],
      sidebarWidth: [360, 280, 520, 4],
      backgroundColor: { type: "color", default: "#FAF9F6", allowGradient: false },
      backgroundOpacity: [45, 0, 100, 1],
      backdropBlur: [28, 0, 60, 1],
      noiseOpacity: [1.5, 0, 10, 0.5],
      durationMs: [220, 0, 400, 10],
    },
    { id: "table-of-contents", persist, defaultCollapsed: true },
  )
}

/** Section 06 Top Line Report (Esther, 2026-12-17): one set of type tokens shared by
 *  Confirmed, Challenged and Surprised; recommendations carry the most weight. */
export function useReflectionNavigationControls() {
  return useDialKit(
    "Reflection Navigation",
    {
      navigationSpacing: [36, 12, 72, 1],
      fontSize: [14, 11, 20, 0.5],
      activeIndicatorColor: { type: "color", default: "#F3EAED", allowGradient: false },
      activeIndicatorThickness: [3, 1, 6, 0.5],
      contentOffset: [40, 16, 80, 1],
      panelSpacing: [40, 16, 80, 1],
      transitionDuration: [180, 0, 400, 10],
    },
    { id: "reflection-navigation", persist, defaultCollapsed: true },
  )
}

export function useTopLineControls() {
  return useDialKit(
    "Top Line Report",
    {
      // Sizes, gutter and spacing come from the shared roles (categories: keyFinding,
      // finding titles: heading, recommendations: statement). Weights stay here.
      categoryWeight: [500, 400, 600, 100],
      findingTitleWeight: [500, 400, 600, 100],
      recommendationWeight: [400, 300, 600, 100],
    },
    { id: "top-line-report", persist, defaultCollapsed: true },
  )
}

/** Hairline between every visual and its caption (Esther, 2026-12-17). Shared by all figures. */
export function useFigureDividerControls() {
  return useDialKit(
    "Figure Divider",
    {
      visible: true,
      thickness: [0.5, 0.25, 2, 0.25],
      color: { type: "color", default: "#C8C8C8", allowGradient: false },
      spaceAbove: [12, 0, 32, 1],
      spaceBelow: [8, 0, 32, 1],
    },
    { id: "figure-divider", persist, defaultCollapsed: true },
  )
}

/** Dev only: SVG export moved out of the page into DialKit (Esther, 2026-12-17). */
export function useDiagramExportControls(onAction: (action: string) => void) {
  return useDialKit(
    "Diagram Export",
    {
      exportVisible: { type: "action", label: "Export diagram in view (SVG)" },
      exportAll: { type: "action", label: "Export all diagrams (SVG)" },
    },
    { id: "diagram-export", defaultCollapsed: true, onAction },
  )
}

export function useDiagramControls() {
  return useDialKit(
    "Diagrams",
    {
      diagramWidth: [1000, 560, 1312, 10],
      nodeWidth: [248, 180, 340, 1],
      nodeMinHeight: [150, 90, 260, 1],
      nodeSpacing: [72, 32, 160, 1],
      internalPadding: [14, 0, 32, 1],
      // Connectors (every diagram, DiagramConnector). Each arrow sits at the
      // centre of the whitespace between the two text blocks it joins.
      arrowLength: [44, 16, 120, 1],
      arrowheadSize: [6, 3, 12, 0.5],
      strokeWidth: [1, 0.5, 2.5, 0.25],
      /** Least clear space between an arrow's end and a text block. */
      nodeGutter: [14, 4, 40, 1],
      /** Space between a connector's line and its relationship label. */
      labelSpacing: [7, 2, 24, 0.5],
      /** Process arrows: level with the node headings, or the middle of the blocks. */
      verticalAlignment: { type: "select", options: ["heading", "middle"], default: "heading" },
      labelSize: [11, 9, 14, 0.5],
      titleSize: [19, 14, 28, 0.5],
      bodySize: [14, 12, 18, 0.5],
    },
    { id: "diagrams", persist, defaultCollapsed: true },
  )
}

export function useResearchControls() {
  return useDialKit(
    "Research Sections",
    {
      artifactScale: [1, 0.5, 1, 0.01],
      textColumnWidth: [7, 4, 12, 1],
      imageToTextRatio: [0.58, 0.3, 0.75, 0.01],
      turningPointSpacing: [24, 0, 96, 1],
      evidenceBlockSpacing: [24, 0, 96, 1],
      diagramMaxWidth: [1000, 480, 1440, 10],
      participantMatrix: {
        cellPadding: [28, 24, 32, 1],
        titleSize: [17, 16, 18, 0.5],
        bodySize: [14.5, 14, 15, 0.5],
        dividerColor: { type: "color", default: "#E6D5DC", allowGradient: false },
      },
    },
    { id: "research-sections", persist, defaultCollapsed: true },
  )
}

export function usePrototypeGalleryControls() {
  return useDialKit(
    "Prototype Gallery",
    {
      headingToGalleryGap: [36, 16, 64, 1],
      galleryRowGap: [56, 24, 96, 1],
      screenBorderColor: { type: "color", default: "#D8D8D8", allowGradient: false },
      borderWidth: [1, 0, 3, 0.25],
      cornerRadius: [0, 0, 16, 1],
    },
    { id: "prototype-gallery", persist, defaultCollapsed: true },
  )
}

export function useDesignResponseControls() {
  return useDialKit(
    "Design Response",
    {
      prototypeScale: [1, 0.5, 1, 0.01],
      screenSpacing: [24, 0, 120, 1],
      prototypeToTextGap: [56, 48, 64, 1],
      annotationWidth: [5, 3, 7, 1],
      annotationMarkerSize: [24, 14, 48, 1],
      flowScreenWidth: [168, 100, 320, 1],
    },
    { id: "design-response", persist, defaultCollapsed: true },
  )
}

export function useMotionControls() {
  return useDialKit(
    "Motion",
    {
      transitionMs: [200, 0, 800, 10],
    },
    { id: "motion", persist, defaultCollapsed: true },
  )
}

export function useResearchBoardControls() {
  return useDialKit("Horizontal Research Board", {
    minimumNoteWidth: [240, 160, 480, 4],
    sharedNoteHeight: [360, 200, 720, 8],
    maximumPreferredNoteWidth: [520, 280, 800, 4],
    internalPadding: [20, 12, 40, 1],
    noteGap: [24, 8, 48, 1],
    showScrollbar: true,
  }, { id: "research-board", persist, defaultCollapsed: true })
}

export function useEditorialBlockquoteControls() {
  return useDialKit("Editorial Blockquote", {
    dividerColor: { type: "color", default: "#F3EAED", allowGradient: false },
    dividerThickness: [1.5, 1, 2, 0.1],
    typography: {
      sizeOffset: [0, -2, 6, 0.5],
      lineHeightOffset: [0, -0.1, 0.3, 0.05],
      weight: [400, 300, 600, 100],
    },
    spacing: {
      dividerInset: [28, 12, 56, 1],
      paragraphGap: [16, 8, 40, 1],
    },
  }, { id: "editorial-blockquote", persist, defaultCollapsed: true })
}
