import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react"
import { ResearchDiagram } from "../../diagrams"
import { reflection as c } from "../../content"
import type { AssetId } from "../../content/assets"
import { useReflectionNavigationControls } from "../../design/controls"
import { CopyBlock, EditorialColumns, Figure, LabelRow, Section } from "../primitives"
import "../../styles/reflection-navigation.css"

const tabs = [
  { id: "learning", label: "Learning" },
  { id: "intelligence", label: "Intelligence & Trust" },
  { id: "aesthetics", label: "Aesthetic Sensibility" },
  { id: "future", label: "Future Research" },
] as const

type ReflectionTab = typeof tabs[number]["id"]

function FrameworkDiagram({ id }: { id?: AssetId }) {
  if (!id) return null
  return <ResearchDiagram id={id} fallback={() => <Figure id={id} className="diagram" zoom />} />
}

/** 09 — Critical Reflection & Future Inquiry. */
export function Reflection() {
  const controls = useReflectionNavigationControls()
  const [selected, setSelected] = useState<ReflectionTab>(tabs[0].id)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const [human, intelligence, intention, aesthetics] = c.frameworks
  const supporting = "key-finding key-finding--supporting"
  const style = {
    "--reflection-nav-spacing": `${controls.navigationSpacing}px`,
    "--reflection-nav-size": `${controls.fontSize}px`,
    "--reflection-indicator-color": controls.activeIndicatorColor,
    "--reflection-indicator-size": `${controls.activeIndicatorThickness}px`,
    "--reflection-content-offset": `${controls.contentOffset}px`,
    "--reflection-panel-spacing": `${controls.panelSpacing}px`,
    "--reflection-transition": `${controls.transitionDuration}ms`,
  } as CSSProperties

  function moveTabFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabs.length - 1
    let next
    switch (event.key) {
      case "ArrowRight": next = index === last ? 0 : index + 1; break
      case "ArrowLeft": next = index === 0 ? last : index - 1; break
      case "Home": next = 0; break
      case "End": next = last; break
      default: return
    }
    event.preventDefault()
    tabRefs.current[next]?.focus()
  }

  const panels = {
    learning: (
      <EditorialColumns>
        <CopyBlock block={c.learned} leadClass={supporting} />
        <>
          <CopyBlock block={human} leadClass={supporting} />
          <FrameworkDiagram id={human.diagram} />
        </>
      </EditorialColumns>
    ),
    intelligence: (
      <>
        <EditorialColumns>
          <>
            <CopyBlock block={intelligence} leadClass={supporting} />
            <div className="reflection-panel__subsection">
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
          </>
          <>
            <CopyBlock block={intention} leadClass={supporting} />
            <div className="reflection-panel__subsection">
              <LabelRow label={c.modalities.label} who={c.modalities.who} as="h3" />
              <ul className="tags tags--large">
                {c.modalities.items.map((m) => <li key={m}>{m}</li>)}
              </ul>
            </div>
          </>
        </EditorialColumns>
        <div className="reflection-panel__subsection">
          <FrameworkDiagram id={intention.diagram} />
        </div>
      </>
    ),
    aesthetics: (
      <EditorialColumns>
        <CopyBlock block={aesthetics} leadClass={supporting} />
        <FrameworkDiagram id={aesthetics.diagram} />
      </EditorialColumns>
    ),
    future: (
      <EditorialColumns>
        <CopyBlock block={c.limitations} />
        <>
          <CopyBlock block={c.differently} />
          <div className="reflection-panel__subsection">
            <LabelRow label={c.methods.label} who={c.methods.who} as="h3" />
            <ul className="evidence-list">
              {c.methods.items.map((m) => <li key={m}>{m}</li>)}
            </ul>
          </div>
        </>
      </EditorialColumns>
    ),
  }

  return (
    <Section meta={c.section} className="section--reflection">
      <div className="reflection-subnav" style={style}>
        <div className="reflection-subnav__tabs" role="tablist" aria-label="Reflection topics">
          {tabs.map(({ id, label }, index) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`reflection-tab-${id}`}
              aria-selected={selected === id}
              aria-controls={`reflection-panel-${id}`}
              tabIndex={selected === id ? 0 : -1}
              ref={(element) => { tabRefs.current[index] = element }}
              className="reflection-subnav__tab"
              onClick={() => setSelected(id)}
              onKeyDown={(event) => moveTabFocus(event, index)}
            >
              <span className="reflection-subnav__number" aria-hidden="true">0{index + 1}</span>
              <span className="reflection-subnav__name">{label}</span>
            </button>
          ))}
        </div>

        <div className="reflection-subnav__panels">
          {tabs.map(({ id }) => (
            <div
              key={id}
              className="reflection-panel"
              id={`reflection-panel-${id}`}
              role="tabpanel"
              aria-labelledby={`reflection-tab-${id}`}
              aria-hidden={selected !== id}
              inert={selected !== id}
              tabIndex={selected === id ? 0 : -1}
            >
              {panels[id]}
            </div>
          ))}
        </div>
      </div>

      <div className="block closing reflection-closing">
        <LabelRow label={c.closing.label} who={c.closing.who} />
        <p className="key-statement">{c.closing.question}</p>
        {c.closing.paragraphs.map((p) => <p key={p}>{p}</p>)}
      </div>
    </Section>
  )
}
