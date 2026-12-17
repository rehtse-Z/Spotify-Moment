import { useState } from "react"
import { concept, context, designResponse, fieldwork, introduction, overview, reflection, site, synthesis, turningPoints } from "../content"
import { DEV } from "./primitives"

const SECTIONS = [introduction, overview, context, turningPoints, fieldwork, synthesis, concept, designResponse, reflection]
  .map((s) => s.section)
  .filter((s) => (s.status as string) !== "draft" || DEV)

/** Header with accessible anchor navigation to every section. */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#introduction" className="site-header__name">
          {site.name}
          <span className="site-header__case"> / {site.caseStudy}</span>
        </a>
        <button className="site-header__menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
          Sections
        </button>
        <nav id="site-nav" aria-label="Case study sections" className={`site-nav ${open ? "is-open" : ""}`}>
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} title={s.title}>
              <span className="site-nav__num">{s.number}</span>
              <span className="site-nav__title">{s.title}</span>
            </a>
          ))}
          <a href="/reflection/" className="site-nav__reflection">
            Reflection
          </a>
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="caption">{site.footer}</p>
      </div>
    </footer>
  )
}
