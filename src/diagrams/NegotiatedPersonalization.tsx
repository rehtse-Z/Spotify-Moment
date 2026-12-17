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
import { DArrow, DiagramSvg, DNode, DReciprocal, layoutNode, useContainerWidth, useTokens, type NodeSpec } from "../components/diagram/Diagram"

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

export function NegotiatedPersonalization() {
  const { diagram: dial } = useLayout()
  const t = useTokens()
  const [ref, containerWidth] = useContainerWidth<HTMLDivElement>()

  const rowWidth = NODES.length * dial.nodeWidth + (NODES.length - 1) * dial.nodeSpacing
  const stacked = containerWidth > 0 && containerWidth < Math.min(rowWidth, dial.diagramWidth) * 0.8
  // Stacked: nodes take their content height.
  const p = stacked ? { ...dial, nodeMinHeight: 0 } : dial

  let body = null
  let width = rowWidth
  let height = 0
  if (t) {
    const nodes = NODES.map((spec, i) =>
      stacked ? layoutNode(spec, 0, 0, p, t) : layoutNode(spec, i * (p.nodeWidth + p.nodeSpacing), 0, p, t),
    )
    // Stacked: place each node below the previous one, leaving room for the arrow.
    if (stacked) {
      let y = 0
      nodes.forEach((n, i) => {
        const shifted = layoutNode(n.spec, 0, y, p, t)
        nodes[i] = shifted
        y += shifted.height + p.nodeSpacing
      })
    }
    const last = nodes[nodes.length - 1]
    const loopY = last.lineYs.body.at(-1)! + p.bodySize * 1.2 + p.labelSize * 2.6
    const loopBottom = loopY + p.labelSize * 3.2

    width = stacked ? p.nodeWidth : rowWidth
    height = Math.max(...nodes.map((n) => n.y + n.height), loopBottom)

    const arrows = nodes.slice(0, -1).map((n, i) => {
      const next = nodes[i + 1]
      if (stacked) {
        const x = n.x + 6
        const gap = next.y - (n.y + n.height)
        const len = Math.min(p.arrowLength, gap - 8)
        const y0 = n.y + n.height + (gap - len) / 2
        return <DArrow key={i} a={{ x, y: y0 }} b={{ x, y: y0 + len }} p={p} />
      }
      const len = Math.min(p.arrowLength, p.nodeSpacing - 12)
      const x0 = n.x + n.width + (p.nodeSpacing - len) / 2
      return <DArrow key={i} a={{ x: x0, y: n.anchorY }} b={{ x: x0 + len, y: n.anchorY }} p={p} />
    })

    body = (
      <>
        {nodes.map((n) => (
          <DNode key={n.spec.title} n={n} p={p} />
        ))}
        {arrows}
        <DReciprocal
          left="AI"
          right="Listeners"
          x1={last.x}
          x2={last.x + last.width}
          y={loopY}
          forward="proposes"
          back="accept, question or reshape"
          p={p}
          t={t}
        />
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
