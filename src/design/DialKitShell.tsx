/**
 * DialKitShell · a light editor wrapper around DialKit 3.0.1's own panel
 * (Esther, 2026-12-17). DialKit has no API for search, categories, accordion,
 * resizing or docking, so this adds them from outside, without touching
 * node_modules and without re-creating any control:
 *
 * - search: filters groups and rows by label;
 * - categories: Global / Sections / Components / Motion (All);
 * - accordion: opening one group closes the others (toggle);
 * - width: 340px default, drag the panel's left edge between 280 and 480px;
 * - docked sidebar: the panel becomes a right-hand column and the page makes room;
 * - collapse all groups.
 *
 * It only reads DialKit's DOM and clicks DialKit's own group headers, so values,
 * presets, versions, bindings and Save/Copy all stay DialKit's. Its own UI
 * preferences live under the separate localStorage key "dk-editor-ui".
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import "./dialkit-editor.css"

type Category = "All" | "Global" | "Sections" | "Components" | "Motion"
const CATEGORIES: Category[] = ["All", "Global", "Sections", "Components", "Motion"]
const GROUPS: Record<Exclude<Category, "All">, string[]> = {
  Global: ["Global Layout", "Typography", "Appearance"],
  Sections: ["First Screen", "Device Screens", "Project Overview", "Research Sections", "Research Questions", "Turning Points", "Design Response", "Reflection Navigation"],
  Components: ["Diagrams", "Sticky Notes", "Editorial Blockquote", "Contribution Label", "Figure Divider", "Quote Typography", "Diagram Export"],
  Motion: ["Motion"],
}
const categoryOf = (title: string): Exclude<Category, "All"> =>
  (Object.keys(GROUPS) as Exclude<Category, "All">[]).find((k) => GROUPS[k].includes(title)) ?? "Components"

type Prefs = { width: number; docked: boolean; accordion: boolean; category: Category }
const PREFS_KEY = "dk-editor-ui"
const DEFAULTS: Prefs = { width: 340, docked: false, accordion: true, category: "All" }
const MIN_W = 280
const MAX_W = 480
const clampW = (w: number) => Math.min(MAX_W, Math.max(MIN_W, Math.round(w)))

function loadPrefs(): Prefs {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") }
  } catch {
    return DEFAULTS
  }
}

/** Top-level DialKit groups (one per useDialKit panel). */
const sections = () =>
  [...document.querySelectorAll<HTMLElement>(".dialkit-folder-root > .dialkit-folder-content > .dialkit-folder-inner > .dialkit-panel-controls")]
const titleOf = (s: HTMLElement) => s.querySelector(":scope > .dialkit-folder-header .dialkit-folder-title")?.textContent?.trim() ?? ""
const isOpen = (s: HTMLElement) => s.dataset.open === "true"
const toggle = (s: HTMLElement) => s.querySelector<HTMLElement>(":scope > .dialkit-folder-header .dialkit-folder-header-top")?.click()
const rowsOf = (s: HTMLElement) => [...(s.querySelector(":scope > .dialkit-folder-content > .dialkit-folder-inner")?.children ?? [])] as HTMLElement[]

