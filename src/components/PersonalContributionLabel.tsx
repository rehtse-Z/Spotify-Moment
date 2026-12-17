/**
 * PersonalContributionLabel · the one attribution mark on the site (Esther, 2026-12-17).
 *
 * Unmarked work is team work. The label sits immediately to the right of a
 * subsection heading and marks work Esther contributed to personally. It never
 * appears in paragraphs, captions, diagram corners or sticky notes.
 *
 * Attribution stays in the content files (`who: "I" | "TEAM" | "I + TEAM"`);
 * this component only decides how it is shown:
 *   I         → "Esther"
 *   I + TEAM  → "Esther + team"   (so shared work never reads as sole authorship)
 *   TEAM      → nothing
 *
 * Tokens: --contribution-* (DialKit "Contribution Label"); the background is
 * --sticky-note-bg, shared with StickyNote, so one colour control drives both.
 */
import type { Who } from "../content/types"

export const isPersonal = (who: Who | string | undefined) => who === "I" || who === "I + TEAM"

export function PersonalContributionLabel({ who = "I" }: { who?: Who | string }) {
  if (!isPersonal(who)) return null
  const shared = who === "I + TEAM"
  return (
    <span
      className="contribution-label"
      title={shared ? "My individual contribution within team work" : "My individual contribution"}
    >
      {shared ? "Esther + team" : "Esther"}
    </span>
  )
}

/** The legend shown once, under the Project Overview heading. */
export function ContributionLegend() {
  return (
    <div className="contribution-legend caption">
      <p>Unmarked work represents team contributions.</p>
      <p>
        <PersonalContributionLabel /> identifies my individual contribution.
      </p>
    </div>
  )
}
