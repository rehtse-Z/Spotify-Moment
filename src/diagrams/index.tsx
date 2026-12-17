/**
 * Native, editable SVG versions of the retrospective diagrams (Phase 03B).
 *
 * Text is the text of the original diagrams in public/assets/diagrams/, with
 * three systematic changes made for the site's design language:
 *   - the diagram's own title moves to the SVG <title> (the section already
 *     has a heading), so it is not printed twice;
 *   - I / TEAM tags inside diagrams are removed (attribution is now the Esther
 *     label beside headings; the `who` metadata stays in assets.ts);
 *   - the original footnote line moves to the caption, under the asset caption.
 * Green fills and boxed containers are replaced by hairline rules.
 * The original SVG files are kept for reference and are no longer displayed.
 */
import type { ReactNode } from "react"
import { DiagramFigure } from "../components/diagram/DiagramFigure"
import { FlowDiagram } from "../components/diagram/FlowDiagram"
import { NestedFields, ProportionBar } from "../components/diagram/Proportion"
import type { AssetId } from "../content/assets"
import { NegotiatedPersonalization } from "./NegotiatedPersonalization"

const n = (title: string, more: Partial<{ eyebrow: string; body: string; items: string[]; emphasis: boolean }> = {}) => ({ title, ...more })

interface NativeDiagram {
  render: () => ReactNode
  /** The original diagram's footnote, shown in the caption. */
  note?: string
}

