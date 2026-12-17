/**
 * Diagram 01 · From prediction to negotiated personalization (Section 03).
 * Test case for the native SVG diagram system. Replaces the static
 * 01-personalization.svg image; text is the text of that original diagram.
 *
 * Relationships:
 *   Implicit → Explicit → Negotiated   directional (a shift in approach)
 *   AI ⇄ Listeners, inside Negotiated   reciprocal ("AI proposes; listeners
 *                                       accept, question or reshape")
 *
 * Wide containers lay the three nodes out in a row; narrow ones stack them,
 * so the text never scales below a readable size.
 */
import { useLayout } from "../design/DesignProvider"
import { ConnectorLayer, DiagramSvg, DNode, layoutNode, measure, useContainerWidth, useTokens, type LinkSpec, type NodeSpec } from "../components/diagram/Diagram"

const NODES: NodeSpec[] = [
  { eyebrow: "Behavior → Prediction", title: "Implicit", body: "AI infers preferences from past behavior." },
  { eyebrow: "Intention → Request", title: "Explicit", body: "Listeners communicate intentions directly." },
  {
    eyebrow: "Proposed direction",
    title: "Negotiated",
    body: "AI proposes; listeners accept, question or reshape its interpretation.",
    emphasis: true,
  },
]
const ID = (i: number) => `np-${i}`

export function NegotiatedPersonalization() {
  const { diagram: dial } = useLayout()
  const t = useTokens()
  const [ref, containerWidth] = useContainerWidth<HTMLDivElement>()

  // Horizontal first: nodes narrow to fit the container and stack only when a
  // node would be narrower than its eyebrow label.
  const spacing = Math.max(dial.nodeSpacing, dial.arrowLength + 2 * dial.nodeGutter)
  const fit = containerWidth > 0 ? (Math.min(containerWidth, dial.diagramWidth) - (NODES.length - 1) * spacing) / NODES.length : dial.nodeWidth
  const nodeWidth = Math.min(dial.nodeWidth, fit)
  const minWidth = t
    ? Math.max(150, ...NODES.map((n) => measure(n.eyebrow!.toUpperCase(), `${dial.labelSize}px ${t.fontLabel}`, 0.06, dial.labelSize)))
    : 150
  const stacked = containerWidth > 0 && nodeWidth < minWidth
  // Stacked: nodes take their content height.
  const p = stacked ? { ...dial, nodeMinHeight: 0, nodeWidth: dial.nodeWidth } : { ...dial, nodeWidth }
  const rowWidth = NODES.length * p.nodeWidth + (NODES.length - 1) * spacing

  let body = null
  let width = rowWidth
  let height = 0
  if (t) {
    const between = p.arrowLength + 2 * p.nodeGutter
    let y = 0
    const nodes = NODES.map((spec, i) => {
      if (!stacked) return layoutNode(spec, i * (p.nodeWidth + spacing), 0, p, t)
      const n = layoutNode(spec, 0, y, p, t)
      y = n.y + n.height + between
      return n
    })
    const last = nodes[nodes.length - 1]
    const loopY = last.lineYs.body.at(-1)! + p.bodySize * 1.2 + p.labelSize * 2.6
    const loopBottom = loopY + p.labelSize * 3.2
    const end = p.labelSize + 4

    width = stacked ? p.nodeWidth : rowWidth
    height = Math.max(...nodes.map((n) => n.y + n.height), loopBottom)

    const links: LinkSpec[] = [
      ...nodes.slice(0, -1).map((_, i): LinkSpec => ({
        from: ID(i),
        to: ID(i + 1),
        orientation: stacked ? "vertical" : "horizontal",
        cross: p.verticalAlignment === "middle" ? "middle" : "heading",
      })),
      // AI ⇄ Listeners inside Negotiated: reciprocal, spanning the space between the two words.
      { from: "np-ai", to: "np-listeners", bidirectional: true, label: "proposes", labelBack: "accept, question or reshape", length: "fill", cross: "middle" },
    ]

    body = (
      <>
        {nodes.map((n, i) => (
          <DNode key={n.spec.title} id={ID(i)} n={n} p={p} />
        ))}
        <text className="d-end" data-block="np-ai" x={last.x} y={loopY + end * 0.32} style={{ fontSize: end }}>
          AI
        </text>
        <text className="d-end" data-block="np-listeners" x={last.x + last.width} y={loopY + end * 0.32} textAnchor="end" style={{ fontSize: end }}>
          Listeners
        </text>
        <ConnectorLayer links={links} p={p} />
      </>
    )
  }

  return (
    <div ref={ref} className="d-host">
      <DiagramSvg
        width={width}
        height={Math.max(height, 1)}
        maxWidth={stacked ? Math.min(p.diagramWidth, 420) : p.diagramWidth}
        title="From prediction to negotiated personalization"
        desc="Three approaches in sequence. Implicit: AI infers preferences from past behavior. Explicit: listeners communicate intentions directly. Negotiated, the proposed direction: AI proposes; listeners accept, question or reshape its interpretation, a reciprocal relationship between AI and listeners."
        exportName="01-negotiated-personalization"
      >
        {body}
      </DiagramSvg>
    </div>
  )
}
