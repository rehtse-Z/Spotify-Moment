import { isWideDiagram, ResearchDiagram } from "../../diagrams"
import { PersonalContributionLabel } from "../PersonalContributionLabel"
import { useState } from "react"
import { designResponse as c } from "../../content"
import { useLayout } from "../../design/DesignProvider"
import { Col, CopyBlock, EditorialColumns, Figure, FigureDivider, Grid, LabelRow, Section, Text, Who } from "../primitives"

/** 08 — Annotated Design Response. */
export function DesignResponse() {
  const { cols, textCols, annotationCols } = useLayout()
  const rest = cols - textCols
  return (
    <Section meta={c.section}>
      <Grid className="block">
        <Col span={textCols}>
          <LabelRow label={c.intro.label} who={c.intro.who} as="h3" />
          <p className="moments-name">{c.intro.name}</p>
          <p className="key-finding">{c.intro.tagline}</p>
          {c.intro.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Col>
        <Col span={rest}>
          <figure className="scenario">
            <LabelRow label={c.scenario.label} who={c.scenario.who} />
            <blockquote className="quote">“{c.scenario.text}”</blockquote>
            <figcaption className="caption">{c.scenario.note}</figcaption>
          </figure>
        </Col>
      </Grid>
      <ResearchDiagram id={c.flowDiagram} fallback={() => <Figure id={c.flowDiagram} className="diagram block" zoom />} />

      <div className="touchpoints block">
        {c.touchpoints.map((t) => (
          <article key={t.id} id={t.id} className="touchpoint">
            <Grid>
              <Col span={Math.max(3, cols - annotationCols - 2)} className="touchpoint__copy">
                <div className="label-row">
                  <h3 className="touchpoint__name">{t.label}</h3>
                  <PersonalContributionLabel who={t.who} />
                </div>
                <Text value={t.lead} className="key-finding" />
                {t.paragraphs?.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </Col>
              <Col span={cols - Math.max(3, cols - annotationCols - 2)}>
                <div className="screen-row screen-row--touchpoint" role="list">
                  {t.screens.map((id) => (
                    <div role="listitem" key={id}>
                      <Figure id={id} className="device device--proto" />
                    </div>
                  ))}
                </div>
              </Col>
            </Grid>
          </article>
        ))}
      </div>

      <div className="block">
        <LabelRow label={c.flow.label} who={c.flow.who} as="h3" />
        <div className="flow-strip" tabIndex={0} aria-label="Full Moments flow, scrolls horizontally">
          <ol>
            {c.flow.screens.map((id) => (
              <li key={id} className={c.flow.optional.includes(id) ? "is-optional" : ""}>
                <Figure id={id} className="device device--flow" />
                {c.flow.optional.includes(id) && <span className="caption">Optional</span>}
              </li>
            ))}
          </ol>
        </div>
        <p className="caption">{c.flow.loopNote}</p>
      </div>

      <div className="block decisions">
        {c.decisions.map((d) => (
          <article key={d.marker} id={`decision-${d.marker}`} className="decision">
            <Grid>
              <Col span={cols - annotationCols}>
                <div className="decision__screens" role="list">
                  {d.screens.map((id, i) => (
                    <div role="listitem" key={id}>
                      <Figure id={id} className="device device--proto">
                        {i === 0 && (
                          <a className="marker" href={`#decision-${d.marker}-body`} style={{ left: "92%", top: "12%" }} aria-label={`Annotation ${d.marker}: ${d.title}`}>
                            {d.marker}
                          </a>
                        )}
                      </Figure>
                    </div>
                  ))}
                </div>
              </Col>
              <Col span={annotationCols} className="annotation" id={`decision-${d.marker}-body`}>
                <div className="label-row">
                  <span className="annotation__head">
                    <span className="marker marker--static" aria-hidden>
                      {d.marker}
                    </span>
                    <span className="label">Decision {d.marker}</span>
                  </span>
                  <PersonalContributionLabel who={d.who} />
                </div>
                <h3 className="key-finding">{d.title}</h3>
                <div className="label">{c.labels.decision}</div>
                {d.decision.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <div className="label">{c.labels.evidence}</div>
                <p>{d.evidence}</p>
                <div className="label">{d.tradeoffLabel}</div>
                <p>{d.tradeoff}</p>
                {d.contribution && (
                  <div className="contribution">
                    <LabelRow label="My Contribution" who={d.contribution.who} />
                    <p>{d.contribution.text}</p>
                  </div>
                )}
                <ul className="tags">
                  {d.refs.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </Col>
            </Grid>
          </article>
        ))}
      </div>

      <div className="block">
        <MoodyReconstruction />
      </div>

      {isWideDiagram(c.beyondDiagram) ? (
        <div className="block">
          <Grid>
            <Col span={textCols}>
              <CopyBlock block={c.beyond} leadClass="key-finding" />
            </Col>
          </Grid>
          <ResearchDiagram id={c.beyondDiagram} fallback={() => <Figure id={c.beyondDiagram} className="diagram" zoom />} />
        </div>
      ) : (
        <Grid className="block">
          <Col span={textCols}>
            <CopyBlock block={c.beyond} leadClass="key-finding" />
          </Col>
          <Col span={rest}>
            <ResearchDiagram id={c.beyondDiagram} fallback={() => <Figure id={c.beyondDiagram} className="diagram" zoom />} />
          </Col>
        </Grid>
      )}

      <EditorialColumns className="block">
        <CopyBlock block={c.status} />
        <dl className="scope">
            <dt className="label">Demonstrated in mockups</dt>
            <dd>{c.scope.shown.join(" · ")}</dd>
            <dt className="label">Not validated</dt>
            <dd>{c.scope.unvalidated.join(" · ")}</dd>
            <dt className="label">Not in the final demo</dt>
            <dd>{c.scope.notInDemo.join(" · ")}</dd>
        </dl>
      </EditorialColumns>
    </Section>
  )
}

/** Hear it → Keep it reconstruction using only documented queues. */
function MoodyReconstruction() {
  const r = c.moody
  const [choice, setChoice] = useState("last")
  const [liked, setLiked] = useState(false)
  const option = r.options.find((o) => o.id === choice)!
  const reset = () => {
    setChoice("last")
    setLiked(false)
  }
  return (
    <figure className="reconstruction moody" aria-labelledby="moody-title">
      <div className="label-row">
        <span className="label">{r.label}</span>
        <PersonalContributionLabel who={r.who} />
      </div>
      <div className="moody__grid">
        <div className="phone-ui__screen">
          <h4 id="moody-title" className="phone-ui__title">
            “{r.word}”
          </h4>
          <fieldset className="moody__options">
            <legend className="visually-hidden">Choose what “{r.word}” means tonight</legend>
            {r.options.map((o) => (
              <label key={o.id} className="moody__option">
                <input type="radio" name="moody" value={o.id} checked={choice === o.id} onChange={() => { setChoice(o.id); setLiked(false) }} />
                <span>
                  <span className="phone-ui__name">{o.name}</span>
                  <span className="phone-ui__meta">{o.hint}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <button type="button" className="text-button" onClick={reset} disabled={choice === "last" && !liked}>
            {r.undo}
          </button>
        </div>
        <div className="phone-ui__screen" aria-live="polite">
          <div className="label">Queue</div>
          {option.queue ? (
            <ul className="phone-ui__list">
              {option.queue.map((s) => (
                <li key={s.title}>
                  <span>
                    <span className="phone-ui__name">{s.title}</span>
                    <span className="phone-ui__meta">{s.artist}</span>
                  </span>
                  {s.title === r.likeTarget && (
                    <button type="button" className="like" aria-pressed={liked} onClick={() => setLiked((v) => !v)}>
                      {liked ? "Liked" : "Like"}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="phone-ui__meta">{r.lighterNote}</p>
          )}
        </div>
        <div className={`phone-ui__screen memory ${liked ? "is-visible" : ""}`} aria-live="polite">
          {liked ? (
            <>
              <div className="label">Keep it · {r.likeTarget}</div>
              <p className="memory__moment">{r.memory.moment}</p>
              <p className="memory__phrase">{r.memory.phrase}</p>
              <div className="memory__photo">{r.memory.photo}</div>
              <dl className="memory__facts">
                <div><dt>Liked</dt><dd>{r.memory.liked}</dd></div>
                <div><dt>Weather</dt><dd>{r.memory.weather}</dd></div>
                <div><dt>Where</dt><dd>{r.memory.where}</dd></div>
              </dl>
              <ul className="tags">
                {r.memory.qualities.map((q) => <li key={q}>{q}</li>)}
              </ul>
              <p className="phone-ui__meta">{r.memory.note}</p>
              <p className="phone-ui__name">▶ {r.memory.replay}</p>
              <p className="caption">{r.memory.disclaimer}</p>
            </>
          ) : (
            <p className="phone-ui__meta">Choose “Darker tonight” and like {r.likeTarget} to see how the Moment is kept.</p>
          )}
        </div>
      </div>
      <FigureDivider />
      <figcaption className="caption">{r.provenance}</figcaption>
    </figure>
  )
}