export function DialKitShell() {
  const [prefs, setPrefs] = useState<Prefs>(loadPrefs)
  const [query, setQuery] = useState("")
  const [host, setHost] = useState<HTMLElement | null>(null)
  const [matches, setMatches] = useState<number | null>(null)
  const openedBySearch = useRef(new Set<string>())
  const update = useCallback((p: Partial<Prefs>) => setPrefs((prev) => ({ ...prev, ...p })), [])

  useEffect(() => {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
    document.documentElement.style.setProperty("--dk-width", `${prefs.width}px`)
    document.documentElement.classList.toggle("dk-docked", prefs.docked)
  }, [prefs])

  // Keep our toolbar host and resize handle mounted inside DialKit's panel.
  useEffect(() => {
    const el = document.createElement("div")
    el.className = "dk-shell"
    const handle = document.createElement("div")
    handle.className = "dk-resize"
    handle.setAttribute("aria-hidden", "true")
    const place = () => {
      const content = document.querySelector(".dialkit-folder-root > .dialkit-folder-content")
      const list = content?.querySelector(":scope > .dialkit-folder-inner")
      if (content && list && el.nextElementSibling !== list) content.insertBefore(el, list)
      const inner = document.querySelector(".dialkit-panel-inner")
      if (inner && handle.parentElement !== inner) inner.appendChild(handle)
      const collapsed = inner?.getAttribute("data-collapsed") === "true"
      document.documentElement.classList.toggle("dk-collapsed", collapsed)
    }
    const mo = new MutationObserver(place)
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-collapsed"] })
    place()
    setHost(el)

    let startX = 0
    let startW = 0
    const move = (e: PointerEvent) => {
      const w = clampW(startW + (startX - e.clientX))
      document.documentElement.style.setProperty("--dk-width", `${w}px`)
    }
    const up = (e: PointerEvent) => {
      handle.removeAttribute("data-active")
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      setPrefs((p) => ({ ...p, width: clampW(startW + (startX - e.clientX)) }))
    }
    const down = (e: PointerEvent) => {
      e.preventDefault()
      e.stopPropagation()
      startX = e.clientX
      startW = (document.querySelector(".dialkit-panel-inner") as HTMLElement | null)?.offsetWidth ?? DEFAULTS.width
      handle.setAttribute("data-active", "")
      window.addEventListener("pointermove", move)
      window.addEventListener("pointerup", up)
    }
    handle.addEventListener("pointerdown", down)
    // Double-click the edge to return to 340px.
    const reset = () => setPrefs((p) => ({ ...p, width: DEFAULTS.width }))
    handle.addEventListener("dblclick", reset)
    return () => {
      mo.disconnect()
      handle.removeEventListener("pointerdown", down)
      handle.removeEventListener("dblclick", reset)
      el.remove()
      handle.remove()
    }
  }, [])

  // Accordion: when a group opens, close the other open groups.
  useEffect(() => {
    if (!prefs.accordion) return
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null
      if (!t || t.closest(".dialkit-panel-section-toolbar-clip, .dialkit-tools, button:not(.dialkit-folder-header-top)")) return
      const header = t.closest(".dialkit-panel-controls > .dialkit-folder-header")
      const section = header?.parentElement as HTMLElement | null
      if (!section || !sections().includes(section)) return
      requestAnimationFrame(() => {
        if (!isOpen(section)) return
        for (const other of sections()) if (other !== section && isOpen(other)) toggle(other)
      })
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [prefs.accordion])

  // Category and search filtering (re-applied when DialKit re-renders).
  const apply = useCallback(() => {
    const q = query.trim().toLowerCase()
    let found = 0
    for (const s of sections()) {
      const title = titleOf(s)
      const inCategory = prefs.category === "All" || categoryOf(title) === prefs.category
      const rows = rowsOf(s)
      if (!q) {
        s.classList.toggle("dk-hidden", !inCategory)
        rows.forEach((r) => r.classList.remove("dk-hidden"))
        continue
      }
      // Search looks through every category.
      const titleHit = title.toLowerCase().includes(q)
      let rowHits = 0
      for (const r of rows) {
        const hit = titleHit || (r.textContent ?? "").toLowerCase().includes(q)
        r.classList.toggle("dk-hidden", !hit)
        if (hit) rowHits++
      }
      const show = titleHit || rowHits > 0
      s.classList.toggle("dk-hidden", !show)
      if (show) {
        found += titleHit ? 1 : rowHits
        if (!isOpen(s)) {
          openedBySearch.current.add(title)
          toggle(s)
        }
      }
    }
    setMatches(q ? found : null)
  }, [query, prefs.category])

  useEffect(() => {
    apply()
    if (!query.trim()) {
      // Close the groups that search opened.
      for (const s of sections()) if (openedBySearch.current.has(titleOf(s)) && isOpen(s)) toggle(s)
      openedBySearch.current.clear()
    }
  }, [apply, query])

  // Re-apply when DialKit adds or replaces groups.
  useEffect(() => {
    const list = document.querySelector(".dialkit-folder-root > .dialkit-folder-content > .dialkit-folder-inner")
    if (!list) return
    const mo = new MutationObserver(() => apply())
    mo.observe(list, { childList: true })
    return () => mo.disconnect()
  }, [apply, host])

  const collapseAll = () => {
    for (const s of sections()) if (isOpen(s)) toggle(s)
  }

  const ui = useMemo(
    () => (
      <>
        <input
          className="dk-shell__search"
          type="search"
          placeholder="Search parameters"
          aria-label="Search DialKit parameters"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setQuery("")}
        />
        <div className="dk-shell__row" role="group" aria-label="Categories">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className="dk-shell__chip" aria-pressed={prefs.category === c} onClick={() => update({ category: c })}>
              {c}
            </button>
          ))}
        </div>
        <div className="dk-shell__row">
          <button type="button" className="dk-shell__btn" aria-pressed={prefs.accordion} onClick={() => update({ accordion: !prefs.accordion })}>
            One group at a time
          </button>
          <button type="button" className="dk-shell__btn" aria-pressed={prefs.docked} onClick={() => update({ docked: !prefs.docked })}>
            Dock
          </button>
          <span className="dk-shell__spacer" />
          <button type="button" className="dk-shell__btn" onClick={collapseAll}>
            Collapse all
          </button>
        </div>
        {matches === 0 && <p className="dk-shell__empty">No parameter matches “{query.trim()}”.</p>}
      </>
    ),
    [query, prefs, matches, update],
  )

  return host ? createPortal(ui, host) : null
}
