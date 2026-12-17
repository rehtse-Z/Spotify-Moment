import "../styles/toc.css"
import { ContentsMenu, SectionToc, useTocNavigation } from "./SectionToc"
import { concept, context, designResponse, fieldwork, introduction, overview, reflection, site, synthesis, turningPoints } from "../content"
import { DEV } from "./primitives"

const SECTIONS = [introduction, overview, context, turningPoints, fieldwork, synthesis, concept, designResponse, reflection]
  .map((s) => s.section)
  .filter((s) => (s.status as string) !== "draft" || DEV)

/**
 * Header: project identity on the left, Reflection on the right. Section
 * navigation is the floating table of contents (SectionToc); on small and touch
 * screens a "Contents" control sits in the header instead.
 */
export function SiteHeader() {
  const navigation = useTocNavigation(SECTIONS)
  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#introduction" className="site-header__name">
            {site.name}
            <span className="site-header__case"> / {site.caseStudy}</span>
          </a>
          <div className="site-header__end">
            <ContentsMenu sections={SECTIONS} {...navigation} />
            <a href="/reflection/" className="site-header__reflection">
              Reflection
            </a>
          </div>
        </div>
      </header>
      <SectionToc sections={SECTIONS} {...navigation} />
    </>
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
