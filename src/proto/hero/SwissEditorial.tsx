/**
 * Variant A · Swiss Editorial — axis: type as the image.
 * The title is set at poster scale across the full grid; everything else hangs
 * from one baseline below it in two blocks (text left, original screens right).
 * Hairline rules, no boxes. Copy and screens come from src/content unchanged.
 */
import type { CSSProperties } from "react"
import { useDialKit } from "dialkit"
import "@fontsource-variable/schibsted-grotesk"
import { introduction as c, overview as o } from "../../content"
import { Figure, Text, Who } from "../../components/primitives"

export function SwissEditorial() {
  const k = useDialKit(
    "Proto A · Swiss Editorial",
    {
      titleSize: [96, 56, 144, 1],
      titleLeading: [0.94, 0.82, 1.2, 0.01],
      titleTracking: [-0.045, -0.09, 0.02, 0.005],
      subtitleSize: [26, 16, 40, 1],
      bodySize: [17, 14, 22, 0.5],
      bodyLeading: [1.5, 1.2, 1.9, 0.05],
      textCols: [6, 4, 8, 1],
      deviceHeight: [372, 240, 560, 1],
      deviceGap: [16, 0, 48, 1],
      topSpace: [28, 0, 120, 1],
      titleGap: [36, 8, 120, 1],
      blockGap: [24, 8, 64, 1],
    },
    { id: "proto-a-swiss", persist: true },
  )
  const vars = {
    "--a-title": `${k.titleSize}px`,
    "--a-title-lh": k.titleLeading,
    "--a-title-ls": `${k.titleTracking}em`,
    "--a-sub": `${k.subtitleSize}px`,
    "--a-body": `${k.bodySize}px`,
    "--a-body-lh": k.bodyLeading,
    "--a-text-cols": Math.round(k.textCols),
    "--device-height": `${k.deviceHeight}px`,
    "--a-device-gap": `${k.deviceGap}px`,
    "--a-top": `${k.topSpace}px`,
    "--a-title-gap": `${k.titleGap}px`,
    "--a-gap": `${k.blockGap}px`,
  } as CSSProperties

  return (
    <div className="pa" style={vars}>
      <section id={c.section.id} aria-labelledby="introduction-title" className="pa-first">
        <div className="container">
          <div className="pa-runhead">
            <span>
              <span className="pa-num">{c.section.number}</span> {c.section.title}
            </span>
            <span>
              <span className="pa-num">{o.section.number}</span> {o.section.title}
            </span>
          </div>

          <h1 id="introduction-title" className="pa-title">
            {c.title.text} <Who who={c.title.who} />
          </h1>

          <div className="pa-body">
            <div className="pa-text">
              <p className="pa-sub">
            {c.subtitle.text} <Who who={c.subtitle.who} />
          </p>

              <div className="pa-intro">
                <div className="pa-label-row">
                  <h2 className="pa-label">{c.introduction.label}</h2>
                  <Who who={c.introduction.who} />
                </div>
                {c.introduction.paragraphs.map((p, i) => (
                  <Text key={i} value={p} />
                ))}
              </div>

              <dl className="pa-meta">
                {c.meta.map((m) => (
                  <div key={m.label}>
                    <dt className="pa-label">{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="pa-stats" aria-label="Study at a glance">
                {c.stats.map((s) => (
                  <li key={s.label}>
                    <span className="pa-stat">{s.value}</span>
                    <span className="pa-stat-label">{s.label}</span>
                    <Who who={s.who} />
                  </li>
                ))}
              </ul>
            </div>

            <section id={o.section.id} aria-labelledby="overview-title" className="pa-visual">
              <h2 id="overview-title" className="visually-hidden">
                {o.section.number} {o.section.title}
              </h2>
              <ol className="pa-devices">
                {o.hero.map((h) => (
                  <li key={h.asset}>
                    <span className="pa-device-label">{h.label}</span>
                    <Figure id={h.asset} className="device" hideCaption />
                  </li>
                ))}
              </ol>
              <div className="pa-visual-cap">
                <span className="pa-label">Original Moments prototype screens · B08 · B10 · B14</span>
                <Who who="TEAM" />
              </div>
            </section>
          </div>
        </div>
      </section>

      <div className="container">
        <dl className="pa-facts">
          {o.facts.map((f) => (
            <div key={f.label}>
              <dt className="pa-label-row">
                <span className="pa-label">{f.label}</span>
                <Who who={f.who} />
              </dt>
              <dd>
                {f.lead && <Text value={f.lead} className="pa-fact-lead" />}
                {f.paragraphs?.map((p, i) => <Text key={i} value={p} />)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
