import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "../styles/global.css"
import "../styles/reflection-cover.css"
import { DesignProvider } from "../design/DesignProvider"
import { reflectionPage as c } from "../content"
import { GridOverlay, isPlaceholder } from "../components/primitives"

const countWords = (paragraphs: string[]) =>
  paragraphs
    .filter((p) => !isPlaceholder(p))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length

/**
 * /reflection/ · the DES 481 submission cover (Esther, 2026-12-17).
 * Separate from the nine-section case study. Same Quiet Editorial tokens as the
 * portfolio; prints as one 11 × 17 in portrait page (styles/reflection-cover.css).
 * The reflection body is verbatim from COURSE-REFLECTION.md; do not edit it.
 */
function ReflectionPage() {
  const words = countWords(c.body)
  return (
    <main className="cover">
      <header className="cover__masthead">
        <span className="cover__name">{c.name}</span>
        <span className="cover__course">
          {c.course} · {c.kind}
        </span>
        {/* Top right: straight back to the portfolio (Esther, 2026-12-17). */}
        <a className="cover__back" href="/">
          <span aria-hidden="true">←</span> Back to portfolio
        </a>
      </header>

      <section className="cover__title" aria-labelledby="cover-title">
        <p className="cover__label">{c.projectLabel}</p>
        <h1 id="cover-title">{c.projectTitle}</h1>
        <p className="cover__subtitle">{c.projectSubtitle}</p>
        {/* The portfolio preview image was removed so the reflection reads first
            (Esther, 2026-12-17); the public address stays for the printed cover. */}
        <p className="cover__link">
          <span className="cover__label">{c.portfolioLink.label}</span>
          <a href={c.portfolioLink.publicUrl}>{c.portfolioLink.publicUrl}</a>
        </p>
      </section>

      <section className="cover__lower">
        <article className="cover__reflection" aria-labelledby="reflection-title">
          <h2 id="reflection-title">
            {c.title}
            {import.meta.env.DEV && (
              <span className={`cover__count dev-only ${words > c.maxWords ? "is-over" : ""}`}>
                {words} / {c.maxWords} words · dev only
              </span>
            )}
          </h2>
          {c.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <p className="cover__attribution">{c.aiUse.reflection}</p>
        </article>

        <aside className="cover__ai" aria-labelledby="ai-title">
          <h2 id="ai-title">{c.aiUse.title}</h2>
          {c.aiUse.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </aside>
      </section>

      <footer className="cover__footer">
        <span>
          {c.name} · {c.course.replace(" / ", " · ")}
        </span>
        <span>{c.projectTitle}</span>
      </footer>
    </main>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DesignProvider>
      <ReflectionPage />
      <GridOverlay />
    </DesignProvider>
  </StrictMode>,
)
