/**
 * Diagram system · native, editable SVG for the reconstructed research diagrams.
 *
 * Building blocks, each its own SVG element so they stay separate when the
 * file is opened in Figma:
 *   <DiagramSvg>   the responsive <svg>, title/desc for screen readers, export
 *   <DNode>        a node: hairline rule, eyebrow label, title, wrapped body text
 *   <DArrow>       a directional relationship: straight line + open arrowhead
 *   <DReciprocal>  a reciprocal relationship: two parallel lines, opposite directions
 *
 * Geometry comes from the "Diagrams" DialKit panel; type and colour come from
 * the site's tokens (CSS variables), so diagrams follow the typography system.
 * Text is wrapped with real font metrics, because SVG text does not wrap.
 */
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { useLayout } from "../../design/DesignProvider"

export type DiagramParams = ReturnType<typeof useLayout>["diagram"]

/* ── Tokens and text measurement ───────────────────────────────── */

export interface Tokens {
  fontBody: string
  fontHeading: string
  fontLabel: string
}

function readTokens(): Tokens {
  const cs = getComputedStyle(document.documentElement)
  const v = (n: string, fallback: string) => cs.getPropertyValue(n).trim() || fallback
  return {
    fontBody: v("--font-body", "Helvetica, Arial, sans-serif"),
    fontHeading: v("--font-heading", "Helvetica, Arial, sans-serif"),
    fontLabel: v("--font-label", "ui-monospace, monospace"),
  }
}

let canvas: HTMLCanvasElement | null = null
export function measure(text: string, font: string, tracking = 0, size = 14) {
  canvas ??= document.createElement("canvas")
  const ctx = canvas.getContext("2d")!
  ctx.font = font
  return ctx.measureText(text).width + tracking * size * text.length
}

/** Greedy word wrap with real metrics. */
export function wrap(text: string, maxWidth: number, font: string) {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ""
  for (const w of words) {
    const next = line ? `${line} ${w}` : w
    if (line && measure(next, font) > maxWidth) {
      lines.push(line)
      line = w
    } else line = next
  }
  if (line) lines.push(line)
  return lines
}

/** Tokens re-read when fonts load or DialKit changes them. */
export function useTokens() {
  const [tokens, setTokens] = useState<Tokens | null>(null)
  useLayoutEffect(() => {
    const update = () => setTokens(readTokens())
    update()
    document.fonts?.ready.then(update)
    const mo = new MutationObserver(update)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] })
    return () => mo.disconnect()
  }, [])
  return tokens
}

/** Width of the diagram's container, for switching to a stacked layout. */
export function useContainerWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/* ── Node ──────────────────────────────────────────────────────── */

export interface NodeSpec {
  /** Small mono label above the title. Optional. */
  eyebrow?: string
  title: string
  /** Wrapped secondary text. Optional. */
  body?: string
  /** Short list lines under the title (e.g. categories), one per line. */
  items?: string[]
  /** Emphasised node: ink rule instead of a grey one. */
  emphasis?: boolean
}

export interface NodeLayout {
  spec: NodeSpec
  x: number
  y: number
  width: number
  height: number
  /** Vertical centre of the title line, where arrows attach. */
  anchorY: number
  titleLines: string[]
  bodyLines: string[]
  lineYs: { eyebrow: number; title: number[]; body: number[] }
}

/** Lays out one node. `width` defaults to the DialKit node width. */
export function layoutNode(spec: NodeSpec, x: number, y: number, p: DiagramParams, t: Tokens, width = p.nodeWidth): NodeLayout {
  const top = y + p.internalPadding
  const eyebrow = spec.eyebrow ? top + p.labelSize : top
  const titleLines = wrap(spec.title, width, `500 ${p.titleSize}px ${t.fontHeading}`)
  const tlh = p.titleSize * 1.22
  const firstTitle = spec.eyebrow ? eyebrow + p.titleSize * 1.55 : top + p.titleSize * 0.95
  const title = titleLines.map((_, i) => firstTitle + i * tlh)
  const lastTitle = title.at(-1)!
  const lh = p.bodySize * 1.45
  const font = `400 ${p.bodySize}px ${t.fontBody}`
  const bodyLines = [
    ...(spec.body ? wrap(spec.body, width, font) : []),
    ...(spec.items ?? []).flatMap((it) => wrap(it, width, font)),
  ]
  const gapAfterTitle = spec.body || spec.items ? p.bodySize * 1.7 : 0
  const body = bodyLines.map((_, i) => lastTitle + gapAfterTitle + i * lh)
  const contentBottom = (body.at(-1) ?? lastTitle) + p.bodySize * 0.4 + p.internalPadding
  return {
    spec,
    x,
    y,
    width,
    height: Math.max(p.nodeMinHeight, contentBottom - y),
    anchorY: firstTitle - p.titleSize * 0.34,
    titleLines,
    bodyLines,
    lineYs: { eyebrow, title, body },
  }
}

