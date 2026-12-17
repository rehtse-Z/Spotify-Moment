/** Section 05 — Fieldwork. Copy verbatim from CONTENT.md (approved). */
import type { AssetId } from "./assets"
import type { Block, Section, Who } from "./types"

export const fieldwork = {
  section: { number: "05", id: "fieldwork", title: "Fieldwork", status: "approved" } satisfies Section,

  methodology: {
    label: "Research Methodology",
    who: "TEAM",
    lead: "Semi-structured interviews & contextual walkthroughs",
    paragraphs: [
      "To understand how music fits into people's everyday lives, we conducted semi-structured interviews with 14 Gen Z Spotify users, combining conversations about their listening experiences with walkthroughs of their own music platforms.",
      "Rather than relying solely on what participants said about their habits, we observed how they navigated Spotify, selected music, interacted with recommendations, and organized their personal libraries.",
      "This allowed us to explore the relationship between what people do, what they intend to experience, and how they understand their own listening behavior.",
    ],
  } satisfies Block,

  /** Study facts from IMPLEMENTATION.md. */
  facts: [
    { value: "14", label: "participants, aged 18–25", who: "TEAM" as Who },
    { value: "~60", label: "minutes each", who: "TEAM" as Who },
    { value: "2", label: "weeks of fieldwork", who: "TEAM" as Who },
    { value: "6", label: "interviews conducted by me", who: "I" as Who },
  ],

  interviewDesign: {
    label: "Interview Design",
    who: "I + TEAM",
    lead: "Designing conversations around lived experiences.",
    paragraphs: [
      "I contributed to developing our field study guide, which was designed to move beyond general opinions and encourage participants to recall specific listening experiences.",
      "We used open-ended questions, contextual walkthroughs, and neutral follow-up prompts to understand not only how participants used Spotify, but also why they made particular decisions.",
    ],
  } satisfies Block,

  /** Planned 58-minute structure (IMPLEMENTATION.md). */
  timeline: {
    label: "Planned interview structure · 58 minutes",
    who: "TEAM" as Who,
    diagram: "dInterviewTimeline" as AssetId,
    parts: [
      { minutes: 5, name: "Introduction & Rapport" },
      { minutes: 15, name: "Core Topic Exploration" },
      { minutes: 15, name: "Products & Current Behaviors" },
      { minutes: 10, name: "Pain Points & Adaptations" },
      { minutes: 8, name: "What's Working Well" },
      { minutes: 5, name: "Wrap-up" },
    ],
  },

  /**
   * Selected prompts from an earlier draft (IMPLEMENTATION.md).
   * Approved by Esther (2026-12-17) as paraphrased versions, explicitly labeled as such.
   */
  prompts: {
    label: "Paraphrased interview prompts",
    who: "TEAM" as Who,
    verified: false,
    unverifiedNote: "Paraphrased interview prompts from an earlier draft of the field study guide, not verbatim questions.",
    items: [
      { text: "Think about the last song you found and really liked. How did it reach you?", purpose: "Concrete recall" },
      { text: "Could you open Spotify and show me how you'd pick something to listen to right now, as if you were about to? Think out loud as you go.", purpose: "Observed behavior" },
      { text: "What do you wish Spotify had understood about why you were listening to that music?", purpose: "Interpretation gap" },
    ],
  },

  fieldGuide: "fieldGuide" as AssetId,
  interviewStickies: "interviewStickies" as AssetId,

  participantIntro: {
    label: "Participant Introduction",
    who: "I",
    lead: "Six Listeners, Different Relationships with Music",
    paragraphs: [
      "Across the six interviews I conducted, I encountered distinct ways of discovering, organizing, and experiencing music. Each participant brought a different relationship with music, revealing how listening behavior can reflect personal preferences, emotional needs, everyday activities, and expectations of technology.",
    ],
  } satisfies Block,

  /** P01–P06 are public display aliases. Never add real names here. */
  participants: [
    {
      id: "P01",
      who: "I" as Who,
      title: "AI-assisted discovery & cross-platform curation",
      body: "Used Spotify's AI DJ to describe specific listening situations, but preferred Apple Music for collecting and organizing music. Found it difficult to preserve an AI-generated listening session.",
    },
    {
      id: "P02",
      who: "I" as Who,
      title: "Effortless listening & flexible composition",
      body: "Relied heavily on Liked Songs rather than maintaining multiple playlists. Wanted to combine an album and a playlist without the additional work of creating a new collection.",
    },
    {
      id: "P03",
      who: "I" as Who,
      title: "Emotional amplification & aesthetic exploration",
      body: "Used music to intensify emotional experiences. Wanted recommendations to introduce unfamiliar sounds that still resonated with his aesthetic sensibility.",
    },
    {
      id: "P04",
      who: "I" as Who,
      title: "Functional listening & cognitive regulation",
      body: "Selected music according to the demands of different activities, including listening to unfamiliar languages to minimize lyrical distraction during focused work.",
    },
    {
      id: "P05",
      who: "I" as Who,
      title: "Adaptive recommendations & evolving taste",
      body: "Adjusted musical energy according to his activities and imagined an AI DJ that could gradually refine its recommendations through listening feedback.",
    },
    {
      id: "P06",
      who: "I" as Who,
      title: "Musical texture beyond genre",
      body: "Sought particular combinations of groove, energy, and musical texture across genres, but found that stylistically related recommendations sometimes missed the intended feeling.",
    },
  ] as { id: string; who: Who; title: string; body: string; verify?: string }[],

  contribution: {
    label: "My Contribution",
    who: "I",
    lead: "From individual experiences to comparable research material.",
    paragraphs: [
      "I conducted six participant interviews, contributed to the field study guide, and documented observations of listening habits, motivations, existing workarounds, and expectations of AI-driven recommendations.",
      "After the interviews, I organized qualitative observations into eight categories, creating a structure for comparing experiences across participants and contributing to our subsequent coding and thematic analysis.",
    ],
  } satisfies Block,
}
