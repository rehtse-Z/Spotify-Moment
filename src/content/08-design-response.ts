/** Section 08 — Annotated Design Response. Copy verbatim from CONTENT.md (approved). */
import type { AssetId } from "./assets"
import type { Block, Section, Who } from "./types"

export interface Decision {
  marker: "A" | "B" | "C" | "D"
  who: Who
  title: string
  screens: AssetId[]
  decision: string[]
  evidence: string
  tradeoffLabel: string
  tradeoff: string
  contribution?: { who: Who; text: string }
  refs: string[]
}

export const designResponse = {
  section: { number: "08", id: "design-response", title: "Annotated Design Response", status: "approved" } satisfies Section,

  intro: {
    label: "Final Design Introduction",
    who: "TEAM" as Who,
    name: "Moments.",
    tagline: "Shape the experience, not just the playlist.",
    paragraphs: [
      "Moments reimagines music listening as an experience that can be expressed, shaped, and remembered. Instead of requiring listeners to define exactly what they want before listening, it allows their intentions to evolve through an ongoing interaction with music.",
      "The experience unfolds through three interconnected touchpoints: Say it, Hear it, and Keep it.",
    ],
  },
  flowDiagram: "dMomentsFlow" as AssetId,

  /** Prototype scenario, not a participant quote. */
  scenario: {
    label: "Prototype scenario · Rainy night drive",
    who: "TEAM" as Who,
    text: "Driving home after a late shift. It’s raining. I want it moody, like the end credits of a film. Not too many words.",
    note: "Scenario written for the prototype, not a participant quote.",
  },

  touchpoints: [
    {
      id: "say-it",
      label: "Say it.",
      who: "TEAM",
      lead: "Start with a feeling, not a category.",
      paragraphs: [
        "Listeners begin by describing what they want to experience in their own words. They can optionally add a reference song or a photograph to communicate qualities that may be difficult to express through language alone.",
        "Instead of requiring a structured form, Moments brings these different inputs together within a single description. Underlined phrases make the system's interpretation visible and open to adjustment.",
      ],
      screens: ["b03", "b04", "b08"] as AssetId[],
    },
    {
      id: "hear-it",
      label: "Hear it.",
      who: "TEAM",
      lead: "Let the music become the feedback.",
      paragraphs: [
        "Rather than asking listeners to confirm every aspect of their intention before playback, Moments allows them to begin listening and refine the experience as it unfolds.",
        "In the prototype, listeners can revisit an interpreted word such as “moody,” explore alternative meanings, and adjust the musical direction. The queue responds to their selection, with an option to undo the change.",
      ],
      screens: ["b09", "b10", "b11"] as AssetId[],
    },
    {
      id: "keep-it",
      label: "Keep it.",
      who: "TEAM",
      lead: "Remember more than the song.",
      paragraphs: [
        "When listeners like a song within a Moment, the design associates it with the context in which it was discovered.",
        "Through Liked Songs, listeners can revisit the original description, contextual details, and musical qualities associated with that experience. They can add a personal note or replay the Moment, preserving not only the music but also what made it meaningful.",
      ],
      screens: ["b12", "b13", "b14"] as AssetId[],
    },
  ] as (Block & { id: string; screens: AssetId[] })[],

  /** Full B01–B14 flow. Replay on B14 returns to Hear it. */
  flow: {
    label: "Full flow · B01–B14",
    who: "TEAM" as Who,
    screens: ["b01", "b02", "b03", "b04", "b05", "b06", "b07", "b08", "b09", "b10", "b11", "b12", "b13", "b14"] as AssetId[],
    optional: ["b05", "b07"] as AssetId[],
    loopNote: "Replay the moment on B14 returns to Hear it.",
  },

  labels: { decision: "Design Decision", evidence: "Supporting Evidence" },

  decisions: [
    {
      marker: "A",
      who: "I + TEAM",
      title: "Introduce a listening format, not another collection.",
      screens: ["b02"],
      decision: [
        "We introduced Moment as a new listening format within Spotify's familiar creation flow. Rather than replacing playlists, the design extends the existing ecosystem to support listening experiences shaped around immediate intentions.",
      ],
      evidence: "P02 wanted to combine an album and a playlist without creating another permanent collection, while P01 wanted to preserve an AI DJ listening experience. These observations revealed a distinction between organizing music and creating a listening experience.",
      tradeoffLabel: "Trade-off",
      tradeoff: "Introducing another listening format creates additional complexity within Spotify's existing product structure. Placing Moment alongside familiar creation options was intended to reduce the learning curve, although its distinction from a Prompted Playlist would still need to be evaluated.",
      contribution: {
        who: "I",
        text: "This decision originated from my Listening Session concept, which explored a more flexible and lower-commitment alternative to traditional playlist creation.",
      },
      refs: ["P02", "P01", "Code 14"],
    },
    {
      marker: "B",
      who: "TEAM",
      title: "Make subjective intentions expressible.",
      screens: ["b04", "b08"],
      decision: [
        "We chose a single, open-ended input that accommodates descriptions, reference songs, and photographs, rather than requiring listeners to select from predefined categories or complete multiple configuration steps.",
        "The system's interpretation is surfaced through underlined phrases, allowing listeners to revisit the meaning of their own words.",
      ],
      evidence: "P06 described musical experiences through groove, texture, and energy across genres. P02 refined searches by adding descriptive words, while P01 used situational descriptions and reference songs to guide recommendations.",
      tradeoffLabel: "Trade-off",
      tradeoff: "Open-ended expression offers greater flexibility, but it can also create ambiguity and place the burden of articulation on the listener. Optional musical and visual references were intended to offer alternative ways of expressing an intention.",
      refs: ["P06", "P02", "P01", "Code 06", "Code 08"],
    },
    {
      marker: "C",
      who: "TEAM",
      title: "Refine through listening rather than configuration.",
      screens: ["b10", "b11"],
      decision: [
        "We moved recommendation refinement into the listening experience itself. Instead of asking listeners to fully define their musical preferences before playback, the design allows them to hear an initial interpretation, adjust it, and undo changes.",
      ],
      evidence: "Participants frequently corrected recommendations through skipping, requeuing, or refining their searches. P05 envisioned recommendations that could adapt through feedback, while P03 wanted an AI curator capable of introducing unexpected music without losing aesthetic relevance.",
      tradeoffLabel: "Trade-off",
      tradeoff: "Allowing the system to propose an initial interpretation reduces upfront effort, but it also introduces the possibility of an unsuitable recommendation. Accessible refinement and reversible changes become important for maintaining the listener's agency.",
      refs: ["P05", "P03", "Code 08", "Code 10"],
    },
    {
      marker: "D",
      who: "TEAM",
      title: "Preserve experiences, not only listening data.",
      screens: ["b14"],
      decision: [
        "We extended the familiar action of liking a song to preserve the context in which it became meaningful. Instead of introducing an entirely separate journaling task, the design connects personal memories to music through an existing listening behavior.",
      ],
      evidence: "Participants associated music with relationships, emotional experiences, and particular periods of their lives. Some found Wrapped's statistics entertaining but disconnected from the personal meaning behind their listening history.",
      tradeoffLabel: "Retrospective Trade-off",
      tradeoff: "Preserving contextual information could make music more meaningful when revisited, but it also raises questions about which information should be retained, how it is accessed, and whether listeners have explicitly agreed to save it.",
      refs: ["Code 18", "A2", "D02"],
    },
  ] satisfies Decision[],

  /**
   * Interactive reconstruction of Hear it (B10 → B11) and Keep it (B12 → B14).
   * Only documented queues are used. "Lighter tonight" has no documented queue.
   * No audio, live recommendations or AI.
   */
  moody: {
    label: "Interactive reconstruction · Hear it",
    who: "TEAM" as Who,
    provenance: "Reconstruction of documented prototype states. No audio, live recommendations or AI.",
    word: "moody",
    options: [
      { id: "last", name: "Like last time", hint: "soft, hazy, few words", queue: [
        { title: "Intro", artist: "The xx" },
        { title: "Space Song", artist: "Beach House" },
        { title: "Garden Song", artist: "Phoebe Bridgers" },
      ] },
      { id: "darker", name: "Darker tonight", hint: "low, heavy, slower", queue: [
        { title: "Re: Stacks", artist: "Bon Iver" },
        { title: "Lilac Wine", artist: "Jeff Buckley" },
        { title: "Black Car", artist: "Beach House" },
      ] },
      { id: "lighter", name: "Lighter tonight", hint: "warm, a little hopeful", queue: null },
    ] as { id: string; name: string; hint: string; queue: { title: string; artist: string }[] | null }[],
    lighterNote: "The prototype includes this option, but its resulting queue is not documented, so no songs are shown.",
    undo: "Undo",
    likeTarget: "Re: Stacks",
    memory: {
      moment: "Rainy night drive",
      phrase: "“Moody, like the end credits of a film. Not too many words.”",
      liked: "11:52 pm",
      weather: "Raining",
      where: "Driving home",
      qualities: ["low", "heavy", "slower"],
      note: "Add a note…",
      replay: "Replay the moment",
      photo: "Your photo",
      disclaimer: "Storage, retention and privacy were not implemented.",
    },
  },

  beyond: {
    label: "Beyond Prompted Playlists",
    who: "TEAM",
    lead: "The distinction is not simply how music is generated, but what the interaction is designed around.",
    paragraphs: [
      "While playlist generation focuses on producing a collection of music, Moments explores the listening experience as an evolving relationship between intention, interpretation, and personal meaning.",
      "The design is intended to support not only finding music, but also experiencing it, responding to it, and remembering why it mattered.",
    ],
  } satisfies Block,
  beyondDiagram: "dPlaylistVsMoment" as AssetId,

  status: {
    label: "Prototype Status",
    who: "TEAM",
    paragraphs: [
      "Moments is a conceptual interaction design prototype. It demonstrates how a more intention-driven listening experience might work, rather than a production-ready recommendation system. Its usability, recommendation quality, and long-term impact on listening behavior remain to be evaluated.",
    ],
  } satisfies Block,

  /** Scope (IMPLEMENTATION.md). */
  scope: {
    shown: ["Natural-language input", "References", "Contextual suggestions", "Mood refinement", "Queue and undo", "Contextual likes", "Replay"],
    unvalidated: ["Algorithm performance", "Multimodal processing", "Permissions", "Retention", "Usability", "Playback implementation"],
    notInDemo: ["Explicit taste profile toggle", "Multi-source album / playlist mixing"],
  },
}
