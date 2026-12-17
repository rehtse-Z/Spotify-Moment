import { useId, useState } from "react"
import type { BoardNote } from "../content/board-notes"
import { StickyNote, StickyNoteGroup } from "./StickyNote"
import "../styles/collapsible-evidence.css"

export function CollapsibleEvidence({ note, caption, label }: {
  note: BoardNote
  caption: string
  label: string
}) {
  const panelId = useId()
  const [open, setOpen] = useState(false)

  return (
    <div className="collapsible-evidence" data-open={open}>
      <button
        type="button"
        className="collapsible-evidence__toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(value => !value)}
      >
        <span aria-hidden="true">{open ? "−" : "+"}</span>
        {open ? "Hide research note" : "View research note"}
      </button>
      <div className="collapsible-evidence__panel" id={panelId} inert={!open}>
        <div className="collapsible-evidence__clip">
          <StickyNoteGroup caption={caption}>
            <StickyNote note={note} scrollLabel={label} />
          </StickyNoteGroup>
        </div>
      </div>
    </div>
  )
}
