import { StrictMode, lazy, Suspense } from "react"
import { createRoot } from "react-dom/client"
import "../styles/global.css"
import { DesignProvider } from "../design/DesignProvider"
import { GridOverlay } from "../components/primitives"
import { SiteFooter, SiteHeader } from "../components/SiteHeader"
import { FirstScreen } from "../components/sections/Introduction"
import { Context } from "../components/sections/Context"
import { TurningPoints } from "../components/sections/TurningPoints"
import { Fieldwork } from "../components/sections/Fieldwork"
import { Synthesis } from "../components/sections/Synthesis"
import { Concept } from "../components/sections/Concept"
import { DesignResponse } from "../components/sections/DesignResponse"
import { Reflection } from "../components/sections/Reflection"

/* ── PROTOTYPE (Phase 03A, dev only) ───────────────────────────────
 * The first-screen variant harness. import.meta.env.DEV is false in
 * production builds, so this branch and the src/proto chunk are removed and
 * the Phase 02 FirstScreen renders. Delete this block with src/proto/. */
const HeroPrototype = import.meta.env.DEV ? lazy(() => import("../proto/hero/HeroPrototype")) : null
/* ── END PROTOTYPE ─────────────────────────────────────────────── */

/** One continuous, vertically scrolling portfolio page. Sections render in reading order. */
function PortfolioPage() {
  return (
    <DesignProvider>
      <SiteHeader />
      <main>
        {HeroPrototype ? (
          <Suspense fallback={<FirstScreen />}>
            <HeroPrototype />
          </Suspense>
        ) : (
          <FirstScreen />
        )}
        <Context />
        <TurningPoints />
        <Fieldwork />
        <Synthesis />
        <Concept />
        <DesignResponse />
        <Reflection />
      </main>
      <SiteFooter />
      <GridOverlay />
    </DesignProvider>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PortfolioPage />
  </StrictMode>,
)
