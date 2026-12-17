import "../../styles/participant-matrix.css"
import { ResearchDiagram } from "../../diagrams"
import { fieldwork as c } from "../../content"
import { useLayout } from "../../design/DesignProvider"
import { Col, CopyBlock, DEV, EditorialColumns, Figure, Grid, LabelRow, Section, Verify, Who } from "../primitives"

/** 05 — Fieldwork. */
export function Fieldwork() {
  const { cols, textCols } = useLayout()
  const rest = cols - textCols
  return (
    <Section meta={c.section}>
      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.methodology} />
        </Col>
        <Col span={rest}>
          <ul className="stats stats--compact" aria-label="Fieldwork at a glance">
            {c.facts.map((f) => (
              <li key={f.label}>
                <span className="stats__value">{f.value}</span>
                <span className="stats__label">{f.label}</span>
                <Who who={f.who} />
              </li>
            ))}
          </ul>
        </Col>
      </Grid>

      <EditorialColumns className="block">
        <CopyBlock block={c.interviewDesign} />
        <div>
          <LabelRow label={c.prompts.label} who={c.prompts.who} as="h3" />
          {!c.prompts.verified && <p className="caption">{c.prompts.unverifiedNote}</p>}
          <ol className="prompts">
            {c.prompts.items.map((p) => (
              <li key={p.purpose}>
                <span className="label">{p.purpose}</span>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </EditorialColumns>

      <div className="block">
        <LabelRow label={c.timeline.label} who={c.timeline.who} as="h3" />
        <ResearchDiagram id={c.timeline.diagram} fallback={() => <Figure id={c.timeline.diagram} className="diagram" zoom />} />
      </div>

      {DEV && (
        <Grid className="block">
          <Col span={Math.round(cols / 2)}>
            <Figure id={c.fieldGuide} />
          </Col>
          <Col span={cols - Math.round(cols / 2)}>
            <Figure id={c.interviewStickies} />
          </Col>
        </Grid>
      )}

      <div className="block participant-introduction" id="participants">
        <Grid>
          <Col span={textCols}>
            <CopyBlock block={c.participantIntro} />
          </Col>
        </Grid>
        <figure className="participant-matrix">
          <ul className="participants" role="list">
            {c.participants.map((p) => (
              <li key={p.id} className="participant">
                <span className="participant__id">{p.id}</span>
                <h4 className="participant__title">{p.title}</h4>
                <p className="participant__body">{p.body}</p>
                {p.verify && <Verify>{p.verify}</Verify>}
              </li>
            ))}
          </ul>
          <figcaption className="caption">P01–P06 are anonymized display aliases for the six participants I interviewed. Participant observation · My individual work.</figcaption>
        </figure>
      </div>

      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.contribution} />
        </Col>
      </Grid>
    </Section>
  )
}
