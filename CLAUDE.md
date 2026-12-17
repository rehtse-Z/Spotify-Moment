# CLAUDE.md — Spotify Portfolio (DES 481)

## Supervision and review protocol

ChatGPT is acting as the design and research supervisor for this project. Esther retains final creative and design authority.

At the end of each implementation phase, provide a structured review report containing:

1. Completed work
2. Files created or modified
3. Content changes, if any
4. Original Figma assets retrieved
5. Missing assets or unresolved issues
6. Design and technical decisions made without Esther's explicit instruction
7. DialKit parameters added or modified
8. Build and test results
9. Recommended next steps
10. Local preview URL

Never silently rewrite approved content, fabricate research evidence, remove existing functionality, or make major aesthetic decisions without reporting them.

Complete each phase independently and stop at its review checkpoint before proceeding to the next phase.

## Project notes

- Source of truth for copy and assets: `spotify-portfolio-handoff/` (CONTENT.md, IMPLEMENTATION.md, ASSETS.md, COURSE-REFLECTION.md, diagrams/).
- Content lives in `src/content/`, one file per section. DialKit panels live in `src/design/controls.ts` (dev only).
- Do not deploy publicly until Esther confirms Section 09, reviews privacy, and approves publication.

## Shared low-credit checkpoints

Claude Code and Codex share one checkpoint tool, `~/.agent-workflow/bin/agent-checkpoint`.
Project settings live in `.agent-workflow.conf`. The shared global hooks read it.

- After each completed, validated design task, run
  `~/.agent-workflow/bin/agent-checkpoint --agent <claude|codex> --reason task -m "Task summary" --task "Remaining work"`.
  Add `--only <path>` (repeatable) to commit only the approved files and leave other edits uncommitted.
  Save approved DialKit values to `src/design/controls.ts` first. The tool never deletes that file
  and never touches browser storage.
- The tool takes a shared lock, so two agents never run Git at the same time. It checks the
  branch (`dev/phase-03c` only, never `main`) and blocks private folders, trial fonts, course
  skills, credentials and internal source links. It runs `npm run build && npm run build:dialkit`,
  then commits, pushes without force, and checks the Vercel Preview built from that commit.
- Five-hour usage: hooks read Claude `rate_limits.five_hour` and Codex `account/rateLimits/read`.
  At 80%, checkpoint after every sub-step. At 85%, finish and save the current task. At 90% or
  more, start no new development tasks; work is saved locally, and you record unfinished work in
  `HANDOFF.md` (local, git-ignored). If usage is unknown, checkpoint at task completion.
- Only a finished task pushes (Esther, 2026-12-17). Saves at the end of a turn or at 90% usage
  stay local (`refs/agent-checkpoints/wip-*`) and are never pushed to GitHub or Vercel.
- When a build fails or a privacy check matches, nothing is committed. The work is kept in a local
  `refs/agent-checkpoints/wip-*` ref. Report the blocker and do not bypass the check.
- Production: every 10 minutes a local job promotes the newest `--reason task` checkpoint to
  production, only after its Vercel Preview built successfully. Stop-hook and usage checkpoints
  only make previews. Run `--reason task` only when the task is finished and Esther would accept
  it going live. Never push `main`, because Vercel deploys `main` to production.
- Esther's controls: `~/.agent-workflow/bin/agent-workflow status | on | off`.
