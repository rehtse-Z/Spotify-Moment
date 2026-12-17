/** Section 06 — Analysis & Synthesis. Copy verbatim from CONTENT.md (approved). */
import type { AssetId } from "./assets"
import type { Block, Section, Who } from "./types"

export const synthesis = {
  section: { number: "06", id: "synthesis", title: "Analysis & Synthesis", status: "approved" } satisfies Section,

  dataOrganization: {
    label: "Data Organization",
    who: "I + TEAM",
    lead: "From fragmented observations to meaningful patterns.",
    paragraphs: [
      "After conducting my six interviews, I organized qualitative observations into eight categories. This structure allowed us to compare individual experiences across common dimensions while retaining the context behind each observation.",
      "As a team, we then developed codes within these categories, examined recurring patterns and contrasting experiences, and grouped the most relevant codes into broader themes.",
    ],
  } satisfies Block,

  /** Pipeline steps with attribution (IMPLEMENTATION.md). */
  pipeline: {
    diagram: "dPipeline" as AssetId,
    steps: [
      { name: "14 interviews", who: "TEAM" as Who },
      { name: "8 categories", who: "I" as Who },
      { name: "Coding and selection", who: "TEAM" as Who },
      { name: "3 core themes", who: "TEAM" as Who },
      { name: "Top line report", who: "TEAM" as Who },
    ],
  },

  /** Original eight category headings (IMPLEMENTATION.md). Category organization: I. */
  categories: {
    label: "Eight categories",
    who: "I" as Who,
    items: [
      "Music Platforms + their role",
      "Listening Context Mood Everyday Activities",
      "Music Discovery Balance Familiarity Novelty",
      "Recommendation Algorithms AI DJ Taste Profile",
      "Music Library Liked Songs Playlist Curation",
      "Social Listening Sharing Privacy",
      "Wrapped Listening Data Personal Meaning",
      "Frictions Unmet Needs Future Expectations",
    ],
    boards: "categoryBoards" as AssetId,
    note: "Cross-participant grouping on these boards was organized by teammates and is credited to the team.",
  },

  codingMethod: {
    label: "Coding Method",
    who: "TEAM",
    lead: "Moving from observations to analytical concepts.",
    paragraphs: [
      "We developed codes to identify recurring behaviors, motivations, and tensions across participant interviews. Each code included inclusion and exclusion criteria to establish what counted as relevant evidence.",
      "Rather than grouping observations solely by topic, coding helped us distinguish the different intentions and meanings behind seemingly similar listening behaviors.",
    ],
  } satisfies Block,

  /** Condensed criteria (verified in FigJam). Shown side by side with the original stickies. */
  codes: {
    label: "Original coding criteria",
    who: "TEAM" as Who,
    note: "Condensed from the original stickies, not verbatim.",
    items: [
      {
        id: "22",
        name: "Mood Matching",
        gist: "Music reflects how I feel.",
        inclusion: "Choosing music that reflects, complements, or resonates with an existing emotional state or atmosphere.",
        exclusion: "Intentionally using music to change, amplify, reduce, or regulate a state.",
      },
      {
        id: "03",
        name: "Music as State & Experience Regulation",
        gist: "Music changes or manages how I feel.",
        inclusion: "Intentionally influencing, maintaining, amplifying, or regulating emotional, cognitive, or physiological states.",
        exclusion: "Choosing music solely because it matches an existing mood, without an intended effect on one's state or experience.",
      },
    ],
  },

  thematicSynthesis: {
    label: "Thematic Synthesis",
    who: "TEAM",
    paragraphs: [
      "After coding our observations, we examined relationships between codes and grouped the most relevant patterns into three core themes. We also considered contrasting experiences and evidence that challenged our emerging interpretations.",
      "Three interconnected questions began to emerge: what listeners need, how they express those needs, and how they want to guide the resulting experience.",
    ],
  } satisfies Block,
  themeStructure: "dThemeStructure" as AssetId,

  themes: [
    {
      id: "theme-01",
      number: "Theme 01",
      who: "TEAM" as Who,
      title: "People choose music for what the moment needs.",
      paragraphs: [
        "Music selection is not always an expression of lasting musical taste. Participants chose music according to their emotional needs, activities, surroundings, and the amount of attention available to them. Music could reflect an existing feeling, intensify an experience, or help them enter a different state.",
      ],
      implication: "Design for the listener's immediate intention rather than assuming that every listening activity represents a lasting preference.",
      codes: ["02 Activity-based selection in Spotify", "03 Music as State & Experience Regulation", "05 Novelty seeking", "22 Mood Matching"],
      evidence: [
        "P03 emotional amplification",
        "P04 unfamiliar-language music for lab work",
        "The board also documents task-dependent selection.",
      ],
      /** Public use approved by Esther (2026-12-17). Anonymous attribution only. */
      quote: {
        text: "Not every listening act is the same. I think it would be nice for Spotify to offer some sort of resource where you can signal them, so they don’t frame everything as the same thing.",
        permissionCleared: true,
      },
      diagram: undefined as AssetId | undefined,
    },
    {
      id: "theme-02",
      number: "Theme 02",
      who: "TEAM" as Who,
      title: "People speak in vibes. Systems answer in genres.",
      paragraphs: [
        "Participants often described desired listening experiences through subjective qualities such as groove, texture, energy, and atmosphere. However, recommendations that were related in genre did not always reflect the experience they were looking for.",
        "A musical category can describe what a song is, but it does not necessarily capture how a listener experiences it.",
      ],
      implication: "Enable listeners to communicate and refine subjective musical qualities without requiring them to translate every feeling into a predefined genre or mood category.",
      codes: ["06 Aesthetic continuity"],
      codesNote: "Code 11 Aesthetic recommendation mismatch appears in the original material, but its final selection is uncertain, so it is not counted here.",
      evidence: [
        "P06 Fusion Jazz, Funk, Neo-Soul → wanted groove and upbeat texture → reported Traditional Jazz suggestions missed the feeling",
        "P03 unfamiliar sound with familiar atmosphere",
        "P02 adds descriptive keywords",
        "Other participants described music others call sad as peaceful.",
      ],
      quote: undefined,
      diagram: "dGenreFeeling" as AssetId,
    },
    {
      id: "theme-03",
      number: "Theme 03",
      who: "TEAM" as Who,
      title: "People want to steer without surrendering to predictable algorithms.",
      paragraphs: [
        "Participants wanted to influence the direction of their listening experiences without having to make every musical decision themselves.",
        "Some valued AI for its ability to introduce unexpected music, while others preferred familiar recommendations or minimal interaction. Their desired level of control and algorithmic initiative was not uniform.",
      ],
      implication: "Make recommendations steerable through actions that fit naturally into listening, allowing users to shape an experience without micromanaging it.",
      codes: ["08 Explicit recommendation steering", "10 Desired AI autonomy", "12 Low-effort saving", "14 Temporary listening assembly"],
      evidence: [
        "P01 situational prompts and reference songs",
        "P03 curatorial point of view",
        "P05 imagined skip-weighting (not an observed existing feature)",
        "P02 multi-source shuffle without a new playlist",
      ],
      quote: undefined,
      diagram: undefined as AssetId | undefined,
    },
  ],
  /** Full boards stay private; rebuilt notes (board-notes.ts) are shown per theme. */
  themeBoards: "themeBoards" as AssetId,

  analytical: {
    id: "translation-gap",
    label: "My Analytical Contribution",
    who: "I" as Who,
    lead: "The translation gap between human intention and algorithmic interpretation.",
    paragraphs: [
      "While synthesizing the research, I became particularly interested in the gap between how listeners experience music and how platforms interpret their needs.",
      "Listeners often express musical intentions through feelings, atmosphere, and subjective associations. Yet these intentions are not always easy to communicate through existing categories, search terms, or listening history.",
      "I began to see personalization not only as a problem of recommendation accuracy, but also as a problem of communication between human experience and algorithmic interpretation.",
    ],
    quoteCaption: "My original synthesis note, reproduced verbatim. Personal interpretation, not a verified system architecture.",
    diagram: "dTranslationGap" as AssetId,
  },

  topLine: {
    id: "top-line",
    label: "Top Line Report",
    who: "TEAM",
    lead: "Revisiting our initial assumptions.",
    paragraphs: [
      "Our thematic analysis allowed us to return to our original research questions with a different understanding of listening behavior. Some assumptions were supported, others were challenged, and unexpected findings shifted our design direction.",
    ],
  } satisfies Block & { id: string },

  /** Concise portfolio summaries (IMPLEMENTATION.md), not verbatim report headings. All TEAM. */
  topLineTabs: {
    note: "Concise portfolio summaries of the team report, not verbatim report headings.",
    tabs: [
      {
        id: "confirmed",
        name: "Confirmed",
        items: [
          { ref: "A4", title: "Adjacent Platforms", text: "Participants often discovered music elsewhere (friends, social platforms) and came back to Spotify." },
        ],
      },
      {
        id: "challenged",
        name: "Challenged",
        items: [
          { ref: "A1", title: "Agency", text: "Control over immediate listening, not only identity labels." },
          { ref: "A2", title: "Ownership", text: "Personal meaning and authorship beyond interactivity." },
          { ref: "A3", title: "Identity", text: "Selective sharing with close relationships: partial rather than blanket rejection." },
        ],
      },
      {
        id: "surprised",
        name: "Surprised",
        items: [
          { ref: "", title: "", text: "Listening history does not define taste." },
          { ref: "", title: "", text: "People speak in vibes, systems answer in genres." },
        ],
      },
    ],
    openQuestions: ["Do novelty preferences belong to the person or to the moment?", "How should group listening work?"],
    recommendations: [
      // evidence: the finding each recommendation draws on (Esther's mapping, 2026-12-17).
      { id: "D01", text: "Separate situational listening from taste", evidence: { label: "Theme 01 / Listening history is not taste", href: "#theme-01" } },
      { id: "D02", text: "Connect listening data to personal memories", evidence: { label: "A2 Ownership / Personal meaning and memory", href: "#finding-a2" } },
      { id: "D03", text: "Prioritize personal expression over gamification", evidence: { label: "A2 Ownership / Authorship over gamification", href: "#finding-a2" } },
      { id: "D04", text: "Give listeners more control over their audience", evidence: { label: "A3 Identity / Selective sharing and audience", href: "#finding-a3" } },
    ],
    boards: "topLineBoards" as AssetId,
  },

  supporting: {
    id: "supporting-finding",
    label: "Supporting Finding",
    who: "TEAM" as Who,
    lead: "Meaning lives in moments and people, not counts.",
    paragraphs: [
      "Listening statistics alone do not necessarily capture what makes music personally meaningful. Participants connected music to relationships, emotional experiences, and different periods of their lives. This finding informed our exploration of how listeners might preserve the meaning behind a listening experience.",
    ],
    directions: [
      "Code 18 Data vs. Personal Meaning",
      "Social direction: Codes 15 Collaborative listening, 16 Selective music expression, 17 Social feature usability barriers",
    ],
  },
}
