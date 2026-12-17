/** Section 02 — Hero & Project Overview. Copy verbatim from CONTENT.md (approved). */
import type { AssetId } from "./assets"
import type { Block, Section } from "./types"

export const overview = {
  section: { number: "02", id: "overview", title: "Hero & Project Overview", status: "approved" } satisfies Section,

  /** Representative original screens, labels placed outside the devices. */
  hero: [
    { label: "Say it.", asset: "b08" as AssetId },
    { label: "Hear it.", asset: "b10" as AssetId },
    { label: "Keep it.", asset: "b14" as AssetId },
  ],

  facts: [
    {
      label: "Project Goal",
      who: "TEAM",
      paragraphs: [
        "To understand how Gen Z listeners discover, experience, curate, and share music, and how Spotify might better support their intentions, personal expression, and sense of agency.",
      ],
    },
    {
      label: "My Role",
      who: "I",
      lead: "Design Researcher & Interaction Designer",
      paragraphs: [
        "I investigated Spotify's AI personalization strategy, contributed to the field study guide, conducted six interviews, organized qualitative observations into eight categories, and contributed to thematic analysis. I also proposed the initial Listening Session concept and helped refine our research findings and design response.",
      ],
    },
    {
      label: "Top Line Summary",
      who: "TEAM",
      paragraphs: [
        "Listening history does not fully reflect musical taste. Listeners choose music for different situational needs, seek subjective qualities beyond genre, and want to guide recommendations without having to manage every decision.",
      ],
    },
    {
      label: "Design Response",
      who: "TEAM",
      paragraphs: [
        "Moments — a flexible listening experience that lets listeners express their intentions, refine music recommendations, and preserve meaningful experiences.",
      ],
    },
  ] satisfies Block[],
}
