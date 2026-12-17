/**
 * Floating editorial table of contents (Esther, 2026-12-17; DESIGN.md "Table of contents").
 *
 * Desktop with a pointer: nine quiet dots fixed at the left edge, vertically centred.
 * Hover or keyboard focus reveals "01 — Introduction" labels beside the dots; a pin
 * keeps them open. Touch devices and screens up to 1024px get a compact "Contents"
 * control in the header instead. A scroll spy (IntersectionObserver) keeps the
 * active section current; a click scrolls smoothly and holds the target as active
 * until the scroll ends, so programmatic scrolling never flickers through sections.
 * Fixed position only: the main content never moves or resizes.
 */
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react"
import { useTocControls } from "../design/controls"

export type TocSection = { id: string; number: string; title: string }

const PIN_KEY = "toc-pinned"
const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

/** Active section from the DOM: the last one whose top has passed the reading line. */
function useScrollSpy(sections: TocSection[]) {
  const [active, setActive] = useState(sections[0]?.id ?? "")
  const lock = useRef<string | null>(null)
  const clearScrollHold = useRef<(() => void) | null>(null)

  const compute = useCallback(() => {
    if (lock.current) return
    const header = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 64
    const line = header + window.innerHeight * 0.3
    let current = sections[0]?.id ?? ""
    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el && el.getBoundingClientRect().top <= line) current = s.id
    }
    // At the very bottom the last section is current, however short it is.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections[sections.length - 1]?.id ?? current
    setActive(current)
  }, [sections])

  // IntersectionObserver on a one-pixel reading line (header + 30% of the viewport):
  // it fires whenever any section crosses the line, however tall the section is.
  // The page end is observed too, so a short last section still becomes current.
  useEffect(() => {
    let io: IntersectionObserver | null = null
    const observe = () => {
      io?.disconnect()
      const header = document.querySelector(".site-header")?.getBoundingClientRect().height ?? 64
      const line = Math.round(header + window.innerHeight * 0.3)
      io = new IntersectionObserver(compute, { rootMargin: `-${line}px 0px -${Math.max(0, window.innerHeight - line - 1)}px 0px` })
      sections.forEach((s) => {
        const el = document.getElementById(s.id)
        if (el) io!.observe(el)
      })
      const end = document.querySelector(".site-footer")
      if (end) io.observe(end)
      compute()
    }
    observe()
    const end = document.querySelector(".site-footer")
    const bottom = new IntersectionObserver(compute, { threshold: [0, 1] })
    if (end) bottom.observe(end)
    window.addEventListener("resize", observe)
    return () => {
      io?.disconnect()
      bottom.disconnect()
      window.removeEventListener("resize", observe)
    }
  }, [sections, compute])

  useEffect(() => () => clearScrollHold.current?.(), [])

  /** Hold `id` as active while a programmatic scroll runs, then resume spying. */
  const holdUntilScrollEnds = useCallback(
    (id: string) => {
      clearScrollHold.current?.()
      lock.current = id
      setActive(id)
      let timer = 0
      const cleanup = () => {
        window.clearTimeout(timer)
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("scrollend", release)
        clearScrollHold.current = null
        lock.current = null
      }
      const release = () => {
        cleanup()
        compute()
      }
      // scrollend where supported; otherwise 140ms without a scroll event.
      const onScroll = () => {
        window.clearTimeout(timer)
        timer = window.setTimeout(release, 140)
      }
      clearScrollHold.current = cleanup
      window.addEventListener("scroll", onScroll, { passive: true })
      window.addEventListener("scrollend", release, { once: true })
      timer = window.setTimeout(release, 1200)
    },
    [compute],
  )
  return { active, holdUntilScrollEnds }
}

