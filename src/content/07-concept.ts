/** Section 07 — Individual Design & Concept Evolution. Copy verbatim from CONTENT.md (approved). */
import type { AssetId } from "./assets"
import type { Block, Section, Who } from "./types"

export const concept = {
  section: { number: "07", id: "concept", title: "Individual Design & Concept Evolution", status: "approved" } satisfies Section,

  researchToDesign: {
    label: "Research to Design",
    who: "I + TEAM",
    paragraphs: [
      "Our research revealed that listening is shaped by more than musical preference. It is influenced by what people need in the moment, how they express subjective feelings, and how much control they want over the experience.",
      "Rather than immediately redesigning Spotify as a whole, we explored different interaction mechanisms that could address these needs within its existing ecosystem.",
    ],
  } satisfies Block,
  researchToDesignDiagram: "dResearchToDesign" as AssetId,

  individual: {
    label: "Individual Exploration",
    who: "I",
    lead: "What should count as my taste?",
    paragraphs: [
      "Listening to music for a particular activity does not necessarily mean that the music reflects one's personal aesthetic preferences. Based on this finding, I explored how listeners could distinguish situational listening from the music they wanted to shape their future recommendations.",
      "I wanted to give listeners greater control over how their musical taste evolves, without restricting their freedom to explore unfamiliar music.",
    ],
  } satisfies Block,

  modes: {
    label: "Exploring / Focused Taste",
    who: "I" as Who,
    items: [
      { name: "Focused Taste", text: "A listening mode designed around the musical preferences listeners have chosen to maintain and develop. Listening sessions contribute to their taste profile by default." },
      { name: "Exploring", text: "A mode that allows listeners to discover unfamiliar music without automatically incorporating every listening activity into their core taste profile." },
    ],
  },

  /** Original exploration screens, light and dark. */
  screens: {
    light: ["lightFocusedHome", "lightExploringHome", "lightYourTaste", "lightLibraryFocused", "lightLibraryExploring"] as AssetId[],
    dark: ["darkFocusedHome", "darkExploringHome", "darkYourTaste", "darkLibraryFocusedBefore", "darkLibraryExploringBefore"] as AssetId[],
  },

  tasteControl: {
    label: "Taste Profile Control",
    who: "I",
    paragraphs: [
      "Beyond switching between listening modes, I explored a more explicit form of taste management. Listeners could choose which playlists should influence future recommendations while keeping excluded music in their library.",
      "The intention was to separate access to music from the system's interpretation of personal taste.",
    ],
  } satisfies Block,

  /**
   * Interactive reconstruction of the documented Study Mix states
   * (Figma 190:1988 → 190:2035, 193:1902/193:1920 → 190:2082/190:2119).
   * Only Study Mix toggles. Other playlists stay as documented.
   */
  studyMix: {
    label: "Early design · not in final demo",
    who: "I" as Who,
    heading: "Make your taste yours.",
    subheading: "Choose which playlists count toward future recommendations.",
    countsLabel: "Counts toward your taste",
    notCountedLabel: "Not counted toward your taste",
    playlists: [
      { name: "Late Night Jazz", meta: "Jazz · Neo-soul", counts: true, toggleable: false },
      { name: "My Essentials", meta: "Alternative · Electronic", counts: true, toggleable: false },
      { name: "Experimental Sounds", meta: "Ambient · Sound art", counts: false, toggleable: false },
      { name: "New Discoveries", meta: "Various genres", counts: false, toggleable: false },
      { name: "Study Mix", meta: "Focus · Instrumental", counts: false, toggleable: true },
    ],
    movedIn: "Study Mix now counts toward your taste.",
    movedOut: "Excluded playlists stay in your library.",
    unchanged: "Your library and history are unchanged.",
    provenance: "Interactive reconstruction of documented prototype states. Music stays accessible either way.",
  },

  tradeoff: {
    label: "Retrospective Design Trade-off",
    who: "I",
    paragraphs: [
      "Although this exploration offered more explicit control, it also introduced additional decisions about how listening activity should be interpreted. Looking back, the distinction between exploring unfamiliar music and influencing one's musical taste does not necessarily need to be tied to two separate modes.",
      "This remains an early design exploration rather than a feature implemented in our final Moments prototype.",
    ],
  } satisfies Block,

  listeningSession: {
    id: "listening-session",
    label: "Listening Session",
    who: "I" as Who,
    lead: "Listening without the commitment of collecting.",
    paragraphs: [
      "Two observations directly inspired my initial concept. One participant wanted to combine an album and a playlist without creating a new playlist, while another wanted to preserve an AI DJ session that was difficult to revisit.",
      "These experiences led me to question whether every listening experience needed to become a permanent music collection.",
      "I proposed Listening Session as a flexible, low-commitment format that would allow listeners to bring together songs, albums, and playlists for an immediate listening experience.",
      "Rather than replacing the familiar mental model of a playlist, I wanted to extend it into something more fluid. A session could remain temporary, be saved for future listening, or contribute to the listener's taste profile by choice.",
    ],
  },
  listeningSessionDiagram: "dListeningSession" as AssetId,

  principles: {
    label: "Design Principles",
    who: "I" as Who,
    items: [
      { name: "Familiar structure, flexible composition.", text: "Preserve a familiar list-based mental model while allowing multiple music sources to coexist in a single listening experience." },
      { name: "Low commitment, low cognitive load.", text: "Let listeners begin an experience without requiring them to create, organize, or maintain another permanent collection." },
      { name: "Situational intent, lasting taste.", text: "Give listeners the ability to decide whether a temporary listening experience should contribute to their long-term musical preferences." },
    ],
  },

  evolution: {
    label: "Concept Evolution",
    who: "I + TEAM",
    paragraphs: [
      "As our team developed the Listening Session concept further, its focus expanded beyond combining music sources.",
      "We began exploring how listeners could express their intentions, refine the system's interpretation, and preserve the personal meaning of a listening experience.",
      "The resulting concept evolved into Moments.",
    ],
  } satisfies Block,
  evolutionDiagram: "dConceptEvolution" as AssetId,
  /** Team evolution steps (IMPLEMENTATION.md). Not exhaustive. */
  evolutionSteps: {
    note: "Attribution is not exhaustive. Individual contributions to the final UI are not fully documented, and no contribution should be inferred as absent.",
    steps: [
      { who: "Esther", title: "Listening Session", body: "Flexible session, multiple music sources, optional taste contribution.", personal: true },
      { who: "Ruby", title: "Express intention", body: "Descriptive prompt, editable keywords and musical references." },
      { who: "Ruby + Echo", title: "Context suggestions", body: "Explore contextual suggestions from devices or apps." },
      { who: "Team synthesis", title: "Moments", body: "Say it. Hear it. Keep it." },
    ],
  },

  prototypeA: {
    label: "Prototype Iteration A",
    who: "TEAM" as Who,
    lead: "Reducing interaction overhead.",
    paragraphs: [
      "The revised flow explored how to simplify the creation and refinement of a Moment. Instead of asking listeners to define every musical characteristic through separate steps, the experience brought descriptions, references, and contextual information into a more unified input.",
    ],
    screens: ["a01", "a01b", "a02", "a03"] satisfies AssetId[],
    reference: "Selected screens from the revised Moments flow. The complete prototype flow and design annotations are available in our original design file.",
    referenceUrl: "https://www.figma.com/design/6gOrxFV42KO7xTeH23lrmT/IxD-481-Design?node-id=236-2779",
    facts: ["Revised after critique (Dec 7)", "10 steps", "Single entry", "Underline readback", "Fewer forms", "Music confirmation"],
  },

  prototypeB: {
    label: "Prototype Iteration B",
    who: "TEAM" as Who,
    lead: "One continuous listening experience.",
    paragraphs: [
      "The next iteration organized Moments around three interconnected touchpoints: expressing an intention, experiencing and refining the music, and preserving what made the experience meaningful.",
      "Rather than treating each function as a separate task, the prototype connected them within the natural progression of listening.",
    ],
    screens: ["b01", "b03", "b09", "b14"] satisfies AssetId[],
    facts: ["Three touchpoints", "14 states"],
  },

  unresolved: {
    label: "Design Evolution & Unresolved Questions",
    who: "I + TEAM",
    paragraphs: [
      "While explicit taste-profile controls remained part of my early design exploration, the final prototype focused more closely on how listeners create, refine, and remember an individual listening experience.",
      "The original idea of saving a session also evolved. Rather than preserving only a collection of songs, we explored how a Moment could retain the feelings, personal context, and memories associated with music.",
      "However, the question of how situational listening should influence long-term personalization remained unresolved. This is an area I would revisit in future iterations.",
    ],
  } satisfies Block,
}
