import { useLayoutEffect, useRef, useState } from "react"
import { DiagramSvg, useContainerWidth, useTokens, wrap } from "../components/diagram/Diagram"
import { useLayout } from "../design/DesignProvider"

const themes = [
  ["Intention", "What the moment needs"],
  ["Expression", "The subjective feeling"],
  ["Agency", "How to steer the experience"],
]

export function ThemeStructure() {
  const { diagram: d } = useLayout()
  const tokens = useTokens()
  const [host, width] = useContainerWidth<HTMLDivElement>()
  const group = useRef<SVGGElement>(null)
  const [offsets, setOffsets] = useState<number[]>([])
  const w = Math.min(d.diagramWidth, Math.max(1, width - 4))
  const labelSize = Math.min(12, Math.max(10, d.labelSize))

  // Measure each SVG block without its translation so wrapping and font
  // changes preserve exactly 32px of clear space between text bounds.
  useLayoutEffect(() => {
    if (!group.current || !tokens || !width) return
    let y = 0
    const starts = Array.from(group.current.children, child => {
      const box = (child as SVGGElement).getBBox()
      const start = y - box.y
      y += box.height + 32
      return start
    })
    setOffsets([...starts, y - 32])
  }, [tokens, width, w, d.titleSize, d.bodySize, labelSize])

  return (
    <div ref={host} className="d-host">
      <DiagramSvg width={w} height={offsets[themes.length] ?? 1} maxWidth={d.diagramWidth}
        exportName="06-theme-structure" title="Intention, Expression and Agency"
        desc="Three interconnected core themes: Intention, what the moment needs; Expression, the subjective feeling; Agency, how to steer the experience.">
        <g ref={group}>
          {tokens && width > 0 && themes.map(([name, description], i) => (
            <g key={name} transform={`translate(0 ${offsets[i] ?? 0})`}>
              <text className="d-title" style={{ fontSize: d.titleSize }}>
                {name}<tspan dx={12} style={{ fontFamily: tokens.fontLabel, fontSize: labelSize, fontWeight: 400, letterSpacing: 0, fill: "#777777" }}>
                  THEME 0{i + 1}
                </tspan>
              </text>
              <text className="d-body" style={{ fontSize: d.bodySize }}>
                {wrap(description, w, `400 ${d.bodySize}px ${tokens.fontBody}`).map((line, j) => (
                  <tspan key={j} x={0} y={d.bodySize * (1.7 + j * 1.45)}>{line}</tspan>
                ))}
              </text>
            </g>
          ))}
        </g>
      </DiagramSvg>
    </div>
  )
}
