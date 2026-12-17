import { ContributionLegend } from "../PersonalContributionLabel"
import { introduction as c, overview as o } from "../../content"
import { DEV, Figure, FigureDivider, LabelRow, Text } from "../primitives"

/**
 * 01 — Introduction, then 02 — Hero & Project Overview as a vertical editorial
 * composition: overview text in a balanced grid, then the screens as a gallery.
 */
export function FirstScreen() {
  return (
    <>
      {/* 01 — Quiet Editorial (Esther's chosen direction, 2026-12-17): one reading
          column at a comfortable measure, with the course metadata as a quiet
          index beside it. Tokens: DialKit "First Screen" (--fs-*). */}
      <section className="section section--intro fs" id={c.section.id} aria-labelledby="introduction-title">
        <div className="container fs__grid">
          <div className="fs__text">
            <p className="fs__eyebrow">
              <span className="section__number">{c.section.number}</span>
              {c.section.title}
            </p>
            <h1 id="introduction-title" className="fs__title">
              {c.title.text}
            </h1>
            <p className="fs__sub">{c.subtitle.text}</p>
            <div className="fs__intro">
              <LabelRow label={c.introduction.label} who={c.introduction.who} as="h3" />
              {c.introduction.paragraphs.map((p, i) => (
                <Text key={i} value={p} />
              ))}
            </div>
          </div>
          <div className="fs__index">
            <dl className="fs__meta">
              {c.meta.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>
                    {m.value}
                    {m.verify && DEV && <span className="verify-inline" title={m.verify}> · verify</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="fs__stats" aria-label="Study at a glance">
              {c.stats.map((s) => (
                <li key={s.label}>
                  <span className="fs__stat">{s.value}</span> {s.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 02 — vertical editorial composition (Esther, 2026-12-17):
          the four overview blocks first, then the prototype screens as a gallery. */}
      <section className="section section--overview overview-v" id={o.section.id} aria-labelledby="overview-title">
        <div className="container">
          {/* The same section header as 03–09 (Esther, 2026-12-17, layout audit). */}
          <header className="section__head">
            <h2 id="overview-title" className="section__title">
              <span className="section__number">{o.section.number}</span>
              <span>{o.section.title}</span>
            </h2>
          </header>
          <ContributionLegend />
          <dl className="overview-v__grid">
            {o.facts.map((f) => (
              <div key={f.label} className="overview-v__item">
                <dt>
                  <LabelRow label={f.label} who={f.who} />
                </dt>
                <dd>
                  {f.lead && <Text value={f.lead} className="facts__lead" />}
                  {f.paragraphs?.map((p, i) => <Text key={i} value={p} />)}
                </dd>
              </div>
            ))}
          </dl>

          <figure className="gallery">
            <ol className="gallery__screens">
              {o.hero.map((h) => (
                <li key={h.asset} className="gallery__item">
                  <Figure id={h.asset} className="device gallery__device" hideCaption />
                  <FigureDivider />
                  <span className="gallery__label">{h.label}</span>
                </li>
              ))}
            </ol>
            <figcaption className="gallery__caption caption">
              Original Moments prototype screens (B08, B10, B14)
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
