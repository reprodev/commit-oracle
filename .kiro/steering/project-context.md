# Repo Tarot Reader — Project Context

## What This Is

A Kiro Crew App that performs daily three-card tarot readings on a codebase. It maps real git data (commit frequency, file churn, co-changes, dead code) to tarot archetypes and delivers insights in a mystical, dramatic format while keeping guidance genuinely actionable.

## Architecture

- **app.json** — Single manifest declaring all app resources
- **agents/tarot-reader.json** — Agent definition with system prompt for the tarot persona
- **skills/tarot-reading/SKILL.md** — The tarot deck mapping and reading format rules
- **ui/src/App.tsx** — React dashboard page using @kirocrew/app-sdk
- **Cron** — Daily 9 AM weekday reading declared in the manifest

## Coding Conventions

- TypeScript for all UI code, strict mode enabled
- React functional components with hooks
- Tailwind-style utility classes via Crew's app-sdk/ui components
- JSON for agent and manifest definitions (no YAML)
- Markdown for skills (with YAML frontmatter for metadata)

## Key Design Decisions

1. The tarot metaphor must always be grounded in real data — no random card selection
2. Every card reading must end with actionable guidance
3. The skill defines 18 Major Arcana cards mapped to code situations
4. Edge cases (empty repos, single-file repos) are handled gracefully
5. The agent collects data via git commands before selecting cards

## Git Workflow

- Main branch for releases
- Commit messages should be descriptive and reference the component being changed
- Keep the UI build artifacts in ui/dist/ for easy installation
