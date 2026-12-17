/**
 * Board notes, rebuilt as type for the portfolio (requested by Esther, 2026-12-17:
 * the board screenshots read as blurry; rebuilt sticky notes replace them, for
 * portfolio display only).
 *
 * Every string below is transcribed verbatim from the original FigJam boards
 * (Theme 1–3 boards, Top Line "Challenged" board). Nothing is added or reworded.
 * Only notes signed by Esther, or unsigned team cards, are included: no
 * participant observations, participant quotes or teammate-signed notes.
 * Omitted from the source crops: one empty card, one "natural + casual listening
 * session" card and one "curatorial point of view" circle label.
 *
 * Rendered with the label "Reconstruction · text verbatim from the original board".
 */
import type { Who } from "./types"

export interface FramingNote {
  kind: "framing"
  /** Paragraphs; **bold** spans mark the original emphasis. */
  body: string[]
  decision: string
  who: Who
}

export interface CodeNote {
  kind: "code"
  code: string
  name: string
  /** Extra definition lines under the name, as on the original note. */
  definition?: string[]
  in: string
  out: string
  /** Struck through on the original board (dropped during coding). */
  struck?: boolean
  who: Who
}

export interface AssumptionNote {
  kind: "assumption"
  heading: string
  body: string
  who: Who
}

export interface CardNote {
  kind: "card"
  title: string
  /** Paragraphs; **bold** spans mark the original emphasis. */
  body: string[]
  who: Who
}

export type BoardNote = FramingNote | CodeNote | AssumptionNote | CardNote

/** A single code note from a theme board, by its number ("22", "03"…). */
export const codeNote = (theme: keyof typeof themeBoardNotes, id: string) =>
  themeBoardNotes[theme].find((n): n is CodeNote => n.kind === "code" && n.code.endsWith(id))!

/** Esther's synthesis-board note (FigJam synthesis board), verbatim. */
export const translationGapNote: CardNote = {
  kind: "card",
  title: "There’s a huge translation gap between users and Spotify/system",
  body: [
    "Users express their listening intentions through **subjective feelings, moods, and desired experiences**, while music platforms primarily organize discovery around **static listening history, predefined categories, genres, and known musical references**.",
    "As a result, users struggle to **translate** what they want to experience into something the system can understand, surface, and retrieve.",
  ],
  who: "I",
}

