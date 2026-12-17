import { useLayoutEffect, useRef } from "react"
import { concept } from "../../content"
import { ResearchDiagram } from "../../diagrams"
import { Figure, LabelRow, Text } from "../primitives"
import "../../styles/research-to-design.css"

export function ResearchToDesign() {
  const row = useRef<HTMLDivElement>(null)
  const prose = useRef<HTMLDivElement>(null)
  const diagram = useRef<HTMLDivElement>(null)
  const { researchToDesign: copy, researchToDesignDiagram: id } = concept

  useLayoutEffect(() => {
    const grid = row.current
    const paragraph = prose.current?.querySelector("p")
    const graphic = diagram.current
    if (!grid || !paragraph || !graphic) return

    const align = () => {
      const firstTitle = graphic.querySelector<SVGTextElement>(".d-title")
      if (!firstTitle?.getNumberOfChars()) return
      const range = document.createRange()
      range.selectNodeContents(paragraph)
      const firstLine = range.getClientRects()[0]
      if (!firstLine) return

      // Browser coordinates include SVG viewBox padding, text metrics and scaling.
      // Subtract the current wrapper position to make the adjustment independent
      // of the previously applied margin.
      const textInset = firstLine.top - grid.getBoundingClientRect().top
      const diagramInset = firstTitle.getBoundingClientRect().top - graphic.getBoundingClientRect().top
      const offset = textInset - diagramInset
      const previous = parseFloat(graphic.style.getPropertyValue("--research-map-align")) || 0
      if (Math.abs(offset - previous) > 0.05) graphic.style.setProperty("--research-map-align", `${offset}px`)
    }

    const resize = new ResizeObserver(align)
    resize.observe(grid)
    resize.observe(paragraph)
    resize.observe(graphic)
    const diagramChanges = new MutationObserver(align)
    diagramChanges.observe(graphic, { subtree: true, childList: true, attributes: true, attributeFilter: ["viewBox", "style"] })
    document.fonts.addEventListener("loadingdone", align)
    align()

    return () => {
      resize.disconnect()
      diagramChanges.disconnect()
      document.fonts.removeEventListener("loadingdone", align)
    }
  }, [])

  return (
    <div className="block research-to-design">
      <LabelRow label={copy.label} who={copy.who} as="h3" />
      <div className="research-to-design__row" ref={row}>
        <div className="copy" ref={prose}>
          {copy.paragraphs.map(text => <Text key={text} value={text} />)}
        </div>
        <div className="research-to-design__diagram" ref={diagram}>
          <ResearchDiagram id={id} fallback={() => <Figure id={id} className="diagram" zoom />} />
        </div>
      </div>
    </div>
  )
}
