/**
 * Section 09 — Critical Reflection & Future Inquiry.
 * Approved by Esther for publication (2026-12-17). Copy from CONTENT.md.
 */
import type { AssetId } from "./assets"
import type { Block, Section, Who } from "./types"

export const reflection = {
  section: { number: "09", id: "reflection", title: "Critical Reflection & Future Inquiry", status: "approved" } satisfies Section,

  learned: {
    label: "What I Learned",
    who: "I",
    lead: "Understanding people without reducing them to patterns.",
    paragraphs: [
      "I entered this project with a strong interest in how technology shapes our relationship with music, emotion, and personal taste.",
      "Through research, I realized how differently people experience music, even when their listening behaviors appear similar. What I initially understood through my own aesthetic and emotional experiences became more complex as I encountered other people's intentions, habits, and expectations.",
      "This project taught me to treat my personal experience as a starting point for inquiry, rather than a universal understanding of others.",
      "More importantly, I began to question whether understanding a person necessarily means being able to predict their behavior.",
    ],
  } satisfies Block,

  /** Personal frameworks: future inquiry, not team-tested findings. */
  frameworks: [
    {
      label: "Human Agency & AI Autonomy",
      who: "I",
      lead: "Agency is not the same as total control.",
      paragraphs: [
        "I do not believe that giving people more controls necessarily gives them more agency. Having to constantly configure, correct, and manage a system can itself become a burden.",
        "In a music experience, I want listeners to have the freedom to define how they engage with music, while allowing AI to exercise its own curatorial judgment in suggesting what they might hear.",
        "I am interested in an AI that does not simply mirror existing preferences, but introduces new possibilities while respecting the listener's intention.",
        "The boundary matters: AI can suggest music, but it should not decide what an experience means to someone.",
      ],
      diagram: "dHumanAI" as AssetId,
    },
    {
      label: "Contextual Intelligence, Privacy & Trust",
      who: "I",
      lead: "Being understood should not mean being constantly observed.",
      paragraphs: [
        "During our design process, we explored how contextual information from other devices and applications could help listeners establish a Moment with less effort.",
        "However, I remain personally uncomfortable with the idea of a system continuously interpreting my surroundings, activities, or emotional state.",
        "A system may create the feeling of being understood while making it difficult to recognize how much control we actually have over its interpretation of our lives.",
        "Looking back, I would question not only how accurately a system understands context, but also whether it should have access to that context in the first place.",
        "Our team did not sufficiently explore privacy and consent during this project. In a future iteration, I would prioritize transparent, voluntary, and reversible ways of sharing contextual information.",
      ],
      diagram: undefined,
    },
    {
      label: "Beyond Language & Emergent Intention",
      who: "I",
      lead: "Having an intention is not the same as being able to articulate it.",
      paragraphs: [
        "One of the limitations I see in language-based interaction is that not everything we feel can be accurately described through words.",
        "When I listen to music, I often experience connections between sound, images, atmosphere, movement, and emotion. Translating these experiences into a prompt can feel restrictive, especially when the feeling itself is still taking shape.",
        "Sometimes, I only discover what I want after encountering something that resonates with me.",
        "This makes me interested in designing interactions that do not require people to fully understand or articulate their intentions in advance, but allow those intentions to emerge through exploration.",
      ],
      diagram: "dEmergentIntention" as AssetId,
    },
    {
      label: "Developing Aesthetic Sensibility",
      who: "I",
      lead: "Beyond what I know, without losing what resonates with me.",
      paragraphs: [
        "What I value most about discovering music is not simply finding something new. It is encountering something unfamiliar that still feels deeply connected to my aesthetic sensibility.",
        "I want technology to support this kind of discovery rather than endlessly reinforce what I already like.",
        "An AI curator could offer its own perspective, reveal unexpected relationships between musical qualities, and help me understand why certain recommendations might be worth exploring.",
        "For me, personalization should not be limited to predicting existing preferences. It should also create opportunities for those preferences to evolve.",
      ],
      diagram: "dAestheticDiscovery" as AssetId,
    },
  ] as (Block & { diagram?: AssetId })[],

  /** Privacy questions (IMPLEMENTATION.md). Future inquiry. */
  privacyQuestions: {
    label: "Privacy questions for a future iteration",
    who: "I" as Who,
    items: [
      { name: "Awareness", question: "What information?" },
      { name: "Consent", question: "What may I share?" },
      { name: "Interpretation", question: "Can I challenge the interpretation?" },
      { name: "Reversibility", question: "Can I withdraw or remove it?" },
    ],
  },

  /** Future modalities (IMPLEMENTATION.md). Future exploration, not implemented features. */
  modalities: {
    label: "Future modalities · exploration, not implemented",
    who: "I" as Who,
    items: ["Say it", "Show it", "Play it", "Shape it"],
  },

  limitations: {
    label: "Research Limitations",
    who: "TEAM",
    paragraphs: [
      "Our study involved 14 Gen Z Spotify users between the ages of 18 and 25. While the interviews provided detailed insights into individual listening experiences, they cannot represent the full diversity of Gen Z listeners.",
      "Our research also left several questions unresolved, including whether the desire for discovery depends more on individual preferences, situational needs, or the development of musical taste.",
      "The final Moments prototype remains a conceptual design response. Its usability, recommendation quality, and long-term influence on listening behavior have not been validated through this project.",
    ],
  } satisfies Block,

  differently: {
    label: "What I Would Do Differently",
    who: "I",
    paragraphs: [
      "If I were to continue this research, I would spend more time studying how listening intentions change over time, rather than relying primarily on individual interview sessions.",
      "I would also explore nonverbal ways of expressing musical intentions, evaluate the cognitive effort required to guide AI, and investigate how contextual personalization can respect privacy and genuine user autonomy.",
      "Rather than measuring success only through recommendation accuracy or engagement, I would be interested in whether the experience helps people feel understood, discover something meaningful, and retain a sense of ownership over their relationship with music.",
    ],
  } satisfies Block,

  /** Future methods (IMPLEMENTATION.md). */
  methods: {
    label: "Future methods",
    who: "I" as Who,
    items: [
      "Longitudinal diary study",
      "Comparative discovery experiments",
      "Multimodal prototype testing",
      "Usability and cognitive effort",
      "Consent and trust research",
      "Longitudinal personalization study",
    ],
  },

  closing: {
    label: "Closing Statement",
    who: "I" as Who,
    question: "How can technology expand human sensitivity, rather than simply optimize human behavior?",
    paragraphs: [
      "This project is part of my ongoing exploration of how technology mediates human experience, personal expression, and aesthetic development.",
    ],
  },
}
