/**
 * PROTOTYPE · Phase 03A first screen (Sections 01–02). Development only.
 *
 * Throwaway harness from the emil-prototype workflow. Production never imports
 * this directory: src/pages/portfolio.tsx mounts it behind import.meta.env.DEV
 * with a dynamic import, so the build drops it. Variant 1 is the untouched
 * Phase 02 layout. Delete this folder once a direction is chosen.
 */
import { useLayoutEffect, useRef, useState, useEffect } from "react"
import { FirstScreen } from "../../components/sections/Introduction"
import { FirstScreenPhase02 } from "./Phase02Baseline"
import { SwissEditorial } from "./SwissEditorial"
import { DesignEngineering } from "./DesignEngineering"
import { ResearchArchive } from "./ResearchArchive"
import { QuietEditorial } from "./QuietEditorial"
import "./picker.css"
import "./hero-proto.css"

const VARIANTS = [
  { name: "Phase 02 baseline", render: () => <FirstScreenPhase02 /> },
  { name: "Swiss Editorial", render: () => <SwissEditorial /> },
  { name: "Design Engineering", render: () => <DesignEngineering /> },
  { name: "Research Archive", render: () => <ResearchArchive /> },
  { name: "Quiet Editorial · prototype", render: () => <QuietEditorial /> },
  { name: "Quiet Editorial · current build", render: () => <FirstScreen /> },
]

const initial = () => {
  const v = parseInt(new URLSearchParams(location.search).get("v") ?? "", 10)
  return v >= 1 && v <= VARIANTS.length ? v - 1 : VARIANTS.length - 1
}

export default function HeroPrototype() {
  const [current, setCurrent] = useState(initial)
  const picker = useRef<HTMLElement>(null)
  const highlight = useRef<HTMLSpanElement>(null)
  const items = useRef<(HTMLButtonElement | null)[]>([])

  const select = (i: number) => {
    if (i < 0 || i >= VARIANTS.length) return
    setCurrent(i)
    const url = new URL(location.href)
    url.searchParams.set("v", String(i + 1))
    history.replaceState(null, "", url)
  }

  // Highlight follows the active item; it takes its first position without animating.
  useLayoutEffect(() => {
    const move = () => {
      const el = items.current[current]
      if (!el || !highlight.current) return
      highlight.current.style.width = `${el.offsetWidth}px`
      highlight.current.style.transform = `translateX(${el.offsetLeft}px)`
    }
    move()
    window.addEventListener("resize", move)
    return () => window.removeEventListener("resize", move)
  }, [current])

  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => picker.current?.setAttribute("data-ready", "")))
    return () => cancelAnimationFrame(id)
  }, [])

  // 1–N and ←/→ switch variants. Keys are ignored in form fields, with modifiers,
  // and (project exception) on page widgets that own arrow keys: tabs, sliders, DialKit.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable) return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (t.closest('[role="tab"],[role="slider"],[role="switch"],[role="radio"],[class*="dialkit"]')) return
      const num = parseInt(e.key, 10)
      if (num >= 1 && num <= VARIANTS.length) select(num - 1)
      else if (e.key === "ArrowRight") select((current + 1) % VARIANTS.length)
      else if (e.key === "ArrowLeft") select((current - 1 + VARIANTS.length) % VARIANTS.length)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [current])

  return (
    <>
      {/* Instant swap, keyed re-mount. */}
      <div key={current} data-proto-variant={current + 1}>
        {VARIANTS[current].render()}
      </div>
      <nav className="proto-picker" aria-label="Prototype variants" ref={picker}>
        <span className="proto-picker-highlight" aria-hidden="true" ref={highlight} />
        {VARIANTS.map((v, i) => (
          <button
            key={v.name}
            ref={(el) => {
              items.current[i] = el
            }}
            type="button"
            className="proto-picker-item"
            data-active={i === current ? "" : undefined}
            aria-current={i === current ? "true" : undefined}
            onClick={() => select(i)}
          >
            {v.name}
          </button>
        ))}
      </nav>
    </>
  )
}
