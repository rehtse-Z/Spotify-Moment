import { ResearchDiagram } from "../../diagrams"
import { context as c } from "../../content"
import { CopyBlock, EditorialColumns, Figure, LabelRow, Section, Text } from "../primitives"

/** 03 — Context & Research Questions. */
export function Context() {
  return (
    <Section meta={c.section}>
      <div className="block inquiry">
        <LabelRow label={c.inquiry.label} who={c.inquiry.who} />
        <Text value={c.inquiry.text} className="key-statement" />
      </div>

      <EditorialColumns className="block">
        <CopyBlock block={c.motivation} />
        <CopyBlock block={c.secondaryResearch} />
      </EditorialColumns>

      <div className="block">
        <LabelRow label={c.framework.label} who={c.framework.who} />
        <ol className="stages">
          {c.framework.stages.map((s, i) => (
            <li key={s.name} className="stage">
              <span className="stage__num">{String(i + 1).padStart(2, "0")}</span>
              <h4 className="stage__name">{s.name}</h4>
              <p className="stage__tagline">{s.tagline}</p>
              <p>{s.body}</p>
              {"note" in s && s.note && <p className="caption">{s.note}</p>}
            </li>
          ))}
        </ol>
        <ResearchDiagram id={c.framework.diagram} fallback={() => null} />
      </div>

      <EditorialColumns className="block context-personal" ratio={0.5}>
        <div>
          <LabelRow label={c.secondaryQuestion.label} who={c.secondaryQuestion.who} />
          <Text value={c.secondaryQuestion.text} className="key-finding" />
          <CopyBlock block={c.myAssumption} />
        </div>
        {null}
      </EditorialColumns>

      <EditorialColumns className="context-team" ratio={0.5}>
        <div>
          <LabelRow label={c.assumptions.label} who={c.assumptions.who} as="h3" />
          <p>{c.assumptions.intro}</p>
          <dl className="framework-list framework-list--assumptions">
            {c.assumptions.items.map((a) => (
              <div key={a.id}>
                <dt>
                  <span className="indexed__id">{a.id}</span> {a.name}
                </dt>
                <dd>{a.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <LabelRow label={c.questions.label} who={c.questions.who} as="h3" />
          <p>{c.questions.intro}</p>
          <dl className="framework-list research-questions">
            {c.questions.items.map((q) => (
              <div key={q.id}>
                <dt>
                  <span className="indexed__id">{q.id}</span> {q.name}
                </dt>
                <dd>{q.text}</dd>
              </div>
            ))}
          </dl>
          <Figure id={c.researchBrief} />
        </div>
      </EditorialColumns>
    </Section>
  )
}
