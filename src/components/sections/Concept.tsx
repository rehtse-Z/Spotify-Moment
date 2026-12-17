import { ResearchDiagram } from "../../diagrams"
import { PrototypeGallery } from "../PrototypeGallery"
import { PersonalContributionLabel } from "../PersonalContributionLabel"
import { useState } from "react"
import { concept as c } from "../../content"
import { useLayout } from "../../design/DesignProvider"
import { Col, CopyBlock, EditorialColumns, Figure, FigureDivider, Grid, LabelRow, Section, Who } from "../primitives"

/** 07 — Individual Design & Concept Evolution. */
export function Concept() {
  const { cols, textCols } = useLayout()
  const rest = cols - textCols
  return (
    <Section meta={c.section}>
      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.researchToDesign} />
        </Col>
      </Grid>
      <ResearchDiagram id={c.researchToDesignDiagram} fallback={() => <Figure id={c.researchToDesignDiagram} className="diagram block" zoom />} />

      <EditorialColumns className="block">
        <CopyBlock block={c.individual} leadClass="key-finding" />
        <>
          <LabelRow label={c.modes.label} who={c.modes.who} as="h3" />
          <dl className="indexed">
            {c.modes.items.map((m) => (
              <div key={m.name}>
                <dt>{m.name}</dt>
                <dd>{m.text}</dd>
              </div>
            ))}
          </dl>
        </>
      </EditorialColumns>

      <PrototypeGallery
        className="block"
        heading={<LabelRow label="Original exploration screens · light and dark" who="I" as="h3" />}
        label="Original exploration screens"
        rows={[
          { label: "Light mode", screens: c.screens.light },
          { label: "Dark mode", screens: c.screens.dark },
        ]}
      />

      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.tasteControl} />
          <CopyBlock block={c.tradeoff} className="aside" />
        </Col>
        <Col span={rest}>
          <StudyMix />
        </Col>
      </Grid>

      <div className="block" id={c.listeningSession.id}>
        <EditorialColumns>
          <CopyBlock block={c.listeningSession} leadClass="key-finding" />
          <>
            <LabelRow label={c.principles.label} who={c.principles.who} as="h3" />
            <dl className="indexed">
              {c.principles.items.map((p) => (
                <div key={p.name}>
                  <dt>{p.name}</dt>
                  <dd>{p.text}</dd>
                </div>
              ))}
            </dl>
          </>
        </EditorialColumns>
        <ResearchDiagram id={c.listeningSessionDiagram} fallback={() => <Figure id={c.listeningSessionDiagram} className="diagram" zoom />} />
      </div>

      <div className="block">
        <Grid>
          <Col span={textCols}>
            <CopyBlock block={c.evolution} />
          </Col>
          <Col span={rest}>
            <ol className="pipeline">
              {c.evolutionSteps.steps.map((s) => (
                <li key={s.text}>
                  <span>{s.text}</span>
                  <span className="caption">{s.who}</span>
                </li>
              ))}
            </ol>
            <p className="caption">{c.evolutionSteps.note}</p>
          </Col>
        </Grid>
        <ResearchDiagram id={c.evolutionDiagram} fallback={() => <Figure id={c.evolutionDiagram} className="diagram" zoom />} />
      </div>

      {[c.prototypeA, c.prototypeB].map((iteration) => (
        <div className="block prototype-iteration" key={iteration.label}>
          <CopyBlock block={iteration} />
          <ul className="tags prototype-iteration__tags">
            {iteration.facts.map((fact) => <li key={fact}>{fact}</li>)}
          </ul>
          <PrototypeGallery
            label={`${iteration.label} selected screens`}
            rows={[{ label: "Selected screens", screens: iteration.screens }]}
          />
          {"reference" in iteration && (
            <div className="caption prototype-iteration__reference">
              <p>{iteration.reference}</p>
              <a href={iteration.referenceUrl} target="_blank" rel="noreferrer">View complete prototype flow ↗</a>
            </div>
          )}
        </div>
      ))}

      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.unresolved} />
        </Col>
      </Grid>
    </Section>
  )
}

/** Reconstruction: toggle only Study Mix; it moves between the two library groups. */
function StudyMix() {
  const s = c.studyMix
  const [included, setIncluded] = useState(false)
  const counts = (p: (typeof s.playlists)[number]) => (p.toggleable ? included : p.counts)
  const group = (yes: boolean) => s.playlists.filter((p) => counts(p) === yes)
  return (
    <figure className="reconstruction phone-ui" aria-labelledby="studymix-title">
      <div className="label-row">
        <span className="label">{s.label}</span>
        <PersonalContributionLabel who={s.who} />
      </div>
      <div className="phone-ui__screen">
        <h4 id="studymix-title" className="phone-ui__title">
          {s.heading}
        </h4>
        <p className="phone-ui__sub">{s.subheading}</p>
        <ul className="phone-ui__list">
          {s.playlists.map((p) => (
            <li key={p.name}>
              <span>
                <span className="phone-ui__name">{p.name}</span>
                <span className="phone-ui__meta">{counts(p) ? "Counts toward taste" : "Doesn't count toward taste"}</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={counts(p)}
                aria-label={`${p.name} counts toward taste`}
                className="switch"
                disabled={!p.toggleable}
                onClick={() => setIncluded((v) => !v)}
              />
            </li>
          ))}
        </ul>
        <p className="phone-ui__toast" aria-live="polite">
          {included ? s.movedIn : s.movedOut}
        </p>
      </div>
      <div className="library-groups">
        {[true, false].map((yes) => (
          <div key={String(yes)}>
            <div className="label">{yes ? s.countsLabel : s.notCountedLabel}</div>
            <ul>
              {group(yes).map((p) => (
                <li key={p.name} className={p.toggleable ? "is-moving" : ""}>
                  <span className="phone-ui__name">{p.name}</span>
                  <span className="phone-ui__meta">{p.meta}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <FigureDivider />
      <figcaption className="caption">
        {s.unchanged} {s.provenance}
      </figcaption>
    </figure>
  )
}
