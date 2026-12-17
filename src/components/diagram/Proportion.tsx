/**
 * Two special-purpose layouts in the same visual language as FlowDiagram:
 *   <ProportionBar>  parts of a whole on one axis (the interview guide)
 *   <NestedFields>   nested sets, drawn as concentric outlines
 */
import type { ReactElement } from "react"
import { useLayout } from "../../design/DesignProvider"
import { DiagramSvg, useContainerWidth, useTokens, measure, wrap } from "./Diagram"

export function ProportionBar({
  parts,
  unit,
  title,
  desc,
  exportName,
}: {
  parts: { label: string; value: number }[]
  unit: string
  title: string
  desc: string
  exportName: string
}) {
  const { diagram: p } = useLayout()
  const t = useTokens()
  const [ref, cw] = useContainerWidth<HTMLDivElement>()
  const W = Math.min(p.diagramWidth, cw || p.diagramWidth)
  const total = parts.reduce((a, b) => a + b.value, 0)
  const stacked = cw > 0 && (W < 640 || (t && parts.some(({ value, label }) => {
    const tag = measure(`01 · ${value} ${unit.toUpperCase()}`, `${p.labelSize}px ${t.fontLabel}`, 0.06, p.labelSize)
    const longest = Math.max(...label.split(" ").map(word => measure(word, `${p.bodySize}px ${t.fontBody}`)))
    return W * value / total < Math.max(tag, longest) + 4
  })))
  let els: ReactElement[] = []
  let H = 1
  if (t) {
    const font = `400 ${p.bodySize}px ${t.fontBody}`
    if (!stacked) {
      let x = 0
      const barY = 0
      const textTop = barY + 22
      let maxLines = 1
      parts.forEach((part, i) => {
        const w = (part.value / total) * W
        const lines = wrap(part.label, Math.max(w - 12, 40), font)
        maxLines = Math.max(maxLines, lines.length)
        els.push(
          <g key={i}>
            <line className={i === 0 ? "d-rule d-rule--emphasis" : "d-rule d-rule--emphasis"} x1={x + (i ? 2 : 0)} x2={x + w - 2} y1={barY} y2={barY} style={{ strokeWidth: 3 }} />
            <text className="d-eyebrow" x={x} y={textTop + p.labelSize} style={{ fontSize: p.labelSize }}>
              {String(i + 1).padStart(2, "0")} · {part.value} {unit}
            </text>
            <text className="d-body d-body--ink" style={{ fontSize: p.bodySize }}>
              {lines.map((l, j) => (
                <tspan key={j} x={x} y={textTop + p.labelSize + 10 + p.bodySize * (1.1 + j * 1.4)}>
                  {l}
                </tspan>
              ))}
            </text>
          </g>,
        )
        x += w
      })
      H = textTop + p.labelSize + 10 + p.bodySize * (1.1 + (maxLines - 1) * 1.4) + 6
    } else {
      let y = 0
      const labelW = 0
      parts.forEach((part, i) => {
        const w = (part.value / total) * W
        els.push(
          <g key={i}>
            <text className="d-eyebrow" x={labelW} y={y + p.labelSize} style={{ fontSize: p.labelSize }}>
              {String(i + 1).padStart(2, "0")} · {part.value} {unit}
            </text>
            <text className="d-body d-body--ink" x={labelW} y={y + p.labelSize + p.bodySize * 1.5} style={{ fontSize: p.bodySize }}>
              {part.label}
            </text>
            <line className="d-rule d-rule--emphasis" x1={0} x2={Math.max(w * 2.2, 8)} y1={y + p.labelSize + p.bodySize * 2.3} y2={y + p.labelSize + p.bodySize * 2.3} style={{ strokeWidth: 3 }} />
          </g>,
        )
        y += p.labelSize + p.bodySize * 2.3 + 22
      })
      H = y - 18
    }
  }
  return (
    <div ref={ref} className="d-host">
      <DiagramSvg width={W} height={H} maxWidth={p.diagramWidth} title={title} desc={desc} exportName={exportName}>
        {els}
      </DiagramSvg>
    </div>
  )
}

/** Outer → inner sets, with a note placed in the band between two of them. */
export function NestedFields({
  sets,
  bandNote,
  title,
  desc,
  exportName,
}: {
  sets: string[]
  /** Text placed in the band between sets[1] and sets[2]. */
  bandNote: string
  title: string
  desc: string
  exportName: string
}) {
  const { diagram: p } = useLayout()
  const t = useTokens()
  const [ref, cw] = useContainerWidth<HTMLDivElement>()
  const W = Math.min(560, cw || 560)
  const R = W / 2
  const radii = [R, R * 0.68, R * 0.34]
  const cx = R
  const cy = R
  let els: ReactElement[] = []
  if (t) {
    radii.forEach((r, i) => {
      els.push(
        <circle
          key={`c${i}`}
          className={i === 1 ? "d-outline d-outline--emphasis" : "d-outline"}
          cx={cx}
          cy={cy + (R - r)}
          r={r - 1}
          style={{ strokeWidth: i === 1 ? p.strokeWidth * 1.5 : p.strokeWidth }}
        />,
      )
      els.push(
        <text key={`t${i}`} className={i === 1 ? "d-title" : "d-eyebrow"} x={cx} y={cy + (R - r) - r + (i === 1 ? p.titleSize * 1.6 : p.labelSize * 2.6)} textAnchor="middle" style={{ fontSize: i === 1 ? p.titleSize * 0.85 : p.labelSize }}>
          {sets[i]}
        </text>,
      )
    })
    const lines = wrap(bandNote, R * 0.6, `400 ${p.bodySize}px ${t.fontBody}`)
    const bandY = cy + (R - radii[1]) - radii[1] + p.titleSize * 1.6 + p.bodySize * 2.2
    els.push(
      <text key="band" className="d-body" style={{ fontSize: p.bodySize }}>
        {lines.map((l, i) => (
          <tspan key={i} x={cx} y={bandY + i * p.bodySize * 1.4} textAnchor="middle">
            {l}
          </tspan>
        ))}
      </text>,
    )
  }
  return (
    <div ref={ref} className="d-host">
      <DiagramSvg width={W} height={W} maxWidth={560} title={title} desc={desc} exportName={exportName}>
        {els}
      </DiagramSvg>
    </div>
  )
}
