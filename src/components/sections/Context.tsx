import { useEffect, useState } from "react"
import { useLayout } from "../../design/DesignProvider"
import "../../styles/context-pairs.css"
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

      <EditorialColumns className="block context-personal">
        <div>
          <LabelRow label={c.secondaryQuestion.label} who={c.secondaryQuestion.who} />
          <Text value={c.secondaryQuestion.text} className="key-finding" />
          <CopyBlock block={c.myAssumption} />
        </div>
        {null}
      </EditorialColumns>

      <PairedResearch />
    </Section>
  )
}


function PairedResearch() {
  const { twoColumnBreakpoint } = useLayout()
  const query = `(max-width: ${twoColumnBreakpoint - 0.02}px)`
  const [stacked, setStacked] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setStacked(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [query])

  return (
    <div className={`context-team${stacked ? " is-stacked" : ""}`}>
      <div className="context-team__intro">
        <div>
          <LabelRow label={c.assumptions.label} who={c.assumptions.who} as="h3" />
          <p>{c.assumptions.intro}</p>
        </div>
        <div>
          <LabelRow label={c.questions.label} who={c.questions.who} as="h3" />
          <p>{c.questions.intro}</p>
        </div>
      </div>
      {c.assumptions.items.map((assumption, index) => {
        const question = c.questions.items[index]
        return (
          <dl className="context-team__pair" key={assumption.id}>
            <FrameworkItem item={assumption} />
            {question && <FrameworkItem item={question} />}
          </dl>
        )
      })}
      <div className="context-team__reference">
        <Figure id={c.researchBrief} />
      </div>
    </div>
  )
}

function FrameworkItem({ item }: { item: { id: string; name: string; text: string } }) {
  return (
    <div className="context-team__item">
      <dt><span className="indexed__id">{item.id}</span> {item.name}</dt>
      <dd>{item.text}</dd>
    </div>
  )
}
