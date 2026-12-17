/** Section 01 — Introduction. Copy verbatim from CONTENT.md (approved). */
import type { Block, Section, Who } from "./types"

export const introduction = {
  section: { number: "01", id: "introduction", title: "Introduction", status: "approved" } satisfies Section,

  title: { text: "Listening as a Lived Experience.", who: "I" as Who },
  subtitle: { text: "A qualitative inquiry into how technology mediates our relationship with music.", who: "I" as Who },
  introduction: {
    label: "Introduction",
    who: "TEAM",
    paragraphs: [
      "Through qualitative research with 14 Gen Z listeners, we found that listening choices are often shaped by immediate intentions rather than lasting musical taste. In response, we developed Moments, a flexible listening experience that allows people to shape, refine, and revisit their musical experiences.",
    ],
  } satisfies Block,

  /** Project facts from IMPLEMENTATION.md "First-screen priorities". */
  meta: [
    { label: "Course", value: "DES 481 — Design Research" },
    { label: "Term", value: "Fall 2026" },
    { label: "Duration", value: "11 weeks" },
    { label: "Team", value: "Esther, Echo, Ruby, Tara" },
    { label: "Role", value: "Design Researcher & Interaction Designer" },
  ] as { label: string; value: string; verify?: string }[],

  stats: [
    { value: "14", label: "participants", who: "TEAM" as Who },
    { value: "6", label: "interviews I conducted", who: "I" as Who },
    { value: "8", label: "categories", who: "I" as Who },
    { value: "3", label: "core themes", who: "TEAM" as Who },
  ],
}
