# Project files and delivery hygiene

- README.md, `resume/README.md`, site copy, commit messages and PR text never mention Claude, `.claude/`, CLAUDE.md, assistants or scripts under `.claude/scripts/`. Grep for "claude" before every commit.
- The README carries no build commands for the resume PDF; those live in `.claude/rules/resume.md`.
- `.local/` (old Replit agent state) and `.claude/settings.local.json` are local only and git-ignored.
