# AGENTS.md — Listening as a Lived Experience. (DES 481 portfolio)

Instructions for any coding agent (Codex, Claude Code, Cursor) working in this
repository. Read `CODEX-HANDOFF.md` for architecture and `DESIGN.md` for the
standing design decisions.

## Roles and authority

- Esther Zhou owns the project and has final creative and design authority.
- ChatGPT acts as design and research supervisor/reviewer.
- Agents implement. Do not make major aesthetic decisions without reporting them.

## Working rules

- Work in phases. End each phase with a review report:
  1. Completed work 2. Files created or modified 3. Content changes 4. Original Figma
  assets retrieved 5. Missing assets or unresolved issues 6. Decisions made without
  Esther's explicit instruction 7. DialKit parameters added or modified 8. Build and
  test results 9. Recommended next steps 10. Local preview URL.
  Then stop at the checkpoint before the next phase.
- Never silently rewrite approved content, fabricate research evidence, remove
  existing functionality, or make major aesthetic decisions without reporting them.
- Preserve approved English copy verbatim (`src/content/`). Preserve the separate,
  student-authored Individual Reflection (`src/content/reflection-page.ts`) word for word.
  Do not run writing or rewriting tools on approved copy.
- Preserve all DialKit values Esther has approved or adjusted. DialKit defaults in
  `src/design/controls.ts` are the design tokens; change them only on request.
- Never clear the browser's localStorage on the dev server (it holds DialKit state).
- Do not commit, push or deploy without Esther's approval. Never force-push.

## Privacy and security (public repository)

- Participants appear only as aliases P01–P06. Never add real participant names,
  teammate handles, or FigJam participant names. The team credit "Esther, Echo, Ruby,
  Tara" is approved.
- Never add internal source links: Figma/FigJam file keys or URLs, Google Docs links,
  FigJam node ids, interview documents.
- Never commit or deploy: `asset-inbox/`, `source-exports/`, `spotify-portfolio-handoff/`
  (private research handoff), paid course skills (`.claude/`, `.codex/`, `.cursor/`,
  `.agents/`), credentials or `.env` files, raw interview notes, unapproved participant
  material, or font files for Phonic Trial.
- Clearly distinguish original research artifacts, retrospective diagrams and
  interactive reconstructions. Do not fabricate missing artifacts.
- Preserve individual and team attribution (`[Esther]` contribution labels).

## Design rules (summary of DESIGN.md)

- Art direction: Quiet Editorial Minimalism. Black and white. Spotify green only in
  original product UI and meaningful interaction states.
- "Use whitespace and typography to establish structure. Use dividing lines only when
  they serve a clear informational purpose."
- Text face: Phonic Trial locally in dev only (via `local()`), Geist in production until
  a Phonic webfont licence is confirmed. Labels, metadata, numbers: Geist Mono.
  Sticky notes: Geist Mono by default; Roboto Mono selectable in DialKit.
- Figure divider 0.5px #C8C8C8, 12px above / 8px below, visual width.
- Two-column editorial text via `EditorialColumns`; section headings #111111.

## Dev-only tooling

DialKit, the DialKit editor wrapper, the hero variant picker, diagram SVG export,
verify notes and missing-asset placeholders must stay behind `import.meta.env.DEV`
and never appear in the production build. Check `dist/` after building.
