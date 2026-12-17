/**
 * FlowDiagram · the general layout for the reconstructed research diagrams.
 *
 * A diagram is one or more rows; a row is a sequence of stages; a stage holds
 * one or more nodes stacked vertically (several nodes = a fan-in or fan-out).
 * Each stage says how it is reached from the stage before it:
 *   "arrow"       directional, straight line + open arrowhead
 *   "dashed"      directional but optional
 *   "reciprocal"  two parallel lines in opposite directions
 *
 * Horizontal first (DESIGN.md): stages run left to right, and every row uses
 * one shared column grid, so corresponding stages line up across rows. The
 * diagram stacks vertically only when a column would be narrower than its
 * longest word. Row labels sit above their row as small mono labels.
 * Connectors are drawn by <ConnectorLayer>, centred in the measured
 * whitespace between blocks. Titles, sources and attribution live in the
 * figure caption, not in the SVG.
 */
import type { ReactElement } from "react"
import { useLayout } from "../../design/DesignProvider"
import { ConnectorLayer, DiagramSvg, DNode, layoutNode, measure, useContainerWidth, useTokens, type LinkSpec, type NodeLayout, type NodeSpec } from "./Diagram"

export type Link = "arrow" | "dashed" | "reciprocal"

export interface Stage {
  nodes: NodeSpec[]
  /** How this stage is reached from the previous one (ignored on the first). */
  link?: Link
  label?: string
  /** For "reciprocal": the label of the line going back. */
  labelBack?: string
  /** Relative width of this stage's column (default 1). */
  grow?: number
}

export interface Row {
  /** Small mono label above the row, e.g. "Moments". */
  label?: string
  stages: Stage[]
}

const STAGE_GAP = 14 // between nodes stacked in one stage
const ROW_GAP = 40
/** Between rows that carry labels: two processes read as two, not one. */
const LABELED_ROW_GAP = 64
const LABEL_GAP = 14 // row label to its row
/** Narrowest column a stage may have before the diagram stacks. */
const MIN_COLUMN = 96

