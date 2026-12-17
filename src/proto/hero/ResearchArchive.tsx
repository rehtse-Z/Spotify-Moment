/**
 * Variant C · Research Archive — axis: the case study as a catalogued record.
 * A fixed index column holds every fact as a numbered field; the record itself
 * is set in a text serif with the original screens as numbered plates.
 * Copy and screens from src/content unchanged.
 */
import type { CSSProperties } from "react"
import { useDialKit } from "dialkit"
import "@fontsource-variable/newsreader"
import "@fontsource-variable/newsreader/wght-italic.css"
import { introduction as c, overview as o } from "../../content"
import { Figure, Text, Who } from "../../components/primitives"

const pad = (n: number) => String(n).padStart(2, "0")

export function ResearchArchive() {
  const k = useDialKit(
    "Proto C · Research Archive",
    {
      titleSize: [68, 44, 120, 1],
      titleLeading: [1.02, 0.9, 1.3, 0.01],
      titleTracking: [-0.02, -0.06, 0.02, 0.005],
      subtitleSize: [26, 16, 40, 0.5],
      bodySize: [18, 15, 24, 0.5],
      bodyLeading: [1.5, 1.2, 1.9, 0.05],
      indexCols: [3, 2, 4, 1],
      textCols: [5, 4, 7, 1],
      plateHeight: [330, 220, 520, 1],
      plateGap: [14, 0, 48, 1],
      topSpace: [28, 0, 120, 1],
      blockGap: [28, 8, 72, 1],
    },
    { id: "proto-c-research-archive", persist: true },
  )
  const vars = {
    "--c-title": `${k.titleSize}px`,
    "--c-title-lh": k.titleLeading,
    "--c-title-ls": `${k.titleTracking}em`,
    "--c-sub": `${k.subtitleSize}px`,
    "--c-body": `${k.bodySize}px`,
    "--c-body-lh": k.bodyLeading,
    "--c-index": Math.round(k.indexCols),
    "--c-text": Math.round(k.textCols),
    "--device-height": `${k.plateHeight}px`,
    "--c-plate-gap": `${k.plateGap}px`,
    "--c-top": `${k.topSpace}px`,
    "--c-gap": `${k.blockGap}px`,
  } as CSSProperties

  let field = 0
  return (
    <div className="pc" style={vars}>
      <div className="container">
        <div className="pc-record">
          <span>
            <span className="pc-num">{c.section.number}</span> {c.section.title}
          </span>
          <span>
            <span className="pc-num">{o.section.number}</span> {o.section.title}
          </span>
        </div>

        <div className="pc-grid">
          <aside className="pc-index" aria-label="Project record">
            <dl>
              {c.meta.map((m) => (
                <div key={m.label}>
                  <dt>
                    <span className="pc-num">{pad(++field)}</span> {m.label}
                  </dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
              {c.stats.map((s) => (
                <div key={s.label} className="pc-index-stat">
                  <dt>
                    <span className="pc-num">{pad(++field)}</span> {s.label}
                  </dt>
                  <dd>
                    <span className="pc-stat">{s.value}</span>
                    <Who who={s.who} />
                  </dd>
                </div>
              ))}
            </dl>
          </aside>

          <section id={c.section.id} aria-labelledby="introduction-title" className="pc-main">
            <h1 id="introduction-title" className="pc-title">
            {c.title.text} <Who who={c.title.who} />
          </h1>
            <p className="pc-sub">
            {c.subtitle.text} <Who who={c.subtitle.who} />
          </p>

            <div className="pc-split">
              <div className="pc-intro">
                <div className="pc-key-row">
                  <h2 className="pc-key">{c.introduction.label}</h2>
                  <Who who={c.introduction.who} />
                </div>
                {c.introduction.paragraphs.map((p, i) => (
                  <Text key={i} value={p} />
                ))}
              </div>

              <section id={o.section.id} aria-labelledby="overview-title" className="pc-plates">
                <h2 id="overview-title" className="visually-hidden">
                  {o.section.number} {o.section.title}
                </h2>
                <ol>
                  {o.hero.map((h, i) => (
                    <li key={h.asset}>
                      <Figure id={h.asset} className="device" hideCaption />
                      <span className="pc-plate-cap">
                        <span className="pc-num">{pad(i + 1)}</span> {h.label}
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="pc-key-row pc-plates-cap">
                  <span className="pc-key">Original Moments prototype screens · B08 · B10 · B14</span>
                  <Who who="TEAM" />
                </div>
              </section>
            </div>
          </section>
        </div>

        <dl className="pc-facts">
          {o.facts.map((f, i) => (
            <div key={f.label}>
              <dt className="pc-key-row">
                <span className="pc-key">
                  <span className="pc-num">{o.section.number}.{i + 1}</span> {f.label}
                </span>
                <Who who={f.who} />
              </dt>
              <dd>
                {f.lead && <Text value={f.lead} className="pc-fact-lead" />}
                {f.paragraphs?.map((p, i) => <Text key={i} value={p} />)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
