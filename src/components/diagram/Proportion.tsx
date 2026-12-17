/**
 * Two special-purpose layouts in the same visual language as FlowDiagram:
 *   <ProportionBar>  parts of a whole on one axis (the interview guide)
 *   <NestedFields>   nested sets, drawn as concentric outlines
 */
import { useEffect, useLayoutEffect, useRef, useState, type ReactElement } from "react"
import { useLayout } from "../../design/DesignProvider"
import { DiagramSvg, MIN_CLEARANCE, TEXT_CLEARANCE, useContainerWidth, useTokens, measure, wrap } from "./Diagram"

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
type Rect = { x: number; y: number; width: number; height: number }
type Circle = { cx: number; cy: number; r: number }

/** Space a text box keeps inside a circle: radius minus the farthest corner. */
const insideClearance = (b: Rect, c: Circle) => {
  const dx = Math.max(Math.abs(b.x - c.cx), Math.abs(b.x + b.width - c.cx))
  const dy = Math.max(Math.abs(b.y - c.cy), Math.abs(b.y + b.height - c.cy))
  return c.r - Math.hypot(dx, dy)
}
/** Space a text box keeps outside a circle: nearest point minus the radius. */
const outsideClearance = (b: Rect, c: Circle) => {
  const dx = Math.max(b.x - c.cx, 0, c.cx - (b.x + b.width))
  const dy = Math.max(b.y - c.cy, 0, c.cy - (b.y + b.height))
  return Math.hypot(dx, dy) - c.r
}