export const themeBoardNotes: Record<"theme-01" | "theme-02" | "theme-03", BoardNote[]> = {
  "theme-01": [
    {
      kind: "framing",
      body: [
        "Participants choose music for what the **moment needs:** shifting their state, the attention a task leaves free, the stage of life they're in. Even the appetite for new music changes with the moment; the tighter the attention, the more they want the familiar. Spotify, meanwhile, logs every play as taste.",
      ],
      decision: "Should the future platform treat **context** as a layer separate from lasting taste? Should novelty be set per person or per moment?",
      who: "I",
    },
    {
      kind: "code",
      code: "code 22",
      name: "Mood Matching:",
      definition: [
        "Music reflects how I feel.",
        "Choosing music that aligns with the listener's existing mood, emotional state, or the atmosphere of a situation.",
      ],
      in: "Participants select music to reflect, complement, or resonate with how they already feel or the atmosphere they are experiencing.",
      out: "Participants intentionally use music to change, amplify, reduce, or regulate their emotional or cognitive state, rather than simply match it.",
      who: "I",
    },
    {
      kind: "code",
      code: "code 03",
      name: "Music as State & Experience Regulation",
      definition: ["• Music changes or manages how I feel."],
      in: "Using music to intentionally influence, maintain, amplify, or regulate emotional, cognitive, or physiological states.",
      out: "Participants choose music solely because it matches their existing mood or surroundings, without describing an intended effect on their state or experience.",
      who: "I",
    },
    {
      kind: "code",
      code: "code 02",
      name: "Activity-based selection in Spotify",
      in: "Participants choose music based on activities or situations, such as studying, driving, exercising, or commuting.",
      out: "Participants describe general music preferences without connecting them to a specific activity or context.",
      who: "I",
    },
    {
      kind: "code",
      code: "code 05",
      name: "Novelty seeking",
      in: "Participants actively seek new songs, unfamiliar artists, or different musical styles and express a desire for musical discovery.",
      out: "Participants primarily replay existing favorites without expressing an interest in discovering something new.",
      who: "I",
    },
  ],
  "theme-02": [
    {
      kind: "framing",
      body: [
        "Listeners describe what they want in terms of groove, texture, energy and atmosphere, often mixing across genres. The system answers with genre labels and popularity.",
      ],
      decision: "What language should listeners use to tell the platform what they want?",
      who: "I",
    },
    {
      kind: "code",
      code: "Code 06",
      name: "Aesthetic continuity",
      in: "Participants seek connections between songs based on shared groove, energy, texture, mood, or atmosphere, even across different genres.",
      out: "Participants describe musical similarity only through genre labels, without mentioning shared aesthetic qualities.",
      who: "I",
    },
    {
      kind: "code",
      code: "Code11",
      name: "Aesthetic recommendation mismatch",
      in: "Participants describe recommendations that are technically related to their preferences but fail to match the intended mood, groove, energy, texture, or aesthetic direction.",
      out: "Participants are disappointed only because recommendations are repetitive or contain too many previously heard songs, without describing an aesthetic mismatch.",
      struck: true,
      who: "I",
    },
  ],
  "theme-03": [
    {
      kind: "framing",
      body: [
        "Participants want control but won't spend too much extra effort on it. They want a curator with taste, one that sometimes challenges theirs, but they dislike a talking AI persona.",
      ],
      decision: "What role should AI play, how much initiative should it take, and where should the controls live?",
      who: "I",
    },
    {
      kind: "code",
      code: "Code 08",
      name: "Explicit recommendation steering",
      in: "Participants actively guide recommendations through prompts, keywords, reference songs, or specific descriptions of what they want to hear.",
      out: "Participants passively accept algorithmic recommendations without explicitly communicating their preferences.",
      who: "I",
    },
    {
      kind: "code",
      code: "Code 10",
      name: "Desired AI autonomy",
      in: "Participants express preferences about how independently or proactively AI should participate in music selection, including whether it should act as a tool, assistant, or curator.",
      out: "Participants evaluate individual songs or genres without discussing the AI system's role, initiative, or level of control.",
      who: "I",
    },
    {
      kind: "code",
      code: "Code 14",
      name: "Temporary listening assembly",
      in: "Participants want to combine songs, albums, playlists, or other music sources for a temporary listening experience without creating a permanent playlist.",
      out: "Participants create and maintain a playlist intended for repeated or long-term use.",
      who: "I",
    },
    {
      kind: "code",
      code: "Code 12",
      name: "Low-effort saving",
      in: "Participants use Liked Songs or other quick-saving methods to avoid the time and effort required to organize playlists or collections.",
      out: "Participants intentionally spend time sorting, categorizing, or curating their music collections.",
      who: "I",
    },
  ],
}

/** Top Line report, "Challenged" board: the two unsigned team cards. */
export const toplineChallengedNotes: AssumptionNote[] = [
  {
    kind: "assumption",
    heading: "Assumption 2 (Ownership): Taking part in an interactive experience makes listening data feel like the listener's own.",
    body: "Wrapped reports how much; participants measure music by what it was attached to. Enjoyment of the stats is real but shallow. The evidence leans toward meaning and authorship over purely interactivity.",
    who: "TEAM",
  },
  {
    kind: "assumption",
    heading: "Assumption 3 (Identity): Music helps Gen Z express who they are, connect with others and work out who they are becoming.",
    body: "Gen Z listeners treat music as social when they share a room or a close circle, and they avoid Spotify’s feed-style social features. This answers our question about how listeners decide which parts of their musical identity to show, and to whom. It confirms our assumption that listeners curate what they share, and that discovery usually begins outside Spotify, though through friends, bandmates and carpools rather than TikTok or Instagram. We think this happens because music only works as a social signal when the listener knows the audience: in a room or a close circle, context is shared and the reaction is immediate, while a feed exposes their taste to people who might judge it without that context. That is why they send a song with a message to one person, compare Wrapped only with close friends, and turn off their listening activity while still looking at others’.",
    who: "TEAM",
  },
]
