/**
 * Image manifest with provenance.
 *
 * - Prototype and exploration screens: exported 2026-12-16 from the original Figma
 *   design file (IxD 481 Design). Unmodified 1x renders.
 * - Research stickies: exported from the FigJam archive (DES 481). Esther-authored,
 *   no participant data.
 * - Diagrams: retrospective diagrams from spotify-portfolio-handoff/diagrams.
 *   They are NOT original research artifacts.
 * - "missing": boards and documents that contain participant data, or were not
 *   exported. Exports that exist are kept privately in source-exports/ (not served)
 *   until Esther reviews redaction and permission. Missing assets render as labeled
 *   placeholders in development and are hidden in production builds.
 */
import type { Asset } from "./types"

const PHONE_B = 402 / 874
const PHONE_X = 393 / 852

const proto = (id: string, file: string, node: string, alt: string, caption: string): Asset => ({
  id,
  provenance: "original",
  src: `/assets/prototype/${file}`,
  alt,
  caption,
  who: "TEAM",
  source: import.meta.env.DEV ? `Figma design file · ${node}` : undefined,
  aspect: PHONE_B,
})

const explore = (id: string, file: string, node: string, alt: string, caption: string): Asset => ({
  id,
  provenance: "original",
  src: `/assets/exploration/${file}`,
  alt,
  caption,
  who: "I",
  source: import.meta.env.DEV ? `Figma design file · ${node}` : undefined,
  aspect: PHONE_X,
})

const diagram = (id: string, file: string, alt: string, who: Asset["who"], aspect: number, caption?: string): Asset => ({
  id,
  provenance: "diagram",
  src: `/assets/diagrams/${file}`,
  alt,
  caption,
  who,
  aspect,
})

/** Production stand-in for a missing asset: no source location or note ships. */
const hidden = (id: string): Asset => ({ id, provenance: "missing", alt: "", who: "TEAM" })

/** Dev-only placeholder. Every call is wrapped in `import.meta.env.DEV ? … : hidden()` so its text is compiled out of production builds. */
const missing = (id: string, alt: string, who: Asset["who"], source: string, note: string, aspect = 1.5): Asset => ({
  id,
  provenance: "missing",
  alt,
  who,
  source,
  note,
  aspect,
})

