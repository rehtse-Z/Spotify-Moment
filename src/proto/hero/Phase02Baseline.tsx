/** PROTOTYPE · frozen copy of the Phase 02 first screen (baseline, v1). Dev only. */
import { introduction as c, overview as o } from "../../content"
import { useLayout } from "../../design/DesignProvider"
import { Col, CopyBlock, DEV, Figure, Grid, LabelRow, Text, Who } from "../../components/primitives"

/**
 * 01 — Introduction and 02 — Hero & Project Overview share the first screen,
 * so title, outcome, hero screens and facts are visible within ~900px on desktop.
 */
export function FirstScreenPhase02() {
  const { heroCols, factsCols, heroPosition, cols, textCols } = useLayout()
  const stacked = heroPosition === "top"
  return (
    <>
      <section className="section section--intro" id={c.section.id} aria-labelledby="introduction-title">
        <div className="container">
          <div className="intro__meta caption">
            <span className="section__number">{c.section.number}</span>
            <span>{c.section.title}</span>
          </div>
          <div className="intro__title-row">
            <h1 id="introduction-title" className="display">
              {c.title.text}
            </h1>
            <Who who={c.title.who} />
          </div>
          <div className="intro__subtitle-row">
            <Text value={c.subtitle.text} className="intro__subtitle" />
            <Who who={c.subtitle.who} />
          </div>
          <Grid className="intro__body">
            <Col span={textCols}>
              <CopyBlock block={c.introduction} />
            </Col>
            <Col span={cols - textCols} className="intro__facts">
              <dl className="meta-list">
                {c.meta.map((m) => (
                  <div key={m.label}>
                    <dt className="label">{m.label}</dt>
                    <dd>
                      {m.value}
                      {m.verify && DEV && <span className="verify-inline" title={m.verify}> · verify</span>}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="stats stats--compact" aria-label="Study at a glance">
                {c.stats.map((s) => (
                  <li key={s.label}>
                    <span className="stats__value">{s.value}</span>
                    <span className="stats__label">{s.label}</span>
                    <Who who={s.who} />
                  </li>
                ))}
              </ul>
            </Col>
          </Grid>
        </div>
      </section>

      <section className="section section--overview" id={o.section.id} aria-labelledby="overview-title">
        <div className="container">
          <h2 id="overview-title" className="visually-hidden">
            {o.section.number} {o.section.title}
          </h2>
          <Grid className={`overview__body hero--${heroPosition}`}>
            <Col span={stacked ? cols : heroCols} className="overview__hero">
              <div className="label-row overview__hero-label">
                <span className="caption">
                  <span className="section__number">{o.section.number}</span> {o.section.title}
                </span>
                <Who who="TEAM" />
              </div>
              <ol className="hero-devices">
                {o.hero.map((h) => (
                  <li key={h.asset}>
                    <span className="hero-devices__label">{h.label}</span>
                    <Figure id={h.asset} className="device" hideCaption />
                  </li>
                ))}
              </ol>
              <p className="caption">Original Moments prototype screens (B08, B10, B14) · Team work</p>
            </Col>
            <Col span={stacked ? cols : factsCols} className="overview__facts">
              <dl className={`facts ${stacked ? "facts--row" : ""}`}>
                {o.facts.map((f) => (
                  <div key={f.label} className="facts__item">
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
            </Col>
          </Grid>
        </div>
      </section>
    </>
  )
}
