/**
 * Variant B · Design Engineering — axis: split composition, product-forward.
 * Narrative and a key–value spec sheet on the left; the original Moments flow
 * staged at near-real size on the right, numbered as three steps.
 * One neutral stage surface, no shadows. Copy and screens from src/content.
 */
import type { CSSProperties } from "react"
import { useDialKit } from "dialkit"
import "@fontsource-variable/geist"
import { introduction as c, overview as o } from "../../content"
import { Figure, Text, Who } from "../../components/primitives"

export function DesignEngineering() {
  const k = useDialKit(
    "Proto B · Design Engineering",
    {
      titleSize: [54, 36, 88, 1],
      titleLeading: [1.04, 0.9, 1.3, 0.01],
      titleTracking: [-0.035, -0.08, 0.02, 0.005],
      subtitleSize: [20, 15, 30, 0.5],
      bodySize: [16, 13, 20, 0.5],
      bodyLeading: [1.55, 1.2, 1.9, 0.05],
      leftCols: [5, 4, 7, 1],
      deviceHeight: [500, 320, 680, 1],
      deviceGap: [20, 0, 64, 1],
      stagePadding: [32, 16, 96, 1],
      stageRadius: [12, 0, 32, 1],
      stageTone: { type: "color", default: "#f4f4f3", allowGradient: false },
      topSpace: [32, 0, 96, 1],
      blockGap: [28, 8, 64, 1],
    },
    { id: "proto-b-design-engineering", persist: true },
  )
  const vars = {
    "--b-title": `${k.titleSize}px`,
    "--b-title-lh": k.titleLeading,
    "--b-title-ls": `${k.titleTracking}em`,
    "--b-sub": `${k.subtitleSize}px`,
    "--b-body": `${k.bodySize}px`,
    "--b-body-lh": k.bodyLeading,
    "--b-left": Math.round(k.leftCols),
    "--device-height": `${k.deviceHeight}px`,
    "--b-device-gap": `${k.deviceGap}px`,
    "--b-stage-pad": `${k.stagePadding}px`,
    "--b-stage-radius": `${k.stageRadius}px`,
    "--b-stage": k.stageTone,
    "--b-top": `${k.topSpace}px`,
    "--b-gap": `${k.blockGap}px`,
  } as CSSProperties

  return (
    <div className="pb" style={vars}>
      <div className="container pb-first">
        <section id={c.section.id} aria-labelledby="introduction-title" className="pb-left">
          <div className="pb-eyebrow">
            <span className="pb-num">{c.section.number}</span> {c.section.title}
          </div>
          <h1 id="introduction-title" className="pb-title">
            {c.title.text} <Who who={c.title.who} />
          </h1>
          <p className="pb-sub">
            {c.subtitle.text} <Who who={c.subtitle.who} />
          </p>

          <div className="pb-intro">
            <div className="pb-key-row">
              <h2 className="pb-key">{c.introduction.label}</h2>
              <Who who={c.introduction.who} />
            </div>
            {c.introduction.paragraphs.map((p, i) => (
              <Text key={i} value={p} />
            ))}
          </div>

          <dl className="pb-spec">
            {c.meta.map((m) => (
              <div key={m.label}>
                <dt className="pb-key">{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="pb-stats" aria-label="Study at a glance">
            {c.stats.map((s) => (
              <li key={s.label}>
                <span className="pb-stat">{s.value}</span>
                <span className="pb-stat-label">{s.label}</span>
                <Who who={s.who} />
              </li>
            ))}
          </ul>
        </section>

        <section id={o.section.id} aria-labelledby="overview-title" className="pb-stage">
          <div className="pb-stage-bar">
            <h2 id="overview-title" className="pb-eyebrow">
              <span className="pb-num">{o.section.number}</span> {o.section.title}
            </h2>
            <Who who="TEAM" />
          </div>
          <ol className="pb-devices">
            {o.hero.map((h, i) => (
              <li key={h.asset}>
                <Figure id={h.asset} className="device" hideCaption />
                <span className="pb-step">
                  <span className="pb-num">{String(i + 1).padStart(2, "0")}</span> {h.label}
                </span>
              </li>
            ))}
          </ol>
          <p className="pb-stage-cap">Original Moments prototype screens · B08 · B10 · B14</p>
        </section>
      </div>

      <div className="container">
        <dl className="pb-facts">
          {o.facts.map((f) => (
            <div key={f.label}>
              <dt className="pb-key-row">
                <span className="pb-key">{f.label}</span>
                <Who who={f.who} />
              </dt>
              <dd>
                {f.lead && <Text value={f.lead} className="pb-fact-lead" />}
                {f.paragraphs?.map((p, i) => <Text key={i} value={p} />)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
