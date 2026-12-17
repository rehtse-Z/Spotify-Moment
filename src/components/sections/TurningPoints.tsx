import { ResearchDiagram } from "../../diagrams"
import { PersonalContributionLabel } from "../PersonalContributionLabel"
import { turningPoints as c } from "../../content"
import { Figure, Section, Who } from "../primitives"

/** 04 — Research Turning Points: belief → evidence → what changed. */
export function TurningPoints() {
  return (
    <Section meta={c.section}>
      <ResearchDiagram id={c.diagram} fallback={() => <Figure id={c.diagram} className="diagram block" zoom />} />
      <ol className="turning-points block">
        {c.items.map((tp) => (
          <li key={tp.number} className="turning-point">
            <div className="turning-point__head">
              <span className="turning-point__num">{tp.number}</span>
              <h3 className="turning-point__title">{tp.title}</h3>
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
          </li>
        ))}
      </ol>
    </Section>
  )
}
