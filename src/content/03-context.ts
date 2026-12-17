/** Section 03 — Context & Research Questions. Copy verbatim from CONTENT.md (approved). */
import type { AssetId } from "./assets"
import type { Block, Section, Who } from "./types"

export const context = {
  section: { number: "03", id: "context", title: "Context & Research Questions", status: "approved" } satisfies Section,

  inquiry: {
    label: "Personal Inquiry",
    who: "I" as Who,
    text: "How can technology understand us without defining us?",
  },

  motivation: {
    label: "Personal Motivation",
    who: "I",
    paragraphs: [
      "Music is deeply connected to how I experience the world, understand myself, and develop my aesthetic sensibility. It is not only something I consume, but also a medium through which I feel, remember, and create.",
      "As someone who actively explores music, I often found Spotify's recommendations familiar but rarely surprising in ways that resonated with me. I wanted to encounter music beyond what I already knew, without losing the aesthetic connection that made it meaningful to me.",
      "This led me to question how music platforms interpret our listening behavior, shape our expectations, and influence our relationship with music and ourselves.",
    ],
  } satisfies Block,

  secondaryResearch: {
    label: "Secondary Research",
    who: "I",
    paragraphs: [
      "As part of our secondary research, I examined Spotify's evolving approach to AI personalization, particularly the shift from interpreting listening behavior to allowing listeners to express their intentions directly.",
      "Features such as AI DJ Requests, Prompted Playlists, and Taste Profile led me to consider a further possibility: personalization as an ongoing negotiation between the listener and the system.",
    ],
  } satisfies Block,

  framework: {
    label: "Personalization Framework",
    who: "I" as Who,
    diagram: "dPersonalization" as AssetId,
    stages: [
      {
        name: "Implicit Personalization",
        tagline: "AI interprets my behavior.",
        body: "The system infers what listeners might want from their past behavior.",
      },
      {
        name: "Explicit Personalization",
        tagline: "I express my intention.",
        body: "Listeners communicate what they want instead of relying entirely on behavioral inference.",
      },
      {
        name: "Negotiated Personalization",
        tagline: "I shape how AI interprets me.",
        body: "AI proposes an interpretation, while listeners retain the ability to accept, question, or reshape it.",
        note: "My proposed model, not Spotify's confirmed mechanism.",
      },
    ],
  },

  secondaryQuestion: {
    label: "Secondary Research Question",
    who: "I" as Who,
    text: "What kind of control makes users feel genuinely understood, rather than merely responsible for correcting the algorithm?",
  },

  researchBrief: "researchBrief" as AssetId,

  assumptions: {
    label: "Starting Assumptions",
    who: "TEAM" as Who,
    intro: "Rather than treating these ideas as established facts, we entered the field with four assumptions to examine through our research.",
    items: [
      { id: "A1", name: "Agency", text: "Gen Z wants Spotify to understand their taste without defining it for them." },
      { id: "A2", name: "Ownership", text: "Interacting with listening data makes it feel like their own." },
      { id: "A3", name: "Identity", text: "Music helps Gen Z express who they are, connect with others, and explore who they are becoming." },
      { id: "A4", name: "Adjacent Platforms", text: "Music discovery and sharing increasingly happen outside Spotify." },
    ],
  },

  myAssumption: {
    label: "My Initial Assumption",
    who: "I",
    lead: "Sense of curation is a precondition for sharing.",
    paragraphs: [
      "I initially believed that listeners would feel more connected to music they had actively curated, and that this sense of ownership would make them more willing to share it.",
    ],
  } satisfies Block,

  questions: {
    label: "Research Questions",
    who: "TEAM" as Who,
    intro: "To examine these assumptions, we developed three research questions that guided our fieldwork.",
    items: [
      { id: "RQ1", name: "Agency", text: "When does Spotify make listeners feel understood, when does it make them feel misrepresented, and what do they do to take back control when it gets them wrong?" },
      { id: "RQ2", name: "Ownership", text: "How, if at all, does interacting with their listening data change the way listeners relate to it and decide whether to share it?" },
      { id: "RQ3", name: "Identity", text: "How do listeners decide which parts of their musical identity to show, and to whom?" },
    ],
  },
}
