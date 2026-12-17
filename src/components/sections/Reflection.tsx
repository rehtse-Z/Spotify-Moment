import { isWideDiagram, ResearchDiagram } from "../../diagrams"
import { reflection as c } from "../../content"
import { useLayout } from "../../design/DesignProvider"
import { Col, CopyBlock, EditorialColumns, Figure, Grid, LabelRow, Section } from "../primitives"

/** 09 — Critical Reflection & Future Inquiry (draft until Esther confirms). */
export function Reflection() {
  const { cols, textCols } = useLayout()
  const rest = cols - textCols
  return (
    <Section meta={c.section}>
      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.learned} leadClass="key-finding key-finding--supporting" />
        </Col>
      </Grid>

      {c.frameworks.map((f) =>
        isWideDiagram(f.diagram) ? (
          <div key={f.label} className="block">
            <Grid>
              <Col span={textCols}>
                <CopyBlock block={f} leadClass="key-finding key-finding--supporting" />
              </Col>
            </Grid>
            <ResearchDiagram id={f.diagram!} fallback={() => <Figure id={f.diagram!} className="diagram" zoom />} />
          </div>
        ) : (
          <Grid key={f.label} className="block">
            <Col span={textCols}>
              <CopyBlock block={f} leadClass="key-finding key-finding--supporting" />
            </Col>
            <Col span={rest}>{f.diagram && <ResearchDiagram id={f.diagram} fallback={() => <Figure id={f.diagram!} className="diagram" zoom />} />}</Col>
          </Grid>
        ),
      )}

      <EditorialColumns className="block">
        <div>
          <LabelRow label={c.privacyQuestions.label} who={c.privacyQuestions.who} as="h3" />
          <dl className="indexed">
            {c.privacyQuestions.items.map((q) => (
              <div key={q.name}>
                <dt>{q.name}</dt>
                <dd>{q.question}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <LabelRow label={c.modalities.label} who={c.modalities.who} as="h3" />
          <ul className="tags tags--large">
            {c.modalities.items.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </EditorialColumns>

      <EditorialColumns className="block">
        <div>
          <CopyBlock block={c.limitations} />
          <CopyBlock block={c.differently} />
        </div>
        <div>
          <LabelRow label={c.methods.label} who={c.methods.who} as="h3" />
          <ul className="evidence-list">
            {c.methods.items.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </EditorialColumns>

      <div className="block closing">
        <LabelRow label={c.closing.label} who={c.closing.who} />
        <p className="key-statement">{c.closing.question}</p>
        {c.closing.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </Section>
  )
}
