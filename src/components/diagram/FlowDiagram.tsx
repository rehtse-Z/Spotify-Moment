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
 * Wide containers lay stages out left to right; narrow containers stack every
 * stage vertically at a readable width, so text never shrinks below its size.
 * Titles, sources and attribution live in the figure caption, not in the SVG.
 */
import { useLayoutEffect, useRef, useState, type ReactElement } from "react"
import { useLayout } from "../../design/DesignProvider"
import { DArrow, DiagramSvg, DNode, layoutNode, measure, useContainerWidth, useTokens, type DiagramParams, type NodeLayout, type NodeSpec } from "./Diagram"

export type Link = "arrow" | "dashed" | "reciprocal"

export interface Stage {
  nodes: NodeSpec[]
  /** How this stage is reached from the previous one (ignored on the first). */
  link?: Link
  label?: string
  /** For "reciprocal": the label of the line going back. */
  labelBack?: string
  /** Relative width of this stage in a row (default 1). */
  grow?: number
}

export interface Row {
  /** Short mono label in a left gutter, e.g. "01". */
  label?: string
  stages: Stage[]
}

const STAGE_GAP = 14 // between nodes stacked in one stage
const ROW_GAP = 40

/** Two title columns share one arrow axis, measured in SVG user units. */
function ArrowColumn({ p }: { p: DiagramParams }) {
  const ref = useRef<SVGGElement>(null)
  const [axis, setAxis] = useState<{ x: number; centers: number[] }>()
  useLayoutEffect(() => {
    const svg = ref.current?.ownerSVGElement
    if (!svg) return
    const titles = Array.from(svg.querySelectorAll<SVGTextElement>(".d-node .d-title"), el => el.getBBox())
    const left = titles.filter((_, i) => i % 2 === 0)
    const right = titles.filter((_, i) => i % 2 === 1)
    const start = Math.max(...left.map(box => box.x + box.width))
    const end = Math.min(...right.map(box => box.x))
    const centers = left.map((a, i) => {
      const b = right[i]
      return (Math.min(a.y, b.y) + Math.max(a.y + a.height, b.y + b.height)) / 2
    })
    setAxis({ x: (start + end) / 2, centers })
  }, [p])

  return (
    <g ref={ref} className="d-arrow-column">
      {axis?.centers.map((y, i) => (
        <DArrow key={i} a={{ x: axis.x - p.arrowLength / 2, y }} b={{ x: axis.x + p.arrowLength / 2, y }} p={p} />
      ))}
    </g>
  )
}

/** Center the labeled connector between the rendered bounds of two text blocks. */
function CenteredLabeledLink({ left, right, label, length, p }: {
  left: NodeLayout
  right: NodeLayout
  label: string
  length: number
  p: DiagramParams
}) {
  const leftRef = useRef<SVGGElement>(null)
  const rightRef = useRef<SVGGElement>(null)
  const linkRef = useRef<SVGGElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useLayoutEffect(() => {
    const align = () => {
      if (!leftRef.current || !rightRef.current || !linkRef.current) return
      const a = leftRef.current.getBBox()
      const b = rightRef.current.getBBox()
      const link = linkRef.current.getBBox()
      setOffset({
        x: (a.x + a.width + b.x) / 2 - (link.x + link.width / 2),
        y: (Math.min(a.y, b.y) + Math.max(a.y + a.height, b.y + b.height)) / 2 - (link.y + link.height / 2),
      })
    }

    align()
    const frame = requestAnimationFrame(align)
    // SVG text can trigger a font download after the diagram first mounts.
    document.fonts.addEventListener("loadingdone", align)
    return () => {
      cancelAnimationFrame(frame)
      document.fonts.removeEventListener("loadingdone", align)
    }
  }, [left, right, label, length, p])

  return (
    <>
      <g ref={leftRef}><DNode n={left} p={p} /></g>
      <g ref={rightRef}><DNode n={right} p={p} /></g>
      <g transform={`translate(${offset.x} ${offset.y})`}>
        <g ref={linkRef}>
          <DArrow a={{ x: -length / 2, y: 0 }} b={{ x: length / 2, y: 0 }} p={p} label={label} dashed />
        </g>
      </g>
    </>
  )
}

