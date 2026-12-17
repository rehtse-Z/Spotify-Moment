/**
 * Diagram system · native, editable SVG for the reconstructed research diagrams.
 *
 * Building blocks, each its own SVG element so they stay separate when the
 * file is opened in Figma:
 *   <DiagramSvg>   the responsive <svg>, title/desc for screen readers, export
 *   <DNode>        a node: eyebrow label, title, wrapped body text
 *   <DiagramConnector> / <ConnectorLayer>  every arrow, centred in the
 *                  whitespace between the two blocks it joins (see Connectors)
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
  /** A source credit above the title, optionally using the personal attribution color. */
  contributor?: { name: string; personal?: boolean }
  title: string
  /** Wrapped secondary text. Optional. */
  body?: string
  /** Short list lines under the title (e.g. categories), one per line. */
  items?: string[]
  /** Emphasised node: ink rule instead of a grey one. */
  emphasis?: boolean
  /** In a branching stage: reached by a dashed branch (an optional, independent choice). */
  branch?: "dashed"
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
  const top = y
  const eyebrow = spec.contributor ? top + p.labelSize + 2 : spec.eyebrow ? top + p.labelSize : top
  const titleLines = wrap(spec.title, width, `500 ${p.titleSize}px ${t.fontHeading}`)
  const tlh = p.titleSize * 1.22
  const firstTitle = spec.eyebrow || spec.contributor ? eyebrow + p.titleSize * 1.55 : top + p.titleSize * 0.95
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

