/**
 * Connects DialKit values to the rendered page.
 *
 * Numeric and color values become CSS custom properties on <html>, which the
 * stylesheet reads. Column spans are shared through React context, because they
 * depend on the live grid column count.
 */
import { createContext, lazy, Suspense, useContext, useLayoutEffect, type ReactNode } from "react"
import { DialRoot } from "dialkit"
import "dialkit/styles.css"
import { exportDiagrams } from "../components/diagram/Diagram"
import "@fontsource-variable/geist"
import "@fontsource/geist-mono/400.css"
import "@fontsource/geist-mono/500.css"
// Sticky notes: Roboto Mono, the FigJam coding-note face (OFL 1.1).
import "@fontsource/roboto-mono/400.css"
import "@fontsource/roboto-mono/500.css"
import "@fontsource/roboto-mono/600.css"
import "@fontsource/roboto-mono/700.css"
// Phonic Trial, local evaluation only: dev builds read the fonts installed on
// this Mac via local(). Production never loads this file (Geist fallback).
if (import.meta.env.DEV) import("../styles/fonts-local-dev.css")
import {
  editorEnabled,
  useAppearance,
  useDesignResponseControls,
  useGlobalLayout,
  useDeviceControls,
  useMotionControls,
  useOverviewControls,
  useDiagramControls,
  useResearchQuestionControls,
  useTurningPointControls,
  useStickyNoteControls,
  useResearchBoardControls,
  useEditorialBlockquoteControls,
  useContributionLabelControls,
  useFigureDividerControls,
  useDiagramExportControls,
  useFirstScreenControls,
  useTopLineControls,
  useResearchControls,
  useTypography,
} from "./controls"

export interface Layout {
  /** Diagram system parameters (see components/diagram). */
  diagram: ReturnType<typeof useDiagramControls>
  cols: number
  /** Convert a span measured on a 12-column grid to the current column count. */
  span: (of12: number) => number
  textCols: number
  artifactCols: number
  annotationCols: number
  showGrid: boolean
  /** Viewport width (px) below which EditorialColumns stack. */
  twoColumnBreakpoint: number
}

/** The hosted editor uses production-safe content and browser-local settings. */
const DialKitShell = editorEnabled
  ? lazy(() => import("./DialKitShell").then((m) => ({ default: m.DialKitShell })))
  : () => null

const LayoutContext = createContext<Layout | null>(null)

function LocalDiagramExports() {
  useDiagramExportControls((a) => {
    if (!import.meta.env.DEV) return
    if (a === "exportAll") exportDiagrams("all")
    if (a === "exportVisible") exportDiagrams("visible")
  })
  return null
}

export function useLayout(): Layout {
  const ctx = useContext(LayoutContext)
  if (!ctx) throw new Error("useLayout must be used inside <DesignProvider>")
  return ctx
}

function setVars(vars: Record<string, string | number>) {
  const style = document.documentElement.style
  for (const [key, value] of Object.entries(vars)) style.setProperty(key, String(value))
}

const px = (n: number) => `${n}px`

