/**
 * Content schema for "Listening as a Lived Experience."
 *
 * Copy comes verbatim from spotify-portfolio-handoff/CONTENT.md.
 * Every visible block carries an I / TEAM attribution.
 * Components only read these shapes; editing copy never touches layout.
 */

export type Who = "I" | "TEAM" | "I + TEAM"

/** A titled block of copy. `paragraphs` are rendered in order. */
export interface Block {
  label: string
  who: Who
  /** Optional lead line shown larger than the body (the subtitle in CONTENT.md). */
  lead?: string
  paragraphs?: string[]
}

/**
 * Provenance tells the reader what kind of visual this is.
 * - original: exported from the original Figma / FigJam files
 * - diagram: newly drawn retrospective diagram (not research evidence)
 * - reconstruction: interactive rebuild of a documented prototype behaviour
 * - missing: not yet exported or not yet cleared for publication (dev-only placeholder)
 */
export type Provenance = "original" | "diagram" | "reconstruction" | "missing"

export interface Asset {
  id: string
  provenance: Provenance
  /** Path under public/, e.g. "/assets/prototype/b08-ready.png". Empty for missing assets. */
  src?: string
  alt: string
  caption?: string
  who: Who
  /** Figma / FigJam node, kept for the internal source manifest only. */
  source?: string
  /** Natural width / height of the image. */
  aspect?: number
  /** Why a missing asset is missing (shown in development only). */
  note?: string
}

export interface Section {
  number: string
  id: string
  title: string
  /** "draft" sections render in development only, with a banner. */
  status?: "approved" | "draft"
}
