import type { CSSProperties, ReactNode } from "react"
import { assets } from "../../content/assets"
import type { designResponse } from "../../content/08-design-response"
import { Figure } from "../primitives"
import "../../styles/decision-layout.css"

type Decision = typeof designResponse.decisions[number]

/** All four decisions share a two-screen measure, even when one screen is shown. */
export function DecisionLayout({ decision, children }: { decision: Decision; children: ReactNode }) {
  const { marker, screens, title } = decision
  const annotationId = `decision-${marker}-body`
  const style = { "--decision-screen-aspect": assets.b01.aspect } as CSSProperties
  return (
    <article id={`decision-${marker}`} className="decision" style={style}>
      <div className="decision-layout">
        <div className="decision__screens" role="list">
          {screens.map((id, index) => (
            <div role="listitem" key={id}>
              <Figure id={id} className="device device--proto">
                {index === 0 && (
                  <a className="marker" href={`#${annotationId}`} style={{ left: "92%", top: "12%" }} aria-label={`Annotation ${marker}: ${title}`}>
                    {marker}
                  </a>
                )}
              </Figure>
            </div>
          ))}
        </div>
        <div className="annotation" id={annotationId}>{children}</div>
      </div>
    </article>
  )
}