export function DesignProvider({ children }: { children: ReactNode }) {
  const g = useGlobalLayout()
  const t = useTypography()
  const a = useAppearance()
  const devices = useDeviceControls()
  const r = useResearchControls()
  const d = useDesignResponseControls()
  const m = useMotionControls()
  const ov = useOverviewControls()
  const dg = useDiagramControls()
  const rq = useResearchQuestionControls()
  const tp = useTurningPointControls()
  const editorialQuote = useEditorialBlockquoteControls()
  const board = useResearchBoardControls()
  const sn = useStickyNoteControls()
  const cl = useContributionLabelControls()
  const fd = useFigureDividerControls()
  const fs = useFirstScreenControls()
  const tl = useTopLineControls()

  const cols = Math.round(g.gridColumns)
  const span = (of12: number) => Math.min(cols, Math.max(1, Math.round((of12 * cols) / 12)))
  const artifactCols = Math.min(cols - 1, Math.max(1, Math.round(cols * r.imageToTextRatio)))

  useLayoutEffect(() => {
    setVars({
      // Global layout
      "--content-max-width": px(g.contentMaxWidth),
      // Two-column editorial text
      "--ed-col-max": px(g.twoColumnTextMaxWidth),
      "--ed-gutter": px(g.twoColumnGutter),
      "--ed-left": `${g.twoColumnRatio}fr`,
      "--ed-right": `${1 - g.twoColumnRatio}fr`,
      "--page-margin": px(g.pageMargin),
      "--grid-columns": cols,
      "--grid-gutter": px(g.gridGutter),
      "--section-spacing": px(g.sectionSpacing),
      "--section-padding-y": px(g.verticalPadding),
      // Typography
      "--font-heading": t.headingFont,
      "--font-body": t.bodyFont,
      "--font-label": t.labelFont,
      "--size-label": px(t.labelSize),
      "--size-key": px(t.keyFindingSize),
      "--size-display": px(t.displaySize),
      "--size-section": px(t.sectionHeadingSize),
      "--size-body": px(t.bodySize),
      "--size-caption": px(t.captionSize),
      "--weight-heading": t.headingWeight,
      "--weight-body": t.bodyWeight,
      "--tracking": `${t.letterSpacing}em`,
      "--tracking-label": `${t.labelLetterSpacing}em`,
      "--line-height": t.lineHeight,
      "--line-height-heading": t.headingLineHeight,
      // Appearance
      "--color-bg": a.background,
      "--color-text": a.text,
      "--color-text-secondary": a.secondaryText,
      "--color-accent": a.accent,
      "--color-accent-text": a.accentText,
      "--color-divider": a.divider,
      "--color-placeholder": a.placeholder,
      "--divider-thickness": px(a.dividerThickness),
      "--radius": px(a.cornerRadius),
      // Device screens
      "--device-height": px(devices.deviceHeight),
      // Project overview (02)
      "--ov-left": `${ov.columnRatio}fr`,
      "--ov-right": `${1 - ov.columnRatio}fr`,
      "--ov-col-gap": px(ov.columnGap),
      "--ov-text-width": px(ov.textWidth),
      "--ov-block-gap": px(ov.blockSpacing),
      "--gallery-width": px(ov.galleryWidth),
      "--gallery-screen-height": px(ov.screenHeight),
      "--gallery-gap": px(ov.screenGap),
      "--gallery-space-above": px(ov.spaceAboveGallery),
      "--gallery-space-below": px(ov.spaceBelowGallery),
      // Sticky notes: one token set for every note (components/StickyNote.tsx)
      "--editorial-quote-divider": editorialQuote.dividerColor,
      "--editorial-quote-thickness": px(editorialQuote.dividerThickness),
      "--editorial-quote-size": px(t.bodySize + editorialQuote.typography.sizeOffset),
      "--editorial-quote-line-height": t.lineHeight + editorialQuote.typography.lineHeightOffset,
      "--editorial-quote-weight": editorialQuote.typography.weight,
      "--editorial-quote-inset": px(editorialQuote.spacing.dividerInset),
      "--editorial-quote-paragraph-gap": px(editorialQuote.spacing.paragraphGap),
      "--board-min": px(board.minimumNoteWidth),
      "--board-height": px(board.sharedNoteHeight),
      "--board-max": px(board.maximumPreferredNoteWidth),
      "--board-pad": px(board.internalPadding),
      "--board-gap": px(board.noteGap),
      "--board-scrollbar": board.showScrollbar ? "thin" : "none",
      "--sticky-note-columns": Math.round(sn.widthColumns),
      "--sticky-note-bg": sn.background,
      "--sticky-note-font": sn.fontFamily,
      "--sticky-note-size": px(sn.fontSize),
      "--sticky-note-weight-body": sn.bodyWeight,
      "--sticky-note-weight-number": sn.codeNumberWeight,
      "--sticky-note-weight-title": sn.titleWeight,
      "--sticky-note-weight-keyword": sn.keywordWeight,
      "--sticky-note-line-height": sn.lineHeight,
      "--sticky-note-tracking": `${sn.letterSpacing}em`,
      "--sticky-note-padding": px(sn.padding),
      "--sticky-note-gap": px(sn.gap),
      // First screen (Quiet Editorial)
      "--fs-title": px(fs.titleSize),
      "--fs-title-lh": fs.titleLeading,
      "--fs-title-ls": `${fs.titleTracking}em`,
      "--fs-sub": px(fs.subtitleSize),
      "--fs-measure": px(fs.measure),
      "--fs-meta": px(fs.metaSize),
      "--fs-top": px(fs.topSpace),
      "--fs-gap": px(fs.blockGap),
      "--fs-meta-offset": px(fs.metadataOffset),
      "--fs-meta-width": px(fs.metadataWidth),
      "--fs-meta-gutter": px(fs.metadataGutter),
      "--fs-hero-height": `${fs.heroHeight}svh`,
      "--fs-hero-align": ({ top: "flex-start", center: "center", bottom: "flex-end" } as Record<string, string>)[fs.verticalAlignment] ?? "center",
      // Section 06 Top Line Report: shared type for all three categories
      "--tl-category-size": px(tl.categorySize),
      "--tl-category-weight": tl.categoryWeight,
      "--tl-title-size": px(tl.findingTitleSize),
      "--tl-title-weight": tl.findingTitleWeight,
      "--tl-heading-gap": px(tl.headingToContent),
      "--tl-finding-gap": px(tl.findingGap),
      "--tl-rec-size": px(tl.recommendationSize),
      "--tl-rec-weight": tl.recommendationWeight,
      "--tl-gutter": px(tl.columnGutter),
      "--tl-group-gap": px(tl.groupSpacing),
      // Esther contribution label (background shared with sticky notes)
      "--contribution-size": px(cl.fontSize),
      "--contribution-pad-y": px(cl.paddingY),
      "--contribution-pad-x": px(cl.paddingX),
      "--contribution-radius": px(cl.cornerRadius),
      "--contribution-gap": px(cl.headingGap),
      "--contribution-text": cl.textColor,
      // Figure divider (visual → caption)
      "--figure-divider-display": fd.visible ? "block" : "none",
      "--figure-divider-thickness": px(fd.thickness),
      "--figure-divider-color": fd.color,
      "--figure-divider-above": px(fd.spaceAbove),
      "--figure-divider-below": px(fd.spaceBelow),
      // Research questions (03)
      "--rq-width": `${rq.questionWidthPercent}%`,
      "--rq-label-gap": px(rq.labelSpacing),
      "--rq-gap": px(rq.verticalGap),
      // Turning points (04)
      "--tp-title-size": px(tp.titleSize),
      "--tp-title-weight": tp.titleWeight,
      "--tp-label-size": px(tp.labelSize),
      "--tp-body-size": px(tp.bodySize),
      "--tp-body-lh": tp.bodyLineHeight,
      "--tp-body-ls": `${tp.bodyLetterSpacing}em`,
      "--tp-measure": px(tp.textMaxWidth),
      "--tp-col-gap": px(tp.columnGap),
      "--tp-changed-weight": tp.changedWeight,
      "--tp-row-spacing": px(tp.rowSpacing),
      "--tp-expanded-spacing": px(tp.expandedContentSpacing),
      "--tp-duration": `${tp.animationDuration}ms`,
      "--tp-head-gap": px(tp.headToColumns),
      // Research sections
      "--artifact-scale": r.artifactScale,
      "--turning-point-gap": px(r.turningPointSpacing),
      "--evidence-gap": px(r.evidenceBlockSpacing),
      "--diagram-max-width": px(r.diagramMaxWidth),
      "--quote-size": px(r.quoteTypography.size),
      "--quote-line-height": r.quoteTypography.lineHeight,
      "--quote-style": r.quoteTypography.italic ? "italic" : "normal",
      // Design response
      "--prototype-scale": d.prototypeScale,
      "--screen-gap": px(d.screenSpacing),
      "--annotation-gap": px(d.annotationSpacing),
      "--marker-size": px(d.annotationMarkerSize),
      "--flow-screen-width": px(d.flowScreenWidth),
      // Motion (reduced-motion users always get 0 via CSS)
      "--transition-ms": `${m.transitionMs}ms`,
    })
  })

  const layout: Layout = {
    diagram: dg,
    cols,
    span,
    textCols: span(r.textColumnWidth),
    artifactCols,
    annotationCols: span(d.annotationWidth),
    showGrid: g.showGridOverlay,
    twoColumnBreakpoint: g.twoColumnBreakpoint,
  }

  return (
    <LayoutContext.Provider value={layout}>
      {children}
      {import.meta.env.DEV && <LocalDiagramExports />}
      {editorEnabled && <DialRoot position="top-right" theme="light" />}
      {editorEnabled && (
        <Suspense fallback={null}>
          <DialKitShell />
        </Suspense>
      )}
    </LayoutContext.Provider>
  )
}