/**
 * Nested sets drawn as bottom-tangent circles (Esther, 2026-12-17). Every label
 * is placed from its rendered bounds (getBBox, after fonts load and on every
 * resize or DialKit change), never from fixed offsets: each sits as high as it
 * can in its own field while keeping TEXT_CLEARANCE from every outline. The
 * innermost label is centred in its circle and wraps to two lines if needed.
 */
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
  const circles: Circle[] = radii.map((r) => ({ cx: R, cy: R + (R - r), r: r - 1 }))
  const gRef = useRef<SVGGElement>(null)

  /* Fallback ladder, tried in order until every label clears every outline:
     the band note wraps wider (fewer lines), then the clearance drops from
     TEXT_CLEARANCE to MIN_CLEARANCE, and on the narrowest screens the band note
     moves just below the circles. The innermost label wraps to as many lines
     as it needs. */
  const NOTE_STEPS = [0.6, 0.8, 1, 1.2]
  const LADDER = [
    ...NOTE_STEPS.map((w) => ({ noteW: w, clr: TEXT_CLEARANCE, below: false })),
    ...NOTE_STEPS.map((w) => ({ noteW: w, clr: MIN_CLEARANCE, below: false })),
    { noteW: 1.6, clr: TEXT_CLEARANCE, below: true },
    { noteW: 1.6, clr: MIN_CLEARANCE, below: true },
  ]
  const START = { outer: 0, middle: 0, inner: 0, innerW: 0, step: 0 }
  const [place, setPlace] = useState(START)
  const [, setFontTick] = useState(0)
  useEffect(() => {
    const bump = () => setFontTick((n) => n + 1)
    document.fonts?.addEventListener("loadingdone", bump)
    return () => document.fonts?.removeEventListener("loadingdone", bump)
  }, [])
  // Re-measure from scratch when geometry or type changes (resize, DialKit, fonts).
  const key = [W, p.titleSize, p.labelSize, p.bodySize, p.strokeWidth, t?.fontBody, t?.fontLabel].join("|")
  const [lastKey, setLastKey] = useState(key)
  if (key !== lastKey) {
    setLastKey(key)
    setPlace(START)
  }

  const mode = LADDER[place.step]
  const labelFont = t ? `${p.labelSize}px ${t.fontLabel}` : ""
  const noteLines = t ? wrap(bandNote, R * mode.noteW, `400 ${p.bodySize}px ${t.fontBody}`) : [bandNote]
  // Wrap on the displayed (uppercase) metrics, keep the source text's own case.
  const innerLines = (() => {
    if (!t || place.innerW <= 0) return [sets[2]]
    const words = sets[2].split(" ")
    let k = 0
    return wrap(sets[2].toUpperCase(), place.innerW, labelFont).map((l) => {
      const n = l.split(" ").length
      const out = words.slice(k, k + n).join(" ")
      k += n
      return out
    })
  })()
  const titleSize = p.titleSize * 0.85
  const noteGap = 24
  const noteH = noteLines.length * p.bodySize * 1.4
  const H = mode.below ? W + noteGap + noteH : W

  useLayoutEffect(() => {
    const g = gRef.current
    if (!g || !t) return
    const box = (k: string) => g.querySelector<SVGGraphicsElement>(`[data-fit="${k}"]`)?.getBBox()
    const o = box("outer"), m = box("middle"), i = box("inner")
    if (!o || !m || !i) return
    const [c0, c1, c2] = circles
    const C = mode.clr
    // Highest top where the box passes every check (1px steps).
    const first = (b: DOMRect, from: number, to: number, ok: (r: Rect) => boolean) => {
      for (let y = from; y <= to; y += 1) if (ok({ x: b.x, y, width: b.width, height: b.height })) return y - b.y
      return null
    }
    const dOuter = first(o, c0.cy - c0.r, c1.cy, (r) => insideClearance(r, c0) >= C && outsideClearance(r, c1) >= C)
    const dMiddle = first(m, c1.cy - c1.r, c2.cy, (r) => insideClearance(r, c1) >= C && outsideClearance(r, c2) >= C)
    // Innermost: centred; narrower wraps (more lines) until it clears the outline.
    const centred = { x: i.x, y: c2.cy - i.height / 2, width: i.width, height: i.height }
    const innerFits = insideClearance(centred, c2) >= C
    const single = measure(sets[2].toUpperCase(), labelFont, 0.06, p.labelSize)
    const nextInnerW = innerFits ? place.innerW : (place.innerW || single) - 12
    if ((dMiddle === null || dOuter === null || (!innerFits && nextInnerW < p.labelSize * 3)) && place.step < LADDER.length - 1)
      return setPlace({ ...START, step: place.step + 1 })
    const next = {
      ...place,
      outer: place.outer + (dOuter ?? 0),
      middle: place.middle + (dMiddle ?? 0),
      inner: place.inner + (c2.cy - (i.y + i.height / 2)),
      // Zero means unwrapped. Keep a positive floor once wrapping starts so
      // the final fallback cannot alternate between wrapped and unwrapped text.
      innerW: innerFits ? place.innerW : Math.max(nextInnerW, p.labelSize * 3),
    }
    const same = (a: number, b: number) => Math.abs(a - b) < 0.25
    if (!same(next.outer, place.outer) || !same(next.middle, place.middle) || !same(next.inner, place.inner) || next.innerW !== place.innerW) setPlace(next)
  })

  let els: ReactElement[] = []
  if (t) {
    radii.forEach((_, i) => {
      els.push(
        <circle
          key={`c${i}`}
          className={i === 1 ? "d-outline d-outline--emphasis" : "d-outline"}
          cx={circles[i].cx}
          cy={circles[i].cy}
          r={circles[i].r}
          style={{ strokeWidth: i === 1 ? p.strokeWidth * 1.5 : p.strokeWidth }}
        />,
      )
    })
    const note = (top: number) => (
      <text className="d-body" style={{ fontSize: p.bodySize }}>
        {noteLines.map((l, i) => (
          <tspan key={i} x={R} y={top + p.bodySize + i * p.bodySize * 1.4} textAnchor="middle">
            {l}
          </tspan>
        ))}
      </text>
    )
    els.push(
      <g key="labels" ref={gRef}>
        <text data-fit="outer" className="d-eyebrow" x={R} y={place.outer + p.labelSize} textAnchor="middle" style={{ fontSize: p.labelSize }}>
          {sets[0]}
        </text>
        <g data-fit="middle">
          <text className="d-title" x={R} y={place.middle + titleSize} textAnchor="middle" style={{ fontSize: titleSize }}>
            {sets[1]}
          </text>
          {!mode.below && note(place.middle + titleSize + p.bodySize * 1.2)}
        </g>
        {mode.below && note(W + noteGap - p.bodySize * 0.25)}
        <text data-fit="inner" className="d-eyebrow" style={{ fontSize: p.labelSize }}>
          {innerLines.map((l, i) => (
            <tspan key={i} x={R} y={place.inner + p.labelSize + i * p.labelSize * 1.5} textAnchor="middle">
              {l}
            </tspan>
          ))}
        </text>
      </g>,
    )
  }
  return (
    <div ref={ref} className="d-host">
      <DiagramSvg width={W} height={H} maxWidth={560} title={title} desc={desc} exportName={exportName}>
        {els}
      </DiagramSvg>
    </div>
  )
}