function useGoTo(holdUntilScrollEnds: (id: string) => void) {
  return useCallback(
    (e: MouseEvent<HTMLAnchorElement>, id: string, after?: () => void) => {
      const el = document.getElementById(id)
      if (!el || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
      e.preventDefault()
      after?.()
      holdUntilScrollEnds(id)
      // Sections carry scroll-margin-top for the fixed header.
      el.scrollIntoView({ behavior: reducedMotion() ? "instant" : "smooth", block: "start" })
      history.replaceState(null, "", `#${id}`)
      // Keyboard and assistive technology activations transfer the reading focus.
      if (e.detail === 0) {
        const heading = el.querySelector<HTMLElement>("h2") ?? el
        heading.setAttribute("tabindex", "-1")
        heading.setAttribute("data-toc-destination", "")
        heading.focus({ preventScroll: true })
      }
    },
    [holdUntilScrollEnds],
  )
}

export function useTocNavigation(sections: TocSection[]) {
  const { active, holdUntilScrollEnds } = useScrollSpy(sections)
  const goTo = useGoTo(holdUntilScrollEnds)
  return { active, goTo }
}

type TocProps = ReturnType<typeof useTocNavigation> & { sections: TocSection[] }

/** Desktop: fixed dot rail with hover / focus / pinned labels. */
export function SectionToc({ sections, active, goTo }: TocProps) {
  const c = useTocControls()
  const [pinned, setPinned] = useState(() => {
    try {
      return localStorage.getItem(PIN_KEY) === "1"
    } catch {
      return false
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(PIN_KEY, pinned ? "1" : "0")
    } catch {
      /* storage unavailable: pin lasts for this visit */
    }
  }, [pinned])

  const style = {
    "--toc-x": `${c.horizontalPosition}px`,
    "--toc-dot": `${c.dotSize}px`,
    "--toc-spacing": `${c.dotSpacing}px`,
    "--toc-active": c.activeColor,
    "--toc-inactive": c.inactiveColor,
    "--toc-label-size": `${c.labelSize}px`,
    "--toc-label-gap": `${c.labelSpacing}px`,
    "--toc-row-height": `${c.rowHeight}px`,
    "--toc-number-gap": `${c.numberToLabelGap}px`,
    "--toc-width": `${c.sidebarWidth}px`,
    "--toc-background": c.backgroundColor,
    "--toc-background-opacity": `${c.backgroundOpacity}%`,
    "--toc-blur": `${c.backdropBlur}px`,
    "--toc-noise-opacity": c.noiseOpacity / 100,
    "--toc-ms": `${c.durationMs}ms`,
  } as CSSProperties

  return (
    <nav className={`toc${pinned ? " is-pinned" : ""}`} aria-label="Contents" style={style}>
      <div className="toc__body">
        <div className="toc__group">
          <ol className="toc__list">
            {sections.map((s) => {
              const current = s.id === active
              return (
                <li key={s.id} className={`toc__item${current ? " is-active" : ""}`}>
                  <a href={`#${s.id}`} aria-current={current ? "location" : undefined} onClick={(e) => goTo(e, s.id)}>
                    <span className="toc__dot" aria-hidden="true" />
                    <span className="toc__label">
                      <span className="toc__number">{s.number}</span>
                      <span className="toc__name">{s.title}</span>
                    </span>
                  </a>
                </li>
              )
            })}
          </ol>
          <button type="button" className="toc__pin" aria-pressed={pinned} onClick={() => setPinned((v) => !v)}>
            {pinned ? "Unpin contents" : "Pin contents"}
          </button>
        </div>
      </div>
    </nav>
  )
}

/** Small screens and touch: a "Contents" control in the header with a drop-down list. */
export function ContentsMenu({ sections, active, goTo }: TocProps) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      trigger.current?.focus()
    }
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false)
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onDown)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
    }
  }, [open])
  return (
    <div className="contents-menu" ref={root}>
      <button ref={trigger} type="button" className="contents-menu__button" aria-expanded={open} aria-controls="contents-menu-list" onClick={() => setOpen((o) => !o)}>
        Contents
      </button>
      <ol id="contents-menu-list" className="contents-menu__list" hidden={!open}>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === active ? "location" : undefined} onClick={(e) => goTo(e, s.id, () => setOpen(false))}>
              <span className="contents-menu__num">{s.number}</span> {s.title}
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}