export function FlowDiagram({
  rows,
  title,
  desc,
  exportName,
  maxNodeWidth = 340,
  centerArrowColumn = false,
  centerLabeledLink = false,
}: {
  rows: Row[]
  title: string
  desc: string
  exportName: string
  maxNodeWidth?: number
  centerArrowColumn?: boolean
  centerLabeledLink?: boolean
}) {
  const { diagram: dial } = useLayout()
  const t = useTokens()
  const [ref, containerWidth] = useContainerWidth<HTMLDivElement>()

  const hasLabels = rows.some((r) => r.label)
  const maxStages = Math.max(...rows.map((r) => r.stages.length))
  const available = Math.min(dial.diagramWidth, containerWidth || dial.diagramWidth)
  // Reserve the actual label widths before deciding whether the row fits.
  const labelWidth = (text = "") => t
    ? measure(text.toUpperCase(), `${dial.labelSize}px ${t.fontLabel}`, 0.06, dial.labelSize)
    : 0
  const gutter = hasLabels ? Math.max(...rows.map(row => labelWidth(row.label))) + 16 : 0
  const stages = rows.flatMap(row => row.stages)
  const spacing = Math.max(dial.nodeSpacing, ...stages.flatMap(stage =>
    [stage.label, stage.labelBack].map(label => label && t
      ? measure(label, `${dial.labelSize + 1}px ${t.fontBody}`) + 24
      : 0)))
  const unit = (available - gutter - (maxStages - 1) * spacing) / maxStages
  const minWidth = Math.max(150, ...stages.flatMap(stage => stage.nodes.map(n => labelWidth(n.eyebrow))))
  const stacked = containerWidth > 0 && unit < minWidth
  const p = { ...dial, nodeMinHeight: 0 }

  let body = null
  let width = available
  let height = 1

  if (t) {
    const els: ReactElement[] = []
    let y = 0
    if (stacked) {
      const w = Math.min(available, 420)
      const x0 = hasLabels ? 0 : 0
      width = w
      rows.forEach((row, ri) => {
        if (row.label) {
          els.push(
            <text key={`rl${ri}`} className="d-eyebrow" x={x0} y={y + p.labelSize} style={{ fontSize: p.labelSize }}>
              {row.label}
            </text>,
          )
          y += p.labelSize + 10
        }
        let prevBottom: number | null = null
        row.stages.forEach((stage, si) => {
          if (si > 0 && prevBottom !== null) {
            const len = p.arrowLength
            const ax = x0 + 6
            const a = { x: ax, y: prevBottom + 8 }
            const b = { x: ax, y: prevBottom + 8 + len }
            if (stage.link === "reciprocal") {
              els.push(<DArrow key={`s${ri}-${si}a`} a={{ x: ax - 4, y: a.y }} b={{ x: ax - 4, y: b.y }} p={p} label={stage.label} labelSide="right" />)
              els.push(<DArrow key={`s${ri}-${si}b`} a={{ x: ax + 4, y: b.y }} b={{ x: ax + 4, y: a.y }} p={p} />)
              if (stage.labelBack)
                els.push(
                  <text key={`s${ri}-${si}c`} className="d-arrow-label" x={ax + 16} y={a.y + len / 2 + p.labelSize * 1.8} style={{ fontSize: p.labelSize + 1 }}>
                    {stage.labelBack}
                  </text>,
                )
            } else {
              els.push(<DArrow key={`s${ri}-${si}`} a={a} b={b} p={p} label={stage.label} labelSide="right" dashed={stage.link === "dashed"} />)
            }
            y = b.y + 8
          }
          stage.nodes.forEach((spec, ni) => {
            const n = layoutNode(spec, x0, y, p, t, w)
            els.push(<DNode key={`n${ri}-${si}-${ni}`} n={n} p={p} />)
            y = n.y + n.height + (ni < stage.nodes.length - 1 ? STAGE_GAP : 0)
          })
          prevBottom = y
        })
        y += ROW_GAP
      })
      height = y - ROW_GAP
    } else {
      rows.forEach((row, ri) => {
        const grows = row.stages.map((s) => s.grow ?? 1)
        const totalGrow = grows.reduce((a, b) => a + b, 0)
        const inner = available - gutter - (row.stages.length - 1) * spacing
        const widths = grows.map((g) => Math.min((inner * g) / totalGrow, maxNodeWidth * g))
        // Lay out each stage's nodes at y = 0 to learn its height.
        let x = gutter
        const stages = row.stages.map((stage, si) => {
          const w = widths[si]
          let sy = 0
          const nodes: NodeLayout[] = stage.nodes.map((spec) => {
            const n = layoutNode(spec, x, sy, p, t, w)
            sy = n.y + n.height + STAGE_GAP
            return n
          })
          const h = sy - STAGE_GAP
          const out = { stage, nodes, x, w, h }
          x += w + spacing
          return out
        })
        const rowH = Math.max(...stages.map((s) => s.h))
        // Top-align stages; centre them only when the row fans in or out.
        const fans = row.stages.some((st) => st.nodes.length > 1)
        const placed = stages.map((s) => {
          const dy = y + (fans ? (rowH - s.h) / 2 : 0)
          return { ...s, nodes: s.nodes.map((n) => layoutNode(n.spec, n.x, n.y + dy, p, t, s.w)) }
        })
        if (row.label) {
          const first = placed[0].nodes[0]
          els.push(
            <text key={`rl${ri}`} className="d-eyebrow" x={0} y={first.anchorY + p.labelSize * 0.35} style={{ fontSize: p.labelSize }}>
              {row.label}
            </text>,
          )
        }
        const [left, right] = placed
        if (centerLabeledLink && placed.length === 2 && left.nodes.length === 1 &&
            right.nodes.length === 1 && right.stage.link === "dashed" && right.stage.label) {
          els.push(
            <CenteredLabeledLink
              key={`link${ri}`}
              left={left.nodes[0]}
              right={right.nodes[0]}
              label={right.stage.label}
              length={Math.min(p.arrowLength, spacing - 20)}
              p={p}
            />,
          )
          y += rowH + ROW_GAP
          return
        }
        placed.forEach((s, si) => {
          s.nodes.forEach((n, ni) => els.push(<DNode key={`n${ri}-${si}-${ni}`} n={n} p={p} />))
          if (si === 0 || centerArrowColumn) return
          const prev = placed[si - 1]
          const x1 = prev.x + prev.w + 10
          const x2 = s.x - 10
          const len = Math.min(p.arrowLength, x2 - x1)
          const link = s.stage.link ?? "arrow"
          const sources = prev.nodes.map((n) => n.anchorY)
          const targets = s.nodes.map((n) => n.anchorY)
          if (link === "reciprocal") {
            const yMid = (sources[0] + targets[0]) / 2
            const a = { x: x1 + 6, y: yMid - 4 }
            const b = { x: x2 - 6, y: yMid - 4 }
            els.push(<DArrow key={`a${ri}-${si}f`} a={a} b={b} p={p} label={s.stage.label} labelSide="above" />)
            els.push(<DArrow key={`a${ri}-${si}b`} a={{ x: x2 - 6, y: yMid + 4 }} b={{ x: x1 + 6, y: yMid + 4 }} p={p} label={s.stage.labelBack} labelSide="below" />)
            return
          }
          const dashed = link === "dashed"
          if (sources.length === 1 && targets.length === 1) {
            const xm = (x1 + x2) / 2
            const yy = targets[0]
            els.push(<DArrow key={`a${ri}-${si}`} a={{ x: xm - len / 2, y: yy }} b={{ x: xm + len / 2, y: yy }} p={p} label={s.stage.label} dashed={dashed} />)
          } else {
            // Fan-in / fan-out: a straight line from every source to every target.
            sources.forEach((sy, i) =>
              targets.forEach((ty, j) =>
                els.push(<DArrow key={`a${ri}-${si}-${i}-${j}`} a={{ x: x1, y: sy }} b={{ x: x2, y: ty }} p={p} dashed={dashed} />),
              ),
            )
          }
        })
        y += rowH + ROW_GAP
      })
      height = y - ROW_GAP
    }
    body = <>{els}{centerArrowColumn && !stacked && <ArrowColumn p={p} />}</>
  }

  return (
    <div ref={ref} className="d-host">
      <DiagramSvg width={width} height={Math.max(height, 1)} maxWidth={stacked ? 420 : dial.diagramWidth} title={title} desc={desc} exportName={exportName}>
        {body}
      </DiagramSvg>
    </div>
  )
}
