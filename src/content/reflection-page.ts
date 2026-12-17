/**
 * The separate course reflection page (/reflection/).
 * Body copied exactly from spotify-portfolio-handoff/COURSE-REFLECTION.md.
 * Do not rewrite. It is separate from the website's Section 09.
 */
export const reflectionPage = {
  /** Submission cover (Esther, 2026-12-17): full name and "Fall 2026" as she wrote them. */
  name: "Esther Zhou",
  course: "DES 481 / Fall 2026",
  kind: "Portfolio submission",
  projectLabel: "Project",
  projectTitle: "Listening as a Lived Experience.",
  projectSubtitle: "A qualitative inquiry into how technology mediates our relationship with music.",
  metadata: "DES 481 / Fall 2026 / Listening as a Lived Experience.",
  titleLabel: "Title",
  /** Approved by Esther (2026-12-17). */
  title: "Individual Reflection",
  bodyLabel: "Reflection",
  body: [
    "This was the first time I went through a research-to-design project so clearly from start to finish. I learned a lot about dividing work within a team, conducting research, and tracing findings step by step into design. It made my thinking more organized, and I now understand how each design decision was derived.",
    "The project also revealed my interests in research and design questions, along with my strengths and weaknesses at each stage. It inspired ideas, too, like building small agents and tools to manage research assets, ideas, and turning points.",
    "I realized the process isn't linear. It's a loop of hypothesizing, testing, tearing down, rebuilding, and rethinking, which showed me that every thought matters. I also noticed the mindsets and habits I bring to research and design, reflected on how they shape my decisions, and challenged the way I make them. That was very rewarding.",
    "I truly enjoyed this project and feel I gained a lot from it. Writing a reflection every week matters, and so does recording each new decision or update right away, connecting viewpoints to evidence. I also want to better organize our research and design workflow and assets.",
  ],
  maxWords: 200,
  portfolioLink: {
    label: "Portfolio",
    text: "Listening as a Lived Experience.",
    href: "/",
    /** TEMPORARY until deployment: a reserved .example address, clearly labelled. */
    publicUrl: "https://portfolio-url-placeholder.example/",
    placeholderNote: "Placeholder URL · replace after deployment",
  },
  thumbnail: {
    /** TEMPORARY until deployment. Replace with a screenshot of the deployed portfolio. */
    placeholderTitle: "Placeholder · portfolio thumbnail",
    placeholderNote: "Temporary. Replace with a screenshot of the deployed portfolio before submission.",
  },
  aiUse: {
    label: "AI use and tools",
    /** Verbatim from COURSE-REFLECTION.md. Applies to this reflection only. */
    reflection: "AI Attribution: ChatGPT was used for grammar, punctuation, and word count checks only in this reflection.",
    /** The portfolio's own AI disclosure still needs Esther's wording. */
    portfolio: "[Portfolio AI disclosure: name the tools used to build this page and what they did]",
    /** AI Use & Tools disclosure for the cover. Esther's own wording, verbatim (2026-12-17). */
    title: "AI Use & Tools",
    paragraphs: [
      "ChatGPT assisted with case study organization, English copy development, research visualization, and design critique. Claude Code and Emil Kowalski's AI for UI skills assisted with website implementation, layout exploration, and design refinement. Figma, FigJam, and DialKit were used for research documentation, design, and visual adjustments.",
      "The individual reflection was written by me, with AI assistance limited to grammar, punctuation, and word count checks.",
    ],
  },
}