export function DNode({ n, p }: { n: NodeLayout; p: DiagramParams }) {
  const { spec, x, y, width } = n
  return (
    <g className="d-node">
      <line
        className={`d-rule${spec.emphasis ? " d-rule--emphasis" : ""}`}
        x1={x}
        x2={x + width}
        y1={y}
        y2={y}
        style={{ strokeWidth: spec.emphasis ? p.strokeWidth * 1.5 : p.strokeWidth }}
      />
      {spec.eyebrow && (
        <text className="d-eyebrow" x={x} y={n.lineYs.eyebrow} style={{ fontSize: p.labelSize }}>
          {spec.eyebrow}
        </text>
      )}
      <text className="d-title" style={{ fontSize: p.titleSize }}>
        {n.titleLines.map((l, i) => (
          <tspan key={i} x={x} y={n.lineYs.title[i]}>
            {l}
          </tspan>
        ))}
      </text>
      {n.bodyLines.length > 0 && (
        <text className="d-body" style={{ fontSize: p.bodySize }}>
          {n.bodyLines.map((l, i) => (
            <tspan key={i} x={x} y={n.lineYs.body[i]}>
              {l}
            </tspan>
          ))}
        </text>
      )}
    </g>
  )
}

/* ── Arrows ────────────────────────────────────────────────────── */

type Pt = { x: number; y: number }