export const assets = {
  /* ── Moments prototype B (TEAM) ──────────────────────────── */
  a01: proto("a01", "a01-home.png", "238:2779", "Iteration A Home showing listening history and saved Moments.", "A01 · Home"),
  a01b: proto("a01b", "a01b-create.png", "238:2900", "Iteration A Create screen with options for making a Moment.", "A01b · Create"),
  a02: proto("a02", "a02-say-it-empty.png", "239:2880", "Iteration A Say it screen before a description is entered.", "A02 · Say it (empty)"),
  a03: proto("a03", "a03-say-it-typed.png", "239:2819", "Iteration A Say it screen with a written description.", "A03 · Say it (typed)"),
  b01: proto("b01", "b01-home.png", "243:3265", "Home screen of the Moments prototype.", "B01 · Home"),
  b02: proto("b02", "b02-create.png", "243:3344", "Create menu with Moment offered alongside familiar creation options.", "B02 · Create"),
  b03: proto("b03", "b03-say-it-empty.png", "243:3458", "Say it screen with an empty description field.", "B03 · Say it, empty"),
  b04: proto("b04", "b04-say-it-typed.png", "243:3494", "Say it screen with a typed description and underlined interpreted phrases.", "B04 · Say it, typed"),
  b05: proto("b05", "b05-reference-selection.png", "243:3512", "Optional reference song selection.", "B05 · Reference song (optional)"),
  b06: proto("b06", "b06-song-added.png", "243:3540", "Description with a reference song added.", "B06 · Song added"),
  b07: proto("b07", "b07-add-photo.png", "243:3568", "Optional photo added to the description.", "B07 · Photo (optional)"),
  b08: proto("b08", "b08-ready.png", "243:3595", "Moment ready to play, with the description, references and photo combined.", "B08 · Ready"),
  b09: proto("b09", "b09-playing.png", "243:3623", "Moment playing with its queue.", "B09 · Playing"),
  b10: proto("b10", "b10-tune-moody.png", "243:3692", "Tuning the word moody: Like last time, Darker tonight, Lighter tonight.", "B10 · Tune “moody”"),
  b11: proto("b11", "b11-darker-queue.png", "243:3761", "Queue after choosing Darker tonight.", "B11 · Darker queue"),
  b12: proto("b12", "b12-liked.png", "243:3830", "Liking a song inside the Moment.", "B12 · Liked"),
  b13: proto("b13", "b13-liked-songs.png", "243:3899", "Liked Songs with a From moments filter.", "B13 · Liked Songs"),
  b14: proto("b14", "b14-memory-card.png", "243:3998", "Memory card for Re: Stacks with the original phrase, photo, time, weather, place and an optional note.", "B14 · Memory card"),
  momentsA: {
    id: "momentsA",
    provenance: "original",
    src: "/assets/prototype/moments-a-overview.png",
    alt: "Overview of Prototype A, the revised Moments flow.",
    caption: "Prototype A · revised flow after critique (Dec 7), 10 steps",
    who: "TEAM",
    source: import.meta.env.DEV ? "Figma design file · 236:2779" : undefined,
    aspect: 1213 / 2400,
  } as Asset,
  momentsB: {
    id: "momentsB",
    provenance: "original",
    src: "/assets/prototype/moments-b-overview.png",
    alt: "Overview of Prototype B, three touchpoints across 14 states.",
    caption: "Prototype B · three touchpoints, 14 states",
    who: "TEAM",
    source: import.meta.env.DEV ? "Figma design file · 241:2976" : undefined,
    aspect: 1299 / 2400,
  } as Asset,

  /* ── Taste exploration (I) ───────────────────────────────── */
  lightFocusedHome: explore("lightFocusedHome", "light-focused-home.png", "190:1720", "Light mode Home in Focused Taste.", "Home · Focused Taste (light)"),
  lightExploringHome: explore("lightExploringHome", "light-exploring-home.png", "190:1746", "Light mode Home in Exploring.", "Home · Exploring (light)"),
  lightYourTaste: explore("lightYourTaste", "light-your-taste.png", "190:1772", "Light mode Your Taste screen with playlist toggles.", "Your taste (light)"),
  lightStudyMix: explore("lightStudyMix", "light-study-mix-included.png", "190:1819", "Light mode Your Taste with Study Mix included.", "Study Mix included (light)"),
  lightLibraryFocused: explore("lightLibraryFocused", "light-library-focused.png", "190:1866", "Light mode Library, Focused Taste group.", "Library · Focused (light)"),
  lightLibraryExploring: explore("lightLibraryExploring", "light-library-exploring.png", "190:1903", "Light mode Library, Exploring group.", "Library · Exploring (light)"),
  darkFocusedHome: explore("darkFocusedHome", "dark-focused-home.png", "190:1936", "Dark mode Home in Focused Taste.", "Home · Focused Taste (dark)"),
  darkExploringHome: explore("darkExploringHome", "dark-exploring-home.png", "190:1962", "Dark mode Home in Exploring.", "Home · Exploring (dark)"),
  darkYourTaste: explore("darkYourTaste", "dark-your-taste.png", "190:1988", "Dark mode Your Taste screen with playlist toggles.", "Your taste (dark)"),
  darkStudyMix: explore("darkStudyMix", "dark-study-mix-included.png", "190:2035", "Dark mode Your Taste with Study Mix now counting toward taste.", "Study Mix included (dark)"),
  darkLibraryFocused: explore("darkLibraryFocused", "dark-library-focused.png", "190:2082", "Dark mode Library, Focused Taste group after Study Mix moved.", "Library · Focused, after (dark)"),
  darkLibraryExploring: explore("darkLibraryExploring", "dark-library-exploring.png", "190:2119", "Dark mode Library, Exploring group after Study Mix moved.", "Library · Exploring, after (dark)"),
  darkLibraryFocusedBefore: explore("darkLibraryFocusedBefore", "dark-library-focused-before.png", "193:1902", "Dark mode Library, Focused Taste group before the change.", "Library · Focused, before (dark)"),
  darkLibraryExploringBefore: explore("darkLibraryExploringBefore", "dark-library-exploring-before.png", "193:1920", "Dark mode Library, Exploring group before the change.", "Library · Exploring, before (dark)"),

  /* ── Retrospective diagrams ──────────────────────────────── */
  dPersonalization: diagram("dPersonalization", "01-personalization.svg", "From prediction to negotiated personalization: implicit, explicit and negotiated personalization.", "I", 1000 / 390, "Retrospective diagram. Negotiated personalization is my proposed model, not Spotify's confirmed mechanism."),
  dTurningPoints: diagram("dTurningPoints", "02-turning-points.svg", "Four research turning points.", "I + TEAM", 1000 / 420, "Retrospective diagram of four narrative transitions."),
  dInterviewTimeline: diagram("dInterviewTimeline", "03-interview-timeline.svg", "Interview guide, 58 minutes, in six parts.", "TEAM", 1000 / 410, "Retrospective diagram of the planned interview structure."),
  dPipeline: diagram("dPipeline", "04-research-pipeline.svg", "From observations to themes.", "I + TEAM", 1000 / 580, "Retrospective diagram. No total code count is claimed."),
  dGenreFeeling: diagram("dGenreFeeling", "05-genre-vs-feeling.svg", "The right genre. The wrong feeling.", "TEAM", 1000 / 365, "Reconstructed from reported experience, not a test of Spotify internals."),
  dThemeStructure: diagram("dThemeStructure", "06-theme-structure.svg", "Moment, Expression, Agency.", "TEAM", 1000 / 340, "Retrospective diagram of how the three core themes connect."),
  dTranslationGap: diagram("dTranslationGap", "07-translation-gap.svg", "The translation gap.", "I", 1000 / 410, "Retrospective diagram of my interpretation, not a verified description of recommendation architecture."),
  dResearchToDesign: diagram("dResearchToDesign", "08-research-to-design.svg", "Research to design opportunities.", "I + TEAM", 1000 / 475, "Retrospective diagram."),
  dListeningSession: diagram("dListeningSession", "09-listening-session.svg", "Listening Session: songs, albums and playlists come together in a session that can stay temporary or be saved.", "I", 1000 / 490, "Retrospective diagram. No original sketch of Listening Session exists."),
  dConceptEvolution: diagram("dConceptEvolution", "10-concept-evolution.svg", "From Listening Session to Moments.", "I + TEAM", 1000 / 425, "Retrospective diagram. Attribution is not exhaustive."),
  dMomentsFlow: diagram("dMomentsFlow", "11-moments-flow.svg", "One continuous listening experience: Say it, Hear it, Keep it.", "TEAM", 1000 / 410, "Retrospective diagram."),
  dPlaylistVsMoment: diagram("dPlaylistVsMoment", "12-playlist-vs-moment.svg", "Beyond prompted playlists: generation versus Moments.", "TEAM", 1000 / 395, "Conceptual comparison, not a comprehensive competitive feature audit."),
  dHumanAI: diagram("dHumanAI", "13-human-ai.svg", "Human-defined experience. AI-curated possibilities.", "I", 1000 / 410, "Personal framework for future inquiry, not a team-tested finding."),
  dEmergentIntention: diagram("dEmergentIntention", "14-emergent-intention.svg", "Intention can emerge through interaction.", "I", 1000 / 400, "Personal framework for future inquiry, not a team-tested finding."),
  dAestheticDiscovery: diagram("dAestheticDiscovery", "15-aesthetic-discovery.svg", "Within my aesthetic sensibility, beyond my existing knowledge.", "I", 1000 / 445, "Personal framework for future inquiry, not a team-tested finding."),

  /* ── Not yet cleared for publication / not exported ──────── */
  researchBrief: import.meta.env.DEV ? missing("researchBrief", "Redacted excerpt of the original research brief.", "TEAM", "Google Doc · Research Brief tab", "Not exported. Needs a redacted excerpt and permission before publication.") : hidden("researchBrief"),
  topLineAgency: import.meta.env.DEV ? missing("topLineAgency", "Original top line agency discussion.", "TEAM", "FigJam research board (node ids in local ASSETS.md)", "Exported privately to source-exports/. Contains participant material; pending redaction and permission.") : hidden("topLineAgency"),
  p03p04Notes: import.meta.env.DEV ? missing("p03p04Notes", "Cropped P03 and P04 observations from the Listening Context category board.", "I", "FigJam research board (node ids in local ASSETS.md)", "Not exported. Category board contains participant notes; needs redacted crop.") : hidden("p03p04Notes"),
  p02p01Notes: import.meta.env.DEV ? missing("p02p01Notes", "Cropped P02 and P01 notes about Liked Songs and preserving an AI DJ session.", "I", "FigJam research board (node ids in local ASSETS.md); interview notes", "Not exported. Needs redacted crop from the Library category board or interview notes.") : hidden("p02p01Notes"),
  wrappedBoard: import.meta.env.DEV ? missing("wrappedBoard", "Wrapped and personal meaning category board.", "I", "FigJam research board (node ids in local ASSETS.md)", "Not exported. Category board contains participant notes; needs redacted crop.") : hidden("wrappedBoard"),
  fieldGuide: import.meta.env.DEV ? missing("fieldGuide", "Redacted page of the original field study guide.", "I + TEAM", "Google Doc · Field study guide tab", "Not exported. Prompt wording also needs verification against this document.") : hidden("fieldGuide"),
  interviewStickies: import.meta.env.DEV ? missing("interviewStickies", "Redacted interview sticky notes.", "TEAM", "FigJam research board (node ids in local ASSETS.md)", "Not exported. Needs redaction and permission.") : hidden("interviewStickies"),
  categoryBoards: import.meta.env.DEV ? missing("categoryBoards", "The eight original category boards.", "I", "FigJam research board (node ids in local ASSETS.md)", "Not exported. Boards contain participant notes; need redacted crops.", 2) : hidden("categoryBoards"),
  themeBoards: import.meta.env.DEV ? missing("themeBoards", "Theme 1–3 synthesis boards.", "TEAM", "FigJam research board (node ids in local ASSETS.md)", "Full boards stay private (participant notes, quotes, teammate names). Rebuilt notes (board-notes.ts) are published instead.", 2) : hidden("themeBoards"),
  topLineBoards: import.meta.env.DEV ? missing("topLineBoards", "Confirmed, Challenged and Surprised boards.", "TEAM", "FigJam research board (node ids in local ASSETS.md)", "Exported privately to source-exports/. Pending privacy review.", 2) : hidden("topLineBoards"),
} satisfies Record<string, Asset>

export type AssetId = keyof typeof assets
