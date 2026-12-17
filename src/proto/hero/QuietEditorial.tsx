/**
 * Variant D · Quiet Editorial — axis: small-scale restraint (Esther's preferred
 * direction, 2026-12-17: Paco / Rauno / Emil first, Linear for organisation).
 * One reading column at a comfortable measure, a compact title, metadata as a
 * quiet two-column index, and the original screens at modest size beside it.
 * Type carries the hierarchy; no boxes, no green. Copy from src/content.
 */
import type { CSSProperties } from "react"
import { useDialKit } from "dialkit"
import "@fontsource-variable/geist"
import { introduction as c, overview as o } from "../../content"
import { Figure, Text, Who } from "../../components/primitives"

export function QuietEditorial() {
  const k = useDialKit(
    "Proto D · Quiet Editorial",
    {
      titleSize: [40, 28, 64, 1],
      titleLeading: [1.12, 0.95, 1.4, 0.01],
      titleTracking: [-0.025, -0.06, 0.02, 0.005],
      subtitleSize: [20, 15, 28, 0.5],
      bodySize: [16, 13, 20, 0.5],
      bodyLeading: [1.6, 1.2, 1.9, 0.05],
      metaSize: [13, 11, 16, 0.5],
      measure: [520, 420, 720, 10],
      columnGap: [72, 32, 200, 1],
      deviceHeight: [480, 320, 700, 1],
      deviceGap: [20, 0, 48, 1],
      topSpace: [72, 16, 160, 1],
      blockGap: [32, 12, 72, 1],
    },
    { id: "proto-d-quiet-editorial", persist: true },
  )
  const vars = {
    "--d-title": `${k.titleSize}px`,
    "--d-title-lh": k.titleLeading,
    "--d-title-ls": `${k.titleTracking}em`,
    "--d-sub": `${k.subtitleSize}px`,
    "--d-body": `${k.bodySize}px`,
    "--d-body-lh": k.bodyLeading,
    "--d-meta": `${k.metaSize}px`,
    "--d-measure": `${k.measure}px`,
    "--d-col-gap": `${k.columnGap}px`,
    "--device-height": `${k.deviceHeight}px`,
    "--d-device-gap": `${k.deviceGap}px`,
    "--d-top": `${k.topSpace}px`,
    "--d-gap": `${k.blockGap}px`,
  } as CSSProperties

  return (
    <div className="pd" style={vars}>
      <div className="container pd-first">
        <section id={c.section.id} aria-labelledby="introduction-title" className="pd-text">
          <p className="pd-eyebrow">
            <span className="pd-num">{c.section.number}</span>
            {c.section.title}
          </p>
          <h1 id="introduction-title" className="pd-title">
            {c.title.text} <Who who={c.title.who} />
          </h1>
          <p className="pd-sub">
            {c.subtitle.text} <Who who={c.subtitle.who} />
          </p>

          <div className="pd-intro">
            <h2 className="pd-key">
              {c.introduction.label} <Who who={c.introduction.who} />
            </h2>
            {c.introduction.paragraphs.map((p, i) => (
              <Text key={i} value={p} />
            ))}
          </div>

          <dl className="pd-meta">
            {c.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="pd-stats" aria-label="Study at a glance">
            {c.stats.map((s) => (
              <li key={s.label}>
                <span className="pd-stat">{s.value}</span> {s.label} <Who who={s.who} />
              </li>
            ))}
          </ul>
        </section>

        <section id={o.section.id} aria-labelledby="overview-title" className="pd-visual">
          <h2 id="overview-title" className="visually-hidden">
            {o.section.number} {o.section.title}
          </h2>
          <ol className="pd-devices">
            {o.hero.map((h) => (
              <li key={h.asset}>
                <Figure id={h.asset} className="device" hideCaption />
                <span className="pd-cap">{h.label}</span>
              </li>
            ))}
          </ol>
          <p className="pd-visual-cap">
            Original Moments prototype screens · B08 · B10 · B14 <Who who="TEAM" />
          </p>
        </section>
      </div>

      <div className="container">
        <div className="pd-overview">
          <p className="pd-eyebrow">
            <span className="pd-num">{o.section.number}</span>
            {o.section.title}
          </p>
          <dl className="pd-facts">
            {o.facts.map((f) => (
              <div key={f.label}>
                <dt className="pd-key">
                  {f.label} <Who who={f.who} />
                </dt>
                <dd>
                  {f.lead && <Text value={f.lead} className="pd-fact-lead" />}
                  {f.paragraphs?.map((p, i) => <Text key={i} value={p} />)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
