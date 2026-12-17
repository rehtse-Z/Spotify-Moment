import { ResearchDiagram } from "../../diagrams"
import { PersonalContributionLabel } from "../PersonalContributionLabel"
import { StickyNote, StickyNoteGroup } from "../StickyNote"
import { codeNote, themeBoardNotes, toplineChallengedNotes, translationGapNote } from "../../content/board-notes"
import { useState } from "react"
import { synthesis as c } from "../../content"
import { useLayout } from "../../design/DesignProvider"
import { Col, CopyBlock, DEV, Figure, Grid, LabelRow, Section, Text, Who } from "../primitives"

/** 06 — Analysis & Synthesis. */
export function Synthesis() {
  const { cols, textCols } = useLayout()
  const rest = cols - textCols
  return (
    <Section meta={c.section}>
      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.dataOrganization} />
        </Col>
        <Col span={rest}>
          <ol className="pipeline" aria-label="Research process">
            {c.pipeline.steps.map((s) => (
              <li key={s.name}>
                <span>{s.name}</span>
                <Who who={s.who} />
              </li>
            ))}
          </ol>
        </Col>
      </Grid>
      <ResearchDiagram id={c.pipeline.diagram} fallback={() => <Figure id={c.pipeline.diagram} className="diagram block" zoom />} />

      <Grid className="block">
        <Col span={textCols}>
          <LabelRow label={c.categories.label} who={c.categories.who} as="h3" />
          <ol className="categories">
            {c.categories.items.map((cat) => (
              <li key={cat}>{cat}</li>
            ))}
          </ol>
          <p className="caption">{c.categories.note}</p>
        </Col>
        <Col span={rest}>
          <Figure id={c.categories.boards} />
        </Col>
      </Grid>

      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.codingMethod} />
        </Col>
      </Grid>

      <div className="block">
        <LabelRow label={c.codes.label} who={c.codes.who} as="h3" />
        <p className="caption">{c.codes.note}</p>
        <div className="codes">
          {c.codes.items.map((code) => (
            <article key={code.id} className="code">
              <h4 className="code__name">
                <span className="code__id">Code {code.id}</span> {code.name}
              </h4>
              <p className="code__gist">{code.gist}</p>
              <dl>
                <dt className="label">Inclusion</dt>
                <dd>{code.inclusion}</dd>
                <dt className="label">Exclusion</dt>
                <dd>{code.exclusion}</dd>
              </dl>
              <StickyNoteGroup caption={`Code ${code.id} · from the Theme 1 board`}>
                <StickyNote note={codeNote("theme-01", code.id)} />
              </StickyNoteGroup>
            </article>
          ))}
        </div>
      </div>

      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.thematicSynthesis} />
        </Col>
        <Col span={rest}>
          <ResearchDiagram id={c.themeStructure} fallback={() => <Figure id={c.themeStructure} className="diagram" zoom />} />
        </Col>
      </Grid>

      <div className="themes block">
        {c.themes.map((t) => (
          <article key={t.id} id={t.id} className="theme">
            <div className="label-row">
              <span className="label">{t.number}</span>
              <PersonalContributionLabel who={t.who} />
            </div>
            <h3 className="key-finding">{t.title}</h3>
            <Grid>
              <Col span={textCols}>
                {t.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <p className="implication">
                  <span className="label">Design implication</span>
                  {t.implication}
                </p>
              </Col>
              <Col span={rest} className="theme__evidence">
                <div className="label">Codes</div>
                <ul className="tags">
                  {t.codes.map((code) => (
                    <li key={code}>{code}</li>
                  ))}
                </ul>
                {"codesNote" in t && t.codesNote && <p className="caption">{t.codesNote}</p>}
                <div className="label">Evidence</div>
                <ul className="evidence-list">
                  {t.evidence.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                {t.quote && (t.quote.permissionCleared || DEV) && (
                  <figure className="quote-block">
                    {import.meta.env.DEV && !t.quote.permissionCleared && <p className="verify-inline">Dev only · quote needs permission and anonymization before publishing</p>}
                    <blockquote className="quote">“{t.quote.text}”</blockquote>
                    <figcaption className="caption">Anonymous participant · quoted from the original Theme 1 board</figcaption>
                  </figure>
                )}
                {t.openQuestion && <p className="caption">Open question: {t.openQuestion}</p>}
              </Col>
            </Grid>
            <StickyNoteGroup caption={`Theme ${Number(t.id.slice(-2))} board · framing note and codes. Participant notes and quotes on the original board are not shown.`}>
              {themeBoardNotes[t.id as keyof typeof themeBoardNotes].map((n, i) => (
                <StickyNote key={i} note={n} />
              ))}
            </StickyNoteGroup>
            {t.diagram && <ResearchDiagram id={t.diagram} fallback={() => <Figure id={t.diagram!} className="diagram" zoom />} />}
          </article>
        ))}
        <Figure id={c.themeBoards} />
      </div>

      <div className="block" id={c.analytical.id}>
        <Grid>
          <Col span={textCols}>
            <CopyBlock block={c.analytical} leadClass="key-finding" />
          </Col>
          <Col span={rest}>
            <StickyNoteGroup caption="Synthesis board · written by me during synthesis">
              <StickyNote note={translationGapNote} />
            </StickyNoteGroup>
            <p className="caption">{c.analytical.stickyNote}</p>
          </Col>
        </Grid>
        <ResearchDiagram id={c.analytical.diagram} fallback={() => <Figure id={c.analytical.diagram} className="diagram" zoom />} />
      </div>

      <div className="block" id={c.topLine.id}>
        <Grid>
          <Col span={textCols}>
            <CopyBlock block={c.topLine} />
          </Col>
        </Grid>
        <TopLineTabs />
        <StickyNoteGroup caption="Top line report · Challenged board · Assumptions 2 and 3. Unsigned team cards.">
              {toplineChallengedNotes.map((n, i) => (
                <StickyNote key={i} note={n} />
              ))}
            </StickyNoteGroup>
        <Figure id={c.topLineTabs.boards} />
      </div>

      <Grid className="block">
        <Col span={textCols} id={c.supporting.id}>
          <CopyBlock block={c.supporting} leadClass="key-finding" />
        </Col>
        <Col span={rest}>
          <div className="label">Supporting research directions (not a fourth core theme)</div>
          <ul className="evidence-list">
            {c.supporting.directions.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </Col>
      </Grid>
    </Section>
  )
}

/** Confirmed / Challenged / Surprised as accessible tabs (arrow keys move between tabs). */
function TopLineTabs() {
  const t = c.topLineTabs
  const [active, setActive] = useState(t.tabs[0].id)
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + t.tabs.length) % t.tabs.length
    setActive(t.tabs[next].id)
    document.getElementById(`tab-${t.tabs[next].id}`)?.focus()
  }
  return (
    <div className="topline">
      <div className="label-row">
        <div role="tablist" aria-label="Top line report" className="tabs">
          {t.tabs.map((tab, i) => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={active === tab.id}
              aria-controls={`panel-${tab.id}`}
              tabIndex={active === tab.id ? 0 : -1}
              onClick={() => setActive(tab.id)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {tab.name}
            </button>
          ))}
        </div>
        <Who who="TEAM" />
      </div>
      {t.tabs.map((tab) => (
        <div key={tab.id} id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} hidden={active !== tab.id} className="tabpanel">
          <dl className="indexed">
            {tab.items.map((item, i) => (
              <div key={i}>
                {item.ref && (
                  <dt>
                    <span className="indexed__id">{item.ref}</span> {item.title}
                  </dt>
                )}
                <dd className={item.ref ? "" : "key-finding"}>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <p className="caption">{t.note}</p>
      <div className="topline__open">
        <div className="label">Open questions</div>
        <ul className="evidence-list">
          {t.openQuestions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </div>
      <div className="label-row">
        <h4 className="label">Design recommendations</h4>
        <Who who="TEAM" />
      </div>
      <ol className="recommendations">
        {t.recommendations.map((r) => (
          <li key={r.id}>
            <span className="indexed__id">{r.id}</span>
            <Text as="span" value={r.text} />
          </li>
        ))}
      </ol>
    </div>
  )
}
