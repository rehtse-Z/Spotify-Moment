/**
 * StickyNote · the one component for every reconstructed research note.
 *
 * Use it for: board notes rebuilt as type from src/content/board-notes.ts
 * (framing / design-decision notes, code notes, and Top Line assumption cards).
 * Do not use it for: original FigJam screenshots (use <Figure>, never recolour
 * them), participant quotes (use the quote figure), or general callouts.
 *
 * Attribution (note.who) stays in board-notes.ts but is not drawn on the note
 * (Esther, 2026-12-17: no labels on sticky notes).
 *
 * Type (Esther, 2026-12-17): Roboto Mono throughout. Body and code numbers
 * Regular 400; code titles, card headings and subsection labels ("Design
 * decision:", "in:", "out:") Medium 500; the original board's **emphasis**
 * spans Semibold 600. Never a whole note or paragraph in bold. Weights are
 * the --sticky-note-weight-* tokens (DialKit "Sticky Notes").
 *
 * Notes share DialKit tokens. The default width follows the page grid.
 * Only the paired coding definitions use the full-column layout.
 *
 *   <StickyNoteGroup caption="…">
 *     {notes.map((n, i) => <StickyNote key={i} note={n} />)}
 *   </StickyNoteGroup>
 */
import { ResearchText } from "./ResearchText"
import { FigureCaption, FigureDivider } from "./primitives"
import { Fragment, useLayoutEffect, useRef, type ReactNode } from "react"
import type { BoardNote } from "../content/board-notes"

function Body({ note }: { note: BoardNote }) {
  switch (note.kind) {
    case "framing":
      return (
        <>
          {note.body.map((p, i) => (
            <p key={i}><ResearchText text={p} /></p>
          ))}
          <p className="sticky-note__gap sticky-note__label">Design decision:</p>
          <p><ResearchText text={note.decision} /></p>
        </>
      )
    case "card":
      return (
        <>
          <p className="sticky-note__title">{note.title}</p>
          {note.body.map((p, i) => (
            <p key={i} className="sticky-note__gap">
              <ResearchText text={p} />
            </p>
          ))}
        </>
      )
    case "assumption":
      return (
        <>
          <p className="sticky-note__title">{note.heading}</p>
          <p className="sticky-note__gap">{note.body}</p>
        </>
      )
    case "code": {
      const Struck = note.struck ? "del" : Fragment
      return (
        <>
          <Struck>
            <p className="sticky-note__number">{note.code}</p>
            <p className="sticky-note__title">{note.name}</p>
            {note.definition?.map((d, i) => (
              <p key={i} className={i > 0 ? "sticky-note__gap" : undefined}>
                {d}
              </p>
            ))}
            <p className="sticky-note__gap sticky-note__label">in:</p>
            <p className="sticky-note__bullet">{note.in}</p>
            <p className="sticky-note__gap sticky-note__label">out:</p>
            <p className="sticky-note__bullet">{note.out}</p>
          </Struck>
          {note.struck && <p className="sticky-note__gap sticky-note__aside">Struck through on the original board</p>}
        </>
      )
    }
  }
}

export function StickyNote({ note, layout = "grid", scrollLabel }: {
  note: BoardNote
  layout?: "grid" | "full-column"
  scrollLabel?: string
}) {
  return (
    <li
      className={layout === "full-column" ? "sticky-note sticky-note--full-column" : "sticky-note"}
      tabIndex={scrollLabel ? 0 : undefined}
      aria-label={scrollLabel}
    >
      <Body note={note} />
    </li>
  )
}

/** A row of notes on the page grid, with the reconstruction label and caption. */
export function StickyNoteGroup({ caption, children, divider = false }: { caption: string; children: ReactNode; divider?: boolean }) {
  return (
    <figure className="sticky-notes">
      <ul className="sticky-notes__list">{children}</ul>
      {divider && <FigureDivider />}
      <FigureCaption kind="Reconstruction, verbatim board text">{caption}</FigureCaption>
    </figure>
  )
}

// Measure real wrapped paragraphs offscreen so resizing never resets scrollLeft.
function fitBoard(list: HTMLUListElement) {
  const probe = list.cloneNode(true) as HTMLUListElement
  probe.classList.add("research-board--probe")
  probe.inert = true
  list.after(probe)
  try {
    const cards = Array.from(probe.children) as HTMLElement[]
    const style = getComputedStyle(probe)
    const target = parseFloat(style.getPropertyValue("--board-height"))
    for (const card of cards) card.style.width = "var(--board-max)"
    const height = Math.max(target, ...cards.map(card => card.getBoundingClientRect().height))
    const bounds = cards.map(card => ({
      low: Math.ceil(parseFloat(getComputedStyle(card).minWidth)),
      high: Math.ceil(card.getBoundingClientRect().width),
    }))
    // Batch writes and reads for each binary search step.
    while (bounds.some(({low, high}) => low < high)) {
      cards.forEach((card, i) => {
        const {low, high} = bounds[i]
        card.style.width = Math.floor((low + high) / 2) + "px"
      })
      cards.forEach((card, i) => {
        const range = bounds[i]
        const mid = Math.floor((range.low + range.high) / 2)
        if (card.getBoundingClientRect().height > height) range.low = mid + 1
        else range.high = mid
      })
    }
    Array.from(list.children).forEach((card, i) => {
      ;(card as HTMLElement).style.width = bounds[i].high + "px"
    })
  } finally {
    probe.remove()
  }
}

export function HorizontalResearchBoard({ notes, label }: { notes: BoardNote[]; label: string }) {
  const ref = useRef<HTMLUListElement>(null)
  useLayoutEffect(() => {
    const list = ref.current!
    let frame = 0
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => fitBoard(list))
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(list)
    const tokens = new MutationObserver(schedule)
    tokens.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] })
    document.fonts.addEventListener("loadingdone", schedule)
    schedule()
    return () => {
      resize.disconnect()
      tokens.disconnect()
      document.fonts.removeEventListener("loadingdone", schedule)
      cancelAnimationFrame(frame)
    }
  }, [notes])

  return (
    <figure className="sticky-notes">
      <ul className="sticky-notes__list research-board" ref={ref} tabIndex={0} aria-label={label}>
        {notes.map((note, i) => <StickyNote key={i} note={note} />)}
      </ul>
      <FigureCaption kind="Reconstruction, verbatim board text">
        {label} · framing note and codes. Participant notes and quotes on the original board are not shown.
      </FigureCaption>
    </figure>
  )
}