export function FlowDiagram({
  rows,
  title,
  desc,
  exportName,
  maxNodeWidth = 340,
  compactMapping = false,
  creditedSequence = false,
}: {
  rows: Row[]
  title: string
  desc: string
  exportName: string
  maxNodeWidth?: number
  compactMapping?: boolean
  creditedSequence?: boolean
}) {
  const { diagram: dial } = useLayout()
  const t = useTokens()
  const [ref, containerWidth] = useContainerWidth<HTMLDivElement>()
  const compact = compactMapping || creditedSequence
  const p = {
    ...dial,
    nodeMinHeight: 0,
    ...(compact ? {
      arrowLength: Math.max(24, Math.min(32, dial.arrowLength)),
      strokeWidth: Math.min(1, dial.strokeWidth),
      internalPadding: 0,
    } : {}),
  }
  const rowGap = compactMapping ? 16 : ROW_GAP

  const widthLimit = creditedSequence && containerWidth ? containerWidth : dial.diagramWidth
  const available = Math.min(widthLimit, containerWidth || widthLimit)
  const stages = rows.flatMap((row) => row.stages)
  const labelWidth = (text: string) => (t ? measure(text, `${dial.labelSize + 1}px ${t.fontBody}`) : 0)
  // Column spacing holds the arrow (or its label) plus a gutter on each side.
  const spacing = Math.max(
    compact ? 0 : dial.nodeSpacing,
    p.arrowLength + 2 * p.nodeGutter,
    ...stages.flatMap((s) => [s.label, s.labelBack].map((l) => (l ? labelWidth(l) + 2 * dial.nodeGutter : 0))),
  )
  // One column grid for every row, taken from the row with the most stages.
  const gridRow = rows.reduce((a, b) => (b.stages.length > a.stages.length ? b : a))
  const grows = gridRow.stages.map((s) => s.grow ?? 1)
  const totalGrow = grows.reduce((a, b) => a + b, 0)
  const inner = available - (grows.length - 1) * spacing
  let columns = grows.map((g) => Math.min((inner * g) / totalGrow, maxNodeWidth * g))
  if (compactMapping && t && columns.length === 2) {
    const font = `500 ${p.titleSize}px ${t.fontHeading}`
    const left = Math.min(inner * 0.46, Math.max(MIN_COLUMN,
      ...rows.flatMap(row => row.stages[0].nodes.map(node => measure(node.title, font))),
    ))
    columns = [left, inner - left]
  }
  // Stack only when a column cannot hold its longest word or label.
  const minColumn = t
    ? Math.max(
        MIN_COLUMN,
        ...stages.flatMap((s) =>
          s.nodes.flatMap((n) => [
            ...n.title.split(/\s+/).map((w) => measure(w, `500 ${dial.titleSize}px ${t.fontHeading}`)),
            n.eyebrow ? measure(n.eyebrow.toUpperCase(), `${dial.labelSize}px ${t.fontLabel}`, 0.06, dial.labelSize) : 0,
            n.contributor ? measure(n.contributor.name, `400 ${dial.labelSize}px "Roboto Mono"`) + (n.contributor.personal ? 14 : 0) : 0,
          ]),
        ),
      )
    : MIN_COLUMN
  const stacked = containerWidth > 0 && Math.min(...columns.map((c, i) => c / grows[i])) < minColumn
  // Parallel mapping: several rows of exactly two stages share one arrow axis.
  const mapping = rows.length > 1 && rows.every((r) => r.stages.length === 2)

  let body = null
  let width = available
  let height = 1

  if (t) {
    const els: ReactElement[] = []
    const links: LinkSpec[] = []
    const id = (ri: number, si: number, ni: number) => `${exportName}-${ri}-${si}-${ni}`
    const ids = (ri: number, si: number, stage: Stage) => stage.nodes.map((_, ni) => id(ri, si, ni))
    const linkFor = (ri: number, si: number, stage: Stage, prev: Stage, vertical: boolean): LinkSpec => {
      const fan = !vertical && (prev.nodes.length > 1 || stage.nodes.length > 1)
      const labeled = !!(stage.label || stage.labelBack)
      return {
        from: ids(ri, si - 1, prev),
        to: ids(ri, si, stage),
        orientation: vertical ? "vertical" : "horizontal",
        variant: stage.link === "dashed" ? "dashed" : "solid",
        bidirectional: stage.link === "reciprocal",
        label: stage.label,
        labelBack: stage.labelBack,
        fan,
        variants: fan ? stage.nodes.map((n) => (n.branch === "dashed" ? "dashed" : stage.link === "dashed" ? "dashed" : "solid")) : undefined,
        axis: mapping && !vertical && !compactMapping ? "mapping" : undefined,
        columnGap: compactMapping && !vertical ? [columns[0], columns[0] + spacing] : undefined,
        // A labelled relationship between two blocks centres on both blocks
        // as one group; process arrows follow the DialKit alignment.
        cross: labeled || dial.verticalAlignment === "middle" ? "middle" : "heading",
      }
    }
    const rowLabel = (ri: number, label: string, y: number) => (
      <text key={`rl${ri}`} className="d-eyebrow" x={0} y={y + p.labelSize} style={{ fontSize: p.labelSize }}>
        {label}
      </text>
    )
    let y = 0

    if (stacked) {
      const w = Math.min(available, 420)
      width = w
      const between = p.arrowLength + 2 * p.nodeGutter
      rows.forEach((row, ri) => {
        if (row.label) {
          els.push(rowLabel(ri, row.label, y))
          y += p.labelSize + LABEL_GAP
        }
        row.stages.forEach((stage, si) => {
          if (si > 0) {
            links.push(linkFor(ri, si, stage, row.stages[si - 1], true))
            y += between
          }
          stage.nodes.forEach((spec, ni) => {
            const n = layoutNode(spec, 0, y, p, t, w)
            els.push(<DNode key={id(ri, si, ni)} id={id(ri, si, ni)} n={n} p={p} />)
            y = n.y + n.height + (ni < stage.nodes.length - 1 ? STAGE_GAP : 0)
          })
        })
        y += row.label ? LABELED_ROW_GAP : rowGap
      })
      height = y - (rows.at(-1)!.label ? LABELED_ROW_GAP : rowGap)
    } else {
      const xs = columns.map((_, i) => columns.slice(0, i).reduce((a, c) => a + c + spacing, 0))
      rows.forEach((row, ri) => {
        if (row.label) {
          els.push(rowLabel(ri, row.label, y))
          y += p.labelSize + LABEL_GAP
        }
        // Lay out each stage's nodes at y = 0 to learn its height.
        const laid = row.stages.map((stage, si) => {
          let sy = 0
          const nodes: NodeLayout[] = stage.nodes.map((spec) => {
            const n = layoutNode(spec, xs[si], sy, p, t, columns[si])
            sy = n.y + n.height + STAGE_GAP
            return n
          })
          return { nodes, h: sy - STAGE_GAP }
        })
        const rowH = Math.max(...laid.map((s) => s.h))
        // Top-align stages; centre them only when the row fans in or out.
        const fans = row.stages.some((st) => st.nodes.length > 1)
        laid.forEach((s, si) => {
          const dy = y + (fans ? (rowH - s.h) / 2 : 0)
          s.nodes.forEach((n, ni) => {
            const placed = layoutNode(n.spec, n.x, n.y + dy, p, t, columns[si])
            els.push(<DNode key={id(ri, si, ni)} id={id(ri, si, ni)} n={placed} p={p} />)
          })
          if (si > 0) links.push(linkFor(ri, si, row.stages[si], row.stages[si - 1], false))
        })
        y += rowH + (row.label ? LABELED_ROW_GAP : rowGap)
      })
      height = y - (rows.at(-1)!.label ? LABELED_ROW_GAP : rowGap)
    }
    body = (
      <>
        {els}
        <ConnectorLayer links={links} p={p} />
      </>
    )
  }

  return (
    <div ref={ref} className="d-host">
      <DiagramSvg width={width} height={Math.max(height, 1)} maxWidth={stacked ? 420 : widthLimit} title={title} desc={desc} exportName={exportName}>
        {body}
      </DiagramSvg>
    </div>
  )
}