/** A node; `id` names it as a block for <ConnectorLayer>. */
export function DNode({ n, p, id }: { n: NodeLayout; p: DiagramParams; id?: string }) {
  const { spec, x } = n
  return (
    <g className="d-node" data-block={id}>
      {spec.contributor && (
        <g className="d-contributor">
          {spec.contributor.personal && (
            <rect
              className="d-contributor__personal"
              x={x}
              y={n.y}
              width={measure(spec.contributor.name, `400 ${p.labelSize}px "Roboto Mono"`) + 14}
              height={p.labelSize + 8}
            />
          )}
          <text
            className="d-contributor__name"
            x={x + (spec.contributor.personal ? 7 : 0)}
            y={n.lineYs.eyebrow}
            style={{ fontSize: p.labelSize }}
          >
            {spec.contributor.name}
          </text>
        </g>
      )}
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

/* ── Connectors ────────────────────────────────────────────────── */
/*
 * The universal rule (DESIGN.md, "Diagram connectors"): every arrow sits at
 * the centre of the whitespace between the two text blocks it joins,
 *   centre = (sourceBlockEdge + targetBlockEdge) / 2,
 * with its two ends symmetric around that centre. Block edges are measured
 * from the rendered SVG text (getBBox), so the rule holds when text wraps,
 * fonts or sizes change, columns resize or DialKit values move. No connector
 * is placed by a fixed offset, a percentage of the SVG, or the target alone.
 *
 *   <DArrow>            low level: a straight line and open arrowhead between two points
 *   <DiagramConnector>  one relationship, centred in a given gap
 *   <ConnectorLayer>    measures the blocks named by `data-block` and draws every connector
 */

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
 * A straight line from `a` to `b` with an open arrowhead at `b`
 * (Esther, 2026-12-17: straight lines only, no arcs). Placement is the
 * caller's; diagrams use <DiagramConnector>, which centres it.
 */
export function DArrow({ a, b, p, dashed = false }: { a: Pt; b: Pt; p: DiagramParams; dashed?: boolean }) {
  return (
    <g className="d-arrow">
      <path
        className="d-path"
        d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
        style={{ strokeWidth: p.strokeWidth, strokeDasharray: dashed ? "3 4" : undefined }}
      />
      <path className="d-head" d={head(b, a, p.arrowheadSize)} style={{ strokeWidth: p.strokeWidth }} />
    </g>
  )
}

export type ConnectorOrientation = "horizontal" | "vertical"

export interface ConnectorStyle {
  orientation?: ConnectorOrientation
  variant?: "solid" | "dashed"
  /** Reciprocal: two parallel lines in opposite directions, neither primary. */
  bidirectional?: boolean
  /** Relationship label, above the line (right of a vertical one). */
  label?: string
  /** Label of the returning line of a bidirectional connector. */
  labelBack?: string
  /** Main-axis length. Default: the DialKit arrow length. "fill": the whole gap less the gutters. */
  length?: number | "fill"
}

/**
 * One relationship, centred in the whitespace `gap` = [source edge, target
 * edge] along its main axis. `at` is its cross-axis position: one number, or
 * [start, end] for a fan line. With `centerGroup`, label and line(s) are
 * centred as one group on `at`.
 */
export function DiagramConnector({
  gap,
  at,
  p,
  orientation = "horizontal",
  variant = "solid",
  bidirectional = false,
  label,
  labelBack,
  length,
  centerGroup = false,
}: ConnectorStyle & { gap: [number, number]; at: number | [number, number]; p: DiagramParams; centerGroup?: boolean }) {
  const dir = gap[1] >= gap[0] ? 1 : -1
  const span = Math.abs(gap[1] - gap[0])
  const center = (gap[0] + gap[1]) / 2
  const room = span - 2 * p.nodeGutter
  const want = length === "fill" ? room : Math.min(length ?? p.arrowLength, room)
  const len = Math.max(want, Math.min(12, span))
  const m0 = center - (dir * len) / 2
  const m1 = center + (dir * len) / 2
  const [c0, c1] = typeof at === "number" ? [at, at] : at
  const fs = p.labelSize + 1
  const off = bidirectional ? Math.max(3, p.arrowheadSize * 0.7) : 0
  const vertical = orientation === "vertical"
  // Labels clear the whole line envelope, arrowheads included (text never touches a path).
  const env = off + p.arrowheadSize * 0.6 + p.strokeWidth

  // Cross-axis extent of the group, for centring label + line together.
  let shift = 0
  if (centerGroup && !vertical) {
    const top = label ? -env - p.labelSpacing - fs : -off - p.arrowheadSize * 0.5
    const bottom = labelBack ? env + p.labelSpacing + fs : off + p.arrowheadSize * 0.5
    shift = -(top + bottom) / 2
  }
  const pt = (m: number, c: number): Pt => (vertical ? { x: c, y: m } : { x: m, y: c })
  const lines = bidirectional
    ? [
        { a: pt(m0, c0 - off + shift), b: pt(m1, c1 - off + shift) },
        { a: pt(m1, c1 + off + shift), b: pt(m0, c0 + off + shift) },
      ]
    : [{ a: pt(m0, c0 + shift), b: pt(m1, c1 + shift) }]
  const mid = (c0 + c1) / 2 + shift

  return (
    <g className="d-connector" data-orientation={orientation}>
      {lines.map((l, i) => (
        <DArrow key={i} a={l.a} b={l.b} p={p} dashed={variant === "dashed"} />
      ))}
      {vertical ? (
        <>
          {label && (
            <text className="d-arrow-label" x={mid + off + p.arrowheadSize + p.labelSpacing} y={center + fs * (labelBack ? -0.35 : 0.35)} style={{ fontSize: fs }}>
              {label}
            </text>
          )}
          {labelBack && (
            <text className="d-arrow-label" x={mid + off + p.arrowheadSize + p.labelSpacing} y={center + fs * 1.05} style={{ fontSize: fs }}>
              {labelBack}
            </text>
          )}
        </>
      ) : (
        <>
          {label && (
            <text className="d-arrow-label" x={center} y={mid - env - p.labelSpacing - fs * 0.22} textAnchor="middle" style={{ fontSize: fs }}>
              {label}
            </text>
          )}
          {labelBack && (
            <text className="d-arrow-label" x={center} y={mid + env + p.labelSpacing + fs * 0.78} textAnchor="middle" style={{ fontSize: fs }}>
              {labelBack}
            </text>
          )}
        </>
      )}
    </g>
  )
}

/**
 * Text-to-path collision rule (Esther, 2026-12-17; DESIGN.md "Text never touches a
 * path"): in every reconstructed diagram, text bounds keep at least this much space
 * from any outline they sit inside or beside. Connectors keep `nodeGutter` from text.
 */
export const TEXT_CLEARANCE = 20
/** Floor when a narrow viewport leaves no room at TEXT_CLEARANCE. */
export const MIN_CLEARANCE = 16

export interface LinkSpec extends ConnectorStyle {
  /** `data-block` ids of the source block(s) and target block(s). */
  from: string | string[]
  to: string | string[]
  /** Links with the same axis share one centre line: a parallel mapping's
      columns, measured from the widest source and the nearest target. */
  axis?: string
  /** The dedicated connector column, when a mapping reserves its bounds. */
  columnGap?: [number, number]
  /** Cross-axis position: level with the headings (first title line), or the
      middle of both blocks with label and line centred as one group. */
  cross?: "heading" | "middle"
  /** Several sources or targets: drawn as one orthogonal branch (fan-in / fan-out). */
  fan?: boolean
  /** Per target of a fan: solid or dashed branch. */
  variants?: ("solid" | "dashed")[]
}

/**
 * A branching relationship, routed orthogonally (horizontal and vertical
 * segments only, no diagonals, no curves). One vertical trunk sits at the
 * centre of the whitespace between the sources' right edge and the targets'
 * left edge. Fan-in: an unheaded stub from each source to the trunk, then one
 * arrow to the target. Fan-out: one unheaded line from the source to the trunk,
 * then an arrow to each target. Every end keeps the node gutter from its text.
 */
export function DiagramBranch({
  sources,
  targets,
  p,
  variants = [],
}: {
  /** Right edge and heading y of each source block. */
  sources: { x: number; y: number }[]
  /** Left edge and heading y of each target block. */
  targets: { x: number; y: number }[]
  p: DiagramParams
  variants?: ("solid" | "dashed")[]
}) {
  const L = Math.max(...sources.map((s) => s.x))
  const R = Math.min(...targets.map((t) => t.x))
  const trunk = (L + R) / 2
  const fanIn = sources.length > 1
  const line = { strokeWidth: p.strokeWidth }
  const seg = (x1: number, y1: number, x2: number, y2: number, dashed = false, key?: string | number) => (
    <path key={key} className="d-path" d={`M${x1} ${y1} L${x2} ${y2}`} style={{ ...line, strokeDasharray: dashed ? "3 4" : undefined }} />
  )
  // Solid trunk spans every solid end; a dashed branch adds its own dashed run.
  const solidYs = [
    ...sources.map((s) => s.y),
    ...targets.filter((_, j) => variants[j] !== "dashed").map((t) => t.y),
  ]
  return (
    <g className="d-connector d-branch" data-orientation="horizontal">
      {Math.max(...solidYs) > Math.min(...solidYs) && seg(trunk, Math.min(...solidYs), trunk, Math.max(...solidYs))}
      {targets.map((t, j) => {
        if (variants[j] !== "dashed") return null
        const near = solidYs.reduce((a, b) => (Math.abs(b - t.y) < Math.abs(a - t.y) ? b : a))
        return near !== t.y ? seg(trunk, near, trunk, t.y, true, `dt${j}`) : null
      })}
      {fanIn
        ? sources.map((s, i) => seg(s.x + p.nodeGutter, s.y, trunk, s.y, false, `s${i}`))
        : seg(L + p.nodeGutter, sources[0].y, trunk, sources[0].y)}
      {fanIn ? (
        <DArrow a={{ x: trunk, y: targets[0].y }} b={{ x: R - p.nodeGutter, y: targets[0].y }} p={p} />
      ) : (
        targets.map((t, j) => <DArrow key={`t${j}`} a={{ x: trunk, y: t.y }} b={{ x: t.x - p.nodeGutter, y: t.y }} p={p} dashed={variants[j] === "dashed"} />)
      )}
    </g>
  )
}

type Box = { x: number; y: number; width: number; height: number }
type Measured = { gap: [number, number]; at: number | [number, number]; branch?: { sources: { x: number; y: number }[]; targets: { x: number; y: number }[] } }[]

/**
 * Measures the rendered blocks and draws every connector. Must be a sibling
 * of the blocks inside the same <svg>, in the same coordinate space. It
 * re-measures after every render and when web fonts finish loading.
 */
export function ConnectorLayer({ links, p }: { links: LinkSpec[]; p: DiagramParams }) {
  const ref = useRef<SVGGElement>(null)
  const [geo, setGeo] = useState<Measured[]>([])
  const [, setFontTick] = useState(0)

  useEffect(() => {
    const bump = () => setFontTick((t) => t + 1)
    document.fonts?.addEventListener("loadingdone", bump)
    return () => document.fonts?.removeEventListener("loadingdone", bump)
  }, [])

  useLayoutEffect(() => {
    const svg = ref.current?.ownerSVGElement
    if (!svg) return
    const el = (id: string) => svg.querySelector<SVGGraphicsElement>(`[data-block="${CSS.escape(id)}"]`)
    const box = (id: string): Box | null => el(id)?.getBBox() ?? null
    // Centre of the heading's first line (a wrapped title keeps its arrow on line one).
    const headingY = (id: string) => {
      const e = el(id)
      const title = e?.querySelector<SVGTextElement>(".d-title")
      if (title && title.getNumberOfChars() > 0) {
        const c = title.getExtentOfChar(0)
        return c.y + c.height / 2
      }
      const b = e?.getBBox()
      return b ? b.y + b.height / 2 : 0
    }
    const ids = (v: string | string[]) => (Array.isArray(v) ? v : [v])

    const raw = links.map((l) => {
      const F = ids(l.from).map(box).filter(Boolean) as Box[]
      const T = ids(l.to).map(box).filter(Boolean) as Box[]
      if (!F.length || !T.length) return null
      const vertical = l.orientation === "vertical"
      const g0 = vertical ? Math.max(...F.map((b) => b.y + b.height)) : Math.max(...F.map((b) => b.x + b.width))
      const g1 = vertical ? Math.min(...T.map((b) => b.y)) : Math.min(...T.map((b) => b.x))
      return { l, F, T, g0, g1 }
    })
    // Parallel mappings: one shared axis between the column boundaries.
    const axes = new Map<string, [number, number]>()
    raw.forEach((r) => {
      if (!r?.l.axis) return
      const [a, b] = axes.get(r.l.axis) ?? [-Infinity, Infinity]
      axes.set(r.l.axis, [Math.max(a, r.g0), Math.min(b, r.g1)])
    })

    const next: Measured[] = raw.map((r) => {
      if (!r) return []
      const { l, F, T } = r
      const [g0, g1] = l.columnGap
        ? [Math.max(r.g0, l.columnGap[0]), Math.min(r.g1, l.columnGap[1])]
        : l.axis ? axes.get(l.axis)! : [r.g0, r.g1]
      const gap: [number, number] = [g0, g1]
      if (l.orientation === "vertical") {
        const x = Math.min(...F.map((b) => b.x), ...T.map((b) => b.x)) + p.arrowheadSize + p.strokeWidth
        return [{ gap, at: x }]
      }
      if (l.cross === "middle") {
        const top = Math.min(...F.map((b) => b.y), ...T.map((b) => b.y))
        const bottom = Math.max(...F.map((b) => b.y + b.height), ...T.map((b) => b.y + b.height))
        return [{ gap, at: (top + bottom) / 2 }]
      }
      const fy = ids(l.from).map(headingY)
      const ty = ids(l.to).map(headingY)
      // Fan: one orthogonal branch, trunk centred in the shared whitespace.
      if (l.fan)
        return [{
          gap,
          at: ty[0],
          branch: { sources: F.map((b, i) => ({ x: b.x + b.width, y: fy[i] })), targets: T.map((b, j) => ({ x: b.x, y: ty[j] })) },
        }]
      return [{ gap, at: (fy[0] + ty[0]) / 2 }]
    })
    const round = (m: Measured[]) => JSON.stringify(m, (_, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v))
    setGeo((prev) => (round(prev) === round(next) ? prev : next))
  })

  return (
    <g ref={ref} className="d-connectors">
      {links.map((l, i) =>
        (geo[i] ?? []).map((g, j) => g.branch ? (
          <DiagramBranch key={`${i}-${j}`} sources={g.branch.sources} targets={g.branch.targets} p={p} variants={l.variants} />
        ) : (
          <DiagramConnector
            key={`${i}-${j}`}
            gap={g.gap}
            at={g.at}
            p={p}
            orientation={l.orientation}
            variant={l.variant}
            bidirectional={l.bidirectional}
            label={l.label}
            labelBack={l.labelBack}
            length={l.length}
            centerGroup={l.cross === "middle"}
          />
        )),
      )}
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
