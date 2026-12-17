import { useLayoutEffect, useRef, useState, type CSSProperties } from "react"
import { NATIVE_DIAGRAMS, turningPointRows } from "../../diagrams"
import { useLayout } from "../../design/DesignProvider"
import { DArrow } from "../diagram/Diagram"
import { DiagramFigure } from "../diagram/DiagramFigure"
import { PersonalContributionLabel } from "../PersonalContributionLabel"
import { turningPoints as c } from "../../content"
import { Figure, Section } from "../primitives"

export function TurningPoints() {
  const [active, setActive] = useState<string | null>(null)
  const list = useRef<HTMLDivElement>(null)
  // A closing panel above the new trigger can pull it behind the sticky header.
  // Correct only the obscured portion, and stop observing as soon as it closes.
  useLayoutEffect(() => {
    const trigger = list.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
    if (!trigger) return
    const top = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0
    const keepVisible = () => {
      const offset = trigger.getBoundingClientRect().top - top
      if (offset < -0.5) window.scrollBy({ top: offset, behavior: "instant" })
    }
    keepVisible()
    const observer = new ResizeObserver(entries => {
      keepVisible()
      for (const entry of entries) {
        if (!entry.contentRect.height) observer.unobserve(entry.target)
      }
    })
    list.current?.querySelectorAll(".tp-panel").forEach(panel => {
      if (panel.compareDocumentPosition(trigger) & Node.DOCUMENT_POSITION_FOLLOWING && panel.clientHeight) {
        observer.observe(panel)
      }
    })
    return () => observer.disconnect()
  }, [active])

  const { diagram: d } = useLayout()
  const overview = NATIVE_DIAGRAMS[c.diagram]!
  const style = {
    "--tp-node-size": `${d.titleSize}px`,
    "--tp-number-size": `${d.labelSize}px`,
    "--tp-node-gap": `${d.nodeSpacing}px`,
    "--tp-diagram-width": `${d.diagramWidth}px`,
    "--tp-arrow": `${d.arrowLength}px`,
  } as CSSProperties

  return (
    <Section meta={c.section}>
      <DiagramFigure id={c.diagram} note={overview.note}>
        <div className="turning-points" ref={list} style={style}>
          {/* Keep the original four-row SVG available to DialKit's export panel. */}
          {import.meta.env.DEV && <div className="tp-export" aria-hidden="true">{overview.render()}</div>}
          {c.items.map((tp, index) => {
            const [, from, to] = turningPointRows[index]
            const open = active === tp.number
            const id = `turning-point-${tp.number}`
            return (
              <div className="turning-point" key={tp.number} onKeyDown={event => {
                if (open && event.key === "Escape") {
                  event.currentTarget.querySelector("button")?.focus({ preventScroll: true })
                  setActive(null)
                }
              }}>
                <h3>
                  <button
                    type="button"
                    className="tp-trigger"
                    id={id}
                    aria-expanded={open}
                    aria-controls={`${id}-details`}
                    aria-label={`${tp.number} ${from} to ${to}`}
                    onClick={() => setActive(current => current === tp.number ? null : tp.number)}
                  >
                    <span className="tp-index">{tp.number}</span>
                    <span className="tp-from">{from}</span>
                    <svg className="tp-arrow" width={d.arrowLength} height={d.arrowheadSize * 2} aria-hidden="true">
                      <DArrow a={{ x: 0, y: d.arrowheadSize }} b={{ x: d.arrowLength, y: d.arrowheadSize }} p={d} />
                    </svg>
                    <span className="tp-to">{to}</span>
                    <span className="tp-icon" aria-hidden="true">{open ? "−" : "+"}</span>
                  </button>
                </h3>
                <div className="tp-panel" id={`${id}-details`} role="region" aria-labelledby={id} inert={!open} aria-hidden={!open}>
                  <div className="tp-clip">
                    <div className="tp-content">
                      <div className="turning-point__head">
                        <h4 className="turning-point__title">{tp.title}</h4>
                        <PersonalContributionLabel who={tp.who} />
                      </div>
                      <dl className="turning-point__steps">
                        <div>
                          <dt className="label">{c.labels.belief}</dt>
                          <dd>{tp.belief}</dd>
                        </div>
                        <div>
                          <dt className="label">{c.labels.evidence}</dt>
                          <dd>{tp.evidence}</dd>
                        </div>
                        <div className="turning-point__changed">
                          <dt className="label">{c.labels.changed}</dt>
                          <dd>{tp.changed}</dd>
                        </div>
                      </dl>
                      <div className="turning-point__evidence">
                        <Figure id={tp.artifact} />
                        <p className="refs caption">
                          See:{" "}
                          {tp.links.map((l) => (
                            <a key={l.href + l.label} href={l.href}>
                              {l.label}
                            </a>
                          ))}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </DiagramFigure>
    </Section>
  )
}
