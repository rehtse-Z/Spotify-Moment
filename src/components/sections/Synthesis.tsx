import { CollapsibleEvidence } from "../CollapsibleEvidence"
import { EditorialBlockquote } from "../EditorialBlockquote"
import { ResearchDiagram } from "../../diagrams"
import { PersonalContributionLabel } from "../PersonalContributionLabel"
import { HorizontalResearchBoard, StickyNote, StickyNoteGroup } from "../StickyNote"
import { codeNote, themeBoardNotes, toplineChallengedNotes, translationGapNote } from "../../content/board-notes"
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react"
import "../../styles/topline.css"
import { synthesis as c } from "../../content"
import { useLayout } from "../../design/DesignProvider"
import { Col, CopyBlock, DEV, Figure, Grid, LabelRow, Section, Text, Who } from "../primitives"

/** 06 — Analysis & Synthesis. */
export function Synthesis() {
  const { cols, textCols } = useLayout()
  const rest = cols - textCols
  const navigation = useRef<AbortController | null>(null)
  useEffect(() => () => navigation.current?.abort(), [])

  // Preserve native anchor history and focus. Some browsers continue smooth
  // fragment navigation even after the user starts scrolling manually.
  function watchNavigation(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    navigation.current?.abort()
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const controller = new AbortController()
    navigation.current = controller
    const options = { signal: controller.signal, passive: true }
    const stop = () => {
      controller.abort()
      window.scrollTo({ top: window.scrollY, behavior: "instant" })
    }
    window.addEventListener("wheel", stop, options)
    window.addEventListener("touchmove", stop, options)
    window.addEventListener("keydown", e => {
      if (["PageUp", "PageDown", "ArrowUp", "ArrowDown", "Home", "End", " ", "Escape"].includes(e.key)) stop()
    }, options)
    document.addEventListener("scrollend", () => controller.abort(), options)
  }

  const targets = ["participants", "eight-categories", "coding-method", "thematic-synthesis", c.topLine.id]
  return (
    <Section meta={c.section}>
      <Grid className="block">
        <Col span={textCols}>
          <CopyBlock block={c.dataOrganization} />
        </Col>
        <Col span={rest}>
          <ol className="pipeline" aria-label="Research process">
            {c.pipeline.steps.map((s, i) => (
              <li key={s.name}>
                <a href={`#${targets[i]}`} onClick={watchNavigation}>
                  <span>{s.name}</span>
                  <Who who={s.who} />
                  <span className="pipeline__arrow" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ol>
        </Col>
      </Grid>

      <Grid className="block">
        <Col span={textCols} id="eight-categories">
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
        <Col span={textCols} id="coding-method">
          <CopyBlock block={c.codingMethod} />
        </Col>
      </Grid>

      <div className="block">
        <LabelRow label={c.codes.label} who={c.codes.who} as="h3" />
        <p className="caption">{c.codes.note}</p>
        <div className="codes">
          {c.codes.items.map((code) => (
            <article key={code.id} className="code">
              <div className="code__definition">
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
              </div>
              <StickyNoteGroup divider caption={`Code ${code.id} · from the Theme 1 board`}>
                <StickyNote layout="full-column" note={codeNote("theme-01", code.id)} />
              </StickyNoteGroup>
            </article>
          ))}
        </div>
      </div>

      <Grid className="block">
        <Col span={textCols} id="thematic-synthesis">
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
              </Col>
            </Grid>
            <HorizontalResearchBoard
              notes={themeBoardNotes[t.id as keyof typeof themeBoardNotes]}
              label={`Theme ${Number(t.id.slice(-2))} board`}
            />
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
            <EditorialBlockquote
              title={translationGapNote.title}
              paragraphs={translationGapNote.body}
              caption={c.analytical.quoteCaption}
            />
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
        <TopLineReport />
        <Figure id={c.topLineTabs.boards} />
      </div>

      <Grid className="block">
        <Col span={textCols} id={c.supporting.id}>
          <CopyBlock block={c.supporting} leadClass="key-finding key-finding--supporting" />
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

/**
 * One finding, identical in every category: optional reference (mono metadata
 * style), title (18px Medium) and description (body size, Regular). A finding
 * with no separate title (Surprised) shows its statement as the title. Sizes are
 * the shared --tl-* tokens; there are no per-category overrides.
 */
function ResearchFinding({ refId, title, text, children }: { refId?: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="tl-finding" id={refId ? `finding-${refId.toLowerCase()}` : undefined}>
      <dt className="tl-finding__title">
        {refId && <span className="indexed__id tl-finding__ref">{refId}</span>}
        {title}
      </dt>
      {text && <dd className="tl-finding__text">{text}</dd>}
      {children && <dd className="tl-finding__evidence">{children}</dd>}
    </div>
  )
}

/** The Challenged board's two team cards, each shown with the finding it supports
 *  (Esther, 2026-12-17). Verbatim text; one caption per card. */
const FINDING_NOTES: Record<string, { note: (typeof toplineChallengedNotes)[number]; caption: string }> = {
  A2: { note: toplineChallengedNotes[0], caption: "Top line report · Challenged board · Assumption 2. Unsigned team card." },
  A3: { note: toplineChallengedNotes[1], caption: "Top line report · Challenged board · Assumption 3. Unsigned team card." },
}

/**
 * Top line report (Esther, 2026-12-17): all three categories at once in one
 * three-column grid (no tabs), then the four design recommendations as a 2 × 2 grid with the most weight.
 * Hierarchy comes from type, scale and space only (DESIGN.md "Top line report").
 */
function TopLineReport() {
  const t = c.topLineTabs
  return (
    <div className="topline">
      <section className="tl-group" aria-labelledby="tl-findings">
        <div className="label-row">
          <h4 className="label" id="tl-findings">Research findings</h4>
          <Who who="TEAM" />
        </div>
        <div className="tl-findings">
          {t.tabs.map((tab) => (
            <div key={tab.id} className="tl-category">
              <h5 className="tl-category__name">{tab.name}</h5>
              <dl className="tl-category__items">
                {tab.items.map((item, i) => (
                  <ResearchFinding key={i} refId={item.ref || undefined} title={item.title || item.text} text={item.title ? item.text : undefined}>
                    {FINDING_NOTES[item.ref] && (
                      <CollapsibleEvidence
                        note={FINDING_NOTES[item.ref].note}
                        caption={FINDING_NOTES[item.ref].caption}
                        label={`Research note for ${item.ref}`}
                      />
                    )}
                  </ResearchFinding>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <p className="caption tl-note">{t.note}</p>
      </section>

      <section className="tl-group" aria-labelledby="tl-recs">
        <div className="label-row">
          <h4 className="label" id="tl-recs">Design recommendations</h4>
          <Who who="TEAM" />
        </div>
        <ol className="tl-recs">
          {t.recommendations.map((r) => (
            <li key={r.id} className="tl-rec">
              <span className="tl-rec__id">{r.id}</span>
              <Text as="span" value={r.text} className="tl-rec__title" />
              <a className="tl-rec__ref" href={r.evidence.href}>{r.evidence.label}</a>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