/** Open chevron at `tip`, pointing along the direction from `from`. */
function head(tip: Pt, from: Pt, size: number) {
  const a = Math.atan2(tip.y - from.y, tip.x - from.x)
  const spread = 0.5
  const p1 = { x: tip.x - size * Math.cos(a - spread), y: tip.y - size * Math.sin(a - spread) }
  const p2 = { x: tip.x - size * Math.cos(a + spread), y: tip.y - size * Math.sin(a + spread) }
  return `M${p1.x.toFixed(2)} ${p1.y.toFixed(2)} L${tip.x.toFixed(2)} ${tip.y.toFixed(2)} L${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
}

/**
 * A directional relationship from `a` to `b`: a straight line with an open
 * arrowhead (Esther, 2026-12-17: straight lines only, no arcs).
 * `labelSide` puts an optional label above or below the line's midpoint.
 */
export function DArrow({
  a,
  b,
  p,
  label,
  labelSide = "above",
  dashed = false,
}: {
  a: Pt
  b: Pt
  p: DiagramParams
  label?: string
  labelSide?: "above" | "below" | "right"
  dashed?: boolean
}) {
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
  return (
    <g className="d-arrow">
      <path
        className="d-path"
        d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
        style={{ strokeWidth: p.strokeWidth, strokeDasharray: dashed ? "3 4" : undefined }}
      />
      <path className="d-head" d={head(b, a, p.arrowheadSize)} style={{ strokeWidth: p.strokeWidth }} />
      {label && labelSide === "right" && (
        <text className="d-arrow-label" x={mid.x + 12} y={mid.y + p.labelSize * 0.4} style={{ fontSize: p.labelSize + 1 }}>
          {label}
        </text>
      )}
      {label && labelSide !== "right" && (
        <text
          className="d-arrow-label"
          x={mid.x}
          y={labelSide === "above" ? mid.y - p.labelSize * 0.75 : mid.y + p.labelSize * 1.65}
          textAnchor="middle"
          style={{ fontSize: p.labelSize + 1 }}
        >
          {label}
        </text>
      )}
    </g>
  )
}

/**
 * A reciprocal relationship between two labelled ends: two parallel straight
 * lines, one in each direction, so neither reads as primary.
 */
export function DReciprocal({
  left,
  right,
  y,
  x1,
  x2,
  forward,
  back,
  p,
  t,
}: {
  left: string
  right: string
  y: number
  x1: number
  x2: number
  forward: string
  back: string
  p: DiagramParams
  t: Tokens
}) {
  const end = p.labelSize + 4
  const gap = 10
  const font = `500 ${end}px ${t.fontBody}`
  const a = { x: x1 + measure(left, font) + gap, y }
  const b = { x: x2 - measure(right, font) - gap, y }
  return (
    <g className="d-reciprocal">
      <text className="d-end" x={x1} y={y + end * 0.32} style={{ fontSize: end }}>
        {left}
      </text>
      <text className="d-end" x={x2} y={y + end * 0.32} textAnchor="end" style={{ fontSize: end }}>
        {right}
      </text>
      <DArrow a={{ x: a.x, y: a.y - 4 }} b={{ x: b.x, y: b.y - 4 }} p={p} label={forward} labelSide="above" />
      <DArrow a={{ x: b.x, y: b.y + 4 }} b={{ x: a.x, y: a.y + 4 }} p={p} label={back} labelSide="below" />
    </g>
  )
}

/* ── SVG wrapper and export ────────────────────────────────────── */

const INLINE_PROPS = ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "font-family", "font-size", "font-weight", "letter-spacing", "opacity", "text-transform"]

/** Standalone SVG with computed styles inlined, for editing in Figma. */
/** Mounted diagrams by export name; the dev-only "Diagram Export" DialKit panel reads it. */
export const diagramRegistry = new Map<string, SVGSVGElement>()

/** Export every mounted diagram, or the one nearest the middle of the viewport. */
export function exportDiagrams(which: "all" | "visible") {
  const entries = [...diagramRegistry.entries()]
  if (which === "all") {
    entries.forEach(([name, svg], i) => setTimeout(() => exportSvg(svg, `${name}.svg`), i * 250))
    return
  }
  const mid = window.innerHeight / 2
  const best = entries
    .map(([name, svg]) => {
      const r = svg.getBoundingClientRect()
      return { name, svg, d: Math.abs((r.top + r.bottom) / 2 - mid) }
    })
    .sort((a, b) => a.d - b.d)[0]
  if (best) exportSvg(best.svg, `${best.name}.svg`)
}

export function exportSvg(svg: SVGSVGElement, filename: string) {
  const clone = svg.cloneNode(true) as SVGSVGElement
  const src = svg.querySelectorAll<SVGElement>("*")
  clone.querySelectorAll<SVGElement>("*").forEach((el, i) => {
    const cs = getComputedStyle(src[i])
    el.removeAttribute("class")
    const style = INLINE_PROPS.map((k) => {
      let v = cs.getPropertyValue(k)
      if (k === "text-transform" && v === "uppercase" && el.tagName === "text") {
        el.textContent = (el.textContent ?? "").toUpperCase()
        return ""
      }
      return v && v !== "none" && v !== "normal" ? `${k}:${v}` : k === "fill" && v === "none" ? "fill:none" : ""
    })
      .filter(Boolean)
      .join(";")
    el.setAttribute("style", style)
  })
  clone.removeAttribute("class")
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg")
  const { width, height } = svg.viewBox.baseVal
  clone.setAttribute("width", String(width))
  clone.setAttribute("height", String(height))
  const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${clone.outerHTML}`], { type: "image/svg+xml" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export function DiagramSvg({
  width,
  height,
  title,
  desc,
  maxWidth,
  exportName,
  children,
}: {
  width: number
  height: number
  title: string
  desc: string
  maxWidth: number
  exportName: string
  children: ReactNode
}) {
  const ref = useRef<SVGSVGElement>(null)
  // Register for the dev-only export panel; nothing is drawn in the reading flow.
  useEffect(() => {
    if (!import.meta.env.DEV || !ref.current) return
    diagramRegistry.set(exportName, ref.current)
    return () => {
      diagramRegistry.delete(exportName)
    }
  }, [exportName])
  const pad = 2 // keeps hairlines and arrowheads inside the viewBox
  return (
    <div className="d-wrap" style={{ maxWidth: Math.min(maxWidth, width + 4) }}>
      <svg
        ref={ref}
        className="d-svg"
        viewBox={`${-pad} ${-pad} ${width + pad * 2} ${height + pad * 2}`}
        role="img"
        aria-labelledby={`${exportName}-title ${exportName}-desc`}
      >
        <title id={`${exportName}-title`}>{title}</title>
        <desc id={`${exportName}-desc`}>{desc}</desc>
        {children}
      </svg>
    </div>
  )
}