export const NATIVE_DIAGRAMS: Partial<Record<AssetId, NativeDiagram>> = {
  dPersonalization: { render: () => <NegotiatedPersonalization /> },

  dTurningPoints: {
    note: "Starting belief → evidence → changed understanding. Not quantitative data or original artifact.",
    render: () => (
      <FlowDiagram
        exportName="02-turning-points"
        title="Four research turning points"
        desc="Four turning points, each from a starting belief to a changed understanding: Identity to Intention; Personal intuition to Diverse listening intentions; Curation to Low-commitment listening; Listening data to Lived memories."
        rows={[
          ["01", "Identity", "Intention"],
          ["02", "Personal intuition", "Diverse listening intentions"],
          ["03", "Curation", "Low-commitment listening"],
          ["04", "Listening data", "Lived memories"],
        ].map(([label, from, to]) => ({ label, stages: [{ nodes: [n(from)] }, { nodes: [n(to, { emphasis: true })], link: "arrow" as const }] }))}
      />
    ),
  },

  dInterviewTimeline: {
    note: "Planned structure; actual interviews approximately 60 minutes. Reconstructed from planned field guide timing · not measured interview durations.",
    render: () => (
      <ProportionBar
        exportName="03-interview-timeline"
        title="Interview guide — 58 minutes"
        desc="Six planned parts: Introduction & Rapport 5 min, Core Topic Exploration 15 min, Products & Current Behaviors 15 min, Pain Points & Adaptations 10 min, What's Working Well 8 min, Wrap-up 5 min."
        unit="min"
        parts={[
          { label: "Introduction & Rapport", value: 5 },
          { label: "Core Topic Exploration", value: 15 },
          { label: "Products & Current Behaviors", value: 15 },
          { label: "Pain Points & Adaptations", value: 10 },
          { label: "What's Working Well", value: 8 },
          { label: "Wrap-up", value: 5 },
        ]}
      />
    ),
  },

  dPipeline: {
    note: "Research organization by me; coding and synthesis by the team. No unverified code count.",
    render: () => (
      <FlowDiagram
        exportName="04-research-pipeline"
        title="From observations to themes"
        desc="14 interviews, organized into 8 categories (Platform roles; Listening context; Discovery & novelty; Algorithms & AI; Library & curation; Social listening & privacy; Data & meaning; Frictions & expectations), then coding and selection, 3 core themes, and the Top Line Report."
        rows={[
          {
            stages: [
              { nodes: [n("14 interviews")] },
              {
                grow: 1.3,
                link: "arrow",
                nodes: [
                  n("8 Categories", {
                    emphasis: true,
                    items: ["Platform roles", "Listening context", "Discovery & novelty", "Algorithms & AI", "Library & curation", "Social listening & privacy", "Data & meaning", "Frictions & expectations"],
                  }),
                ],
              },
              { link: "arrow", nodes: [n("Coding & selection")] },
              { link: "arrow", nodes: [n("3 core themes")] },
              { link: "arrow", nodes: [n("Top Line Report")] },
            ],
          },
        ]}
      />
    ),
  },

  dGenreFeeling: {
    note: "Participant-reported example. Reconstructed from P06 reported experience · not an algorithm test.",
    render: () => (
      <FlowDiagram
        exportName="05-genre-vs-feeling"
        title="The right genre. The wrong feeling."
        desc="Listener intention: Fusion Jazz, Funk, Neo-Soul — groove, texture, upbeat energy. Reported recommendation: Traditional Jazz — related genre, different feeling."
        rows={[
          {
            stages: [
              { nodes: [n("Fusion Jazz · Funk · Neo-Soul", { eyebrow: "Listener intention", body: "Groove, texture, upbeat energy" })] },
              { link: "arrow", nodes: [n("Traditional Jazz", { eyebrow: "Reported recommendation", body: "related genre, different feeling", emphasis: true })] },
            ],
          },
        ]}
      />
    ),
  },

  dThemeStructure: {
    note: "Three interconnected core themes. Not quantitative data or original artifact.",
    render: () => (
      <FlowDiagram
        exportName="06-theme-structure"
        title="Moment → Expression → Agency"
        desc="Three interconnected core themes: Intention, what the moment needs; Expression, the subjective feeling; Agency, how to steer the experience."
        rows={[
          {
            stages: [
              { nodes: [n("Intention", { body: "What the moment needs" })] },
              { link: "arrow", nodes: [n("Expression", { body: "The subjective feeling" })] },
              { link: "arrow", nodes: [n("Agency", { body: "How to steer the experience" })] },
            ],
          },
        ]}
      />
    ),
  },

  dTranslationGap: {
    note: "My analytical contribution. Personal interpretation from a synthesis-board sticky note · not a verified system architecture.",
    render: () => (
      <FlowDiagram
        exportName="07-translation-gap"
        title="The translation gap"
        desc="Subjective intention (human experience): emotion, texture, atmosphere, memory, intuition. Interpretable signals (system inputs): genre, keywords, references, listening history, preferences. Between them, the translation gap."
        rows={[
          {
            stages: [
              { nodes: [n("Human experience", { eyebrow: "Subjective intention", items: ["Emotion", "Texture", "Atmosphere", "Memory", "Intuition"] })] },
              { link: "dashed", label: "Translation gap", nodes: [n("System inputs", { eyebrow: "Interpretable signals", items: ["Genre", "Keywords", "References", "Listening history", "Preferences"] })] },
            ],
          },
        ]}
      />
    ),
  },

  dResearchToDesign: {
    note: "Retrospective evidence-to-design mapping. Not quantitative data or original artifact.",
    render: () => (
      <FlowDiagram
        exportName="08-research-to-design"
        title="Research → design opportunities"
        desc="Situational listening to Taste Profile Control; Subjective musical qualities to Descriptive & flexible inputs; Agency without effort to Exploring / Focused Taste & Listening Session; Personal meaning to Saving a Moment."
        rows={[
          ["Situational listening", "Taste Profile Control"],
          ["Subjective musical qualities", "Descriptive & flexible inputs"],
          ["Agency without effort", "Exploring / Focused Taste & Listening Session"],
          ["Personal meaning", "Saving a Moment"],
        ].map(([from, to]) => ({ stages: [{ nodes: [n(from)] }, { nodes: [n(to, { emphasis: true })], link: "arrow" as const }] }))}
      />
    ),
  },

  dListeningSession: {
    note: "Initial individual concept; no original sketch exists. Taste contribution is an independent choice.",
    render: () => (
      <FlowDiagram
        exportName="09-listening-session"
        title="Listening Session"
        desc="Songs, albums and playlists come together in a Listening Session (flexible composition, immediate intention). A session can be temporary (listen and let it go) or saved (listen again later). Whether it influences my musical taste is a separate, optional choice."
        rows={[
          {
            stages: [
              { nodes: [n("Songs"), n("Albums"), n("Playlists")] },
              { link: "arrow", nodes: [n("Listening Session", { body: "Flexible composition / immediate intention", emphasis: true })] },
              { link: "arrow", nodes: [n("Temporary session", { body: "Listen and let it go" }), n("Saved session", { body: "Listen again later" })] },
              { link: "dashed", nodes: [n("Influence my musical taste?")] },
            ],
          },
        ]}
      />
    ),
  },

  dConceptEvolution: {
    note: "Individual origin → collaborative design. Based on Esther's account of collaboration · not an exhaustive assignment of individual contributions.",
    render: () => (
      <FlowDiagram
        exportName="10-concept-evolution"
        title="From Listening Session to Moments"
        desc="Esther: Listening Session — flexible session, multiple music sources, optional taste contribution. Ruby: Express intention — description, editable keywords and musical references. Ruby and Echo: Context suggestions — explore context from devices or apps. Team synthesis: Moments — Say it. Hear it. Keep it."
        rows={[
          {
            stages: [
              { nodes: [n("Listening Session", { eyebrow: "Esther", body: "Flexible session, multiple music sources, optional taste contribution." })] },
              { link: "arrow", nodes: [n("Express intention", { eyebrow: "Ruby", body: "Description, editable keywords and musical references." })] },
              { link: "arrow", nodes: [n("Context suggestions", { eyebrow: "Ruby + Echo", body: "Explore context from devices or apps." })] },
              { link: "arrow", nodes: [n("Moments", { eyebrow: "Team synthesis", body: "Say it. Hear it. Keep it.", emphasis: true })] },
            ],
          },
        ]}
      />
    ),
  },

  dMomentsFlow: {
    note: "Moments B · 14 documented prototype states. Entry: B01 Home → B02 Create → Moment. Loop: Replay. Reconstructed flow of verified Figma states · no real playback or recommendation engine.",
    render: () => (
      <FlowDiagram
        exportName="11-moments-flow"
        title="One continuous listening experience"
        desc="Express — Say it. B03–B08: describe the moment; optional song and photo; play. Refine — Hear it. B09–B12: listen; tune “moody”; update queue; like. Remember — Keep it. B13–B14: revisit Liked Songs; memory card; replay."
        rows={[
          {
            stages: [
              { nodes: [n("Say it.", { eyebrow: "Express", body: "B03–B08: describe the moment; optional song and photo; play." })] },
              { link: "arrow", nodes: [n("Hear it.", { eyebrow: "Refine", body: "B09–B12: listen; tune “moody”; update queue; like." })] },
              { link: "arrow", nodes: [n("Keep it.", { eyebrow: "Remember", body: "B13–B14: revisit Liked Songs; memory card; replay.", emphasis: true })] },
            ],
          },
        ]}
      />
    ),
  },

  dPlaylistVsMoment: {
    note: "Conceptual comparison of design emphasis. Not a comprehensive audit of existing Spotify capabilities.",
    render: () => (
      <FlowDiagram
        exportName="12-playlist-vs-moment"
        title="Beyond prompted playlists"
        desc="Playlist generation: Input, Generation, Collection. Moments: Express intention, Listen ↔ refine, Preserve meaning."
        rows={[
          { label: "Playlist generation", stages: [{ nodes: [n("Input")] }, { link: "arrow", nodes: [n("Generation")] }, { link: "arrow", nodes: [n("Collection")] }] },
          {
            label: "Moments",
            stages: [
              { nodes: [n("Express intention", { emphasis: true })] },
              { link: "arrow", nodes: [n("Listen ↔ refine", { emphasis: true })] },
              { link: "arrow", nodes: [n("Preserve meaning", { emphasis: true })] },
            ],
          },
        ]}
      />
    ),
  },

  dHumanAI: {
    note: "Personal design position. Not a validated team finding.",
    render: () => (
      <FlowDiagram
        exportName="13-human-ai"
        title="Human-defined experience. AI-curated possibilities."
        desc="Human defines the experience: personal intention, emotional interpretation, context and permission, acceptance or rejection, personal meaning. AI curator expands the possibilities: musical suggestions, curatorial perspectives, aesthetic connections, unexpected discoveries, alternative interpretations. Intention flows from human to AI; suggestion flows back."
        rows={[
          {
            stages: [
              { nodes: [n("Human", { eyebrow: "Defines the experience", emphasis: true, items: ["Personal intention", "Emotional interpretation", "Context and permission", "Acceptance or rejection", "Personal meaning"] })] },
              { link: "reciprocal", label: "Intention", labelBack: "Suggestion", nodes: [n("AI curator", { eyebrow: "Expands the possibilities", items: ["Musical suggestions", "Curatorial perspectives", "Aesthetic connections", "Unexpected discoveries", "Alternative interpretations"] })] },
            ],
          },
        ]}
      />
    ),
  },

  dEmergentIntention: {
    note: "Future inquiry. Conceptual exploration model · not measured behavior.",
    render: () => (
      <FlowDiagram
        exportName="14-emergent-intention"
        title="Intention can emerge through interaction"
        desc="Predefined intention: Intention, Expression, Result. Emergent intention: Curiosity, Encounter, Resonance, New intention."
        rows={[
          { label: "Predefined intention", stages: [{ nodes: [n("Intention")] }, { link: "arrow", nodes: [n("Expression")] }, { link: "arrow", nodes: [n("Result")] }] },
          {
            label: "Emergent intention",
            stages: [
              { nodes: [n("Curiosity")] },
              { link: "arrow", nodes: [n("Encounter")] },
              { link: "arrow", nodes: [n("Resonance")] },
              { link: "arrow", nodes: [n("New intention", { emphasis: true })] },
            ],
          },
        ]}
      />
    ),
  },

  dAestheticDiscovery: {
    note: "Personal research interest. Conceptual illustration of a personal discovery preference · not quantitative research data.",
    render: () => (
      <NestedFields
        exportName="15-aesthetic-discovery"
        title="Within my aesthetic sensibility, beyond my existing knowledge"
        desc="Three nested fields: the wider world of music contains my aesthetic sensibility, which contains what I already know. Unfamiliar but resonant discoveries sit inside my aesthetic sensibility but outside what I already know."
        sets={["Wider world of music", "Aesthetic sensibility", "What I already know"]}
        bandNote="Unfamiliar but resonant discoveries"
      />
    ),
  },
}

/** A research diagram: the native SVG version when there is one, else the image. */
export function ResearchDiagram({ id, fallback }: { id: AssetId; fallback: () => ReactNode }) {
  const d = NATIVE_DIAGRAMS[id]
  if (!d) return <>{fallback()}</>
  return (
    <DiagramFigure id={id} note={d.note}>
      {d.render()}
    </DiagramFigure>
  )
}
