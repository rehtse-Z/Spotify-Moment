/** Section 04 — Research Turning Points. Copy verbatim from CONTENT.md (approved). */
import type { AssetId } from "./assets"
import type { Section, Who } from "./types"

export interface TurningPoint {
  number: string
  title: string
  who: Who
  belief: string
  evidence: string
  changed: string
  artifact: AssetId
  /** Internal links to the sections that hold the fuller evidence. */
  links: { label: string; href: string }[]
}

export const turningPoints = {
  section: { number: "04", id: "turning-points", title: "Research Turning Points", status: "approved" } satisfies Section,
  diagram: "dTurningPoints" as AssetId,
  labels: { belief: "Starting Belief", evidence: "Research Evidence", changed: "What Changed" },
  items: [
    {
      number: "01",
      title: "From identity to intention.",
      who: "TEAM",
      belief: "We initially assumed that listeners would care more about how Spotify represents their musical identity than about what plays next.",
      evidence: "However, when recommendations failed to match what listeners needed in the moment, they actively skipped songs, rearranged their queues, switched playlists, or stopped listening altogether.",
      changed: "We shifted our research focus from how Spotify defines a listener's identity to how it understands and responds to their immediate listening intentions.",
      artifact: "topLineAgency",
      links: [{ label: "Top Line Report", href: "#top-line" }],
    },
    {
      number: "02",
      title: "From personal intuition to diverse listening intentions.",
      who: "I",
      belief: "My own relationship with music is largely driven by aesthetic exploration and emotional amplification. I often use music to deepen what I already feel and to experience the world more intensely.",
      evidence: "Through my interviews, I encountered different relationships with music. Some participants used music to amplify emotions, while others used it to regulate their energy, manage attention, or transition between activities.",
      changed: "I began to understand that listening is not driven by a single motivation. Rather than designing around my own relationship with music, I needed to consider how different listeners use music to shape their experiences.",
      artifact: "p03p04Notes",
      links: [
        { label: "P03 · P04 in Fieldwork", href: "#participants" },
        { label: "Theme 01", href: "#theme-01" },
      ],
    },
    {
      number: "03",
      title: "From curation to low-commitment listening.",
      who: "I",
      belief: "I initially believed that actively curating music was an important part of developing a sense of ownership.",
      evidence: "Two participants relied heavily on Liked Songs because organizing music into playlists required additional effort. One wanted to shuffle an album and a playlist together without creating a new playlist, while another found it difficult to save and revisit an AI DJ listening session.",
      changed: "I realized that listening and collecting do not always serve the same purpose. This led me to explore a more fluid listening format that would allow people to combine music without committing to a permanent collection.",
      artifact: "p02p01Notes",
      links: [
        { label: "P01 · P02 in Fieldwork", href: "#participants" },
        { label: "Listening Session", href: "#listening-session" },
      ],
    },
    {
      number: "04",
      title: "From listening data to lived memories.",
      who: "TEAM",
      belief: "We assumed that interacting with personalized listening data would strengthen listeners' sense of ownership and encourage sharing.",
      evidence: "Although participants enjoyed features such as Wrapped, some felt disconnected from its statistics and rankings. Music became more personally meaningful when it was associated with relationships, memories, shared experiences, or particular periods of their lives.",
      changed: "We began to see personal meaning as something listeners actively create through their experiences, rather than something that can be fully captured by listening statistics. This informed our decision to explore how a listening experience could be preserved alongside its emotional and personal context.",
      artifact: "wrappedBoard",
      links: [
        { label: "Supporting Finding", href: "#supporting-finding" },
        { label: "Keep it.", href: "#keep-it" },
      ],
    },
  ] satisfies TurningPoint[],
}
