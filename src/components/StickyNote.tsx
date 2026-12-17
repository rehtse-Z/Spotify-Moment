/**
 * StickyNote · the one component for every reconstructed research note.
 *
 * Use it for: board notes rebuilt as type from src/content/board-notes.ts
 * (framing / design-decision notes, code notes, Top Line assumption cards,
 * the Translation Gap note).
 * Do not use it for: original FigJam screenshots (use <Figure>, never recolour
 * them), participant quotes (use the quote figure), or general callouts.
 *
 * Attribution (note.who) stays in board-notes.ts but is not drawn on the note
 * (Esther, 2026-12-17: no labels on sticky notes).
 *
 * Every note shares one set of tokens (the "Sticky Notes" DialKit panel →
 * --sticky-note-* CSS variables) and one width: --sticky-note-width, three of
 * the 12 page columns, computed from the page grid rather than the parent.
 * There are no per-type variants and no className/style passthrough on the note,
 * so a call site cannot restyle a single note.
 *
 *   <StickyNoteGroup caption="…">
 *     {notes.map((n, i) => <StickyNote key={i} note={n} />)}
 *   </StickyNoteGroup>
 */
import { FigureCaption } from "./primitives"
import { Fragment, type ReactNode } from "react"
import type { BoardNote } from "../content/board-notes"

/** Renders **bold** spans: emphasis carried over from the original note. */
function rich(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
  )
}

function Body({ note }: { note: BoardNote }) {
  switch (note.kind) {
    case "framing":
      return (
        <>
          {note.body.map((p, i) => (
            <p key={i}>{rich(p)}</p>
          ))}
          <p className="sticky-note__gap">Design decision:</p>
          <p>{rich(note.decision)}</p>
        </>
      )
    case "card":
      return (
        <>
          <p>
            <strong>{note.title}</strong>
          </p>
          {note.body.map((p, i) => (
            <p key={i} className="sticky-note__gap">
              {rich(p)}
            </p>
          ))}
        </>
      )
    case "assumption":
      return (
        <>
          <p>
            <strong>{note.heading}</strong>
          </p>
          <p className="sticky-note__gap">{note.body}</p>
        </>
      )
    case "code": {
      const Struck = note.struck ? "del" : Fragment
      return (
        <>
          <Struck>
            <p>{note.code}</p>
            <p>{note.name}</p>
            {note.definition?.map((d, i) => (
              <p key={i} className={i > 0 ? "sticky-note__gap" : undefined}>
                {d}
              </p>
            ))}
            <p className="sticky-note__gap">in:</p>
            <p className="sticky-note__bullet">{note.in}</p>
            <p className="sticky-note__gap">out:</p>
            <p className="sticky-note__bullet">{note.out}</p>
          </Struck>
          {note.struck && <p className="sticky-note__gap sticky-note__aside">Struck through on the original board</p>}
        </>
      )
    }
  }
}

export function StickyNote({ note }: { note: BoardNote }) {
  return (
    <li className="sticky-note">
      <Body note={note} />
    </li>
  )
}

/** A row of notes on the page grid, with the reconstruction label and caption. */
export function StickyNoteGroup({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="sticky-notes">
      <ul className="sticky-notes__list">{children}</ul>
      <FigureCaption kind="Reconstruction, verbatim board text">{caption}</FigureCaption>
    </figure>
  )
}
