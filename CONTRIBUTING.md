# Contributing to Repo Tarot Reader

Thanks for your interest in contributing! Here's how to get involved.

## Adding New Tarot Cards

The tarot deck lives in `skills/tarot-reading/SKILL.md`. To add a new archetype:

1. Choose a Major Arcana card not already in the deck
2. Define the **Code Archetype** — what code situation does it represent?
3. Define the **Signal Patterns** — what git/code data triggers this card?
4. Add it to the table in the skill file
5. Add the emoji mapping to `ui/src/App.tsx` in the `cardEmojis` record

## Improving the Agent

The agent prompt lives in `agents/tarot-reader.json`. When modifying:

- Keep the mystical tone but ensure advice stays actionable
- Every card MUST cite real data (file names, commit counts, dates)
- Test with repos of varying sizes (empty, small, large, monorepo)

## UI Development

```bash
cd ui
npm install
npm run dev     # development server
npm run build   # production build to dist/
```

The UI uses `@kirocrew/app-sdk` which is provided at runtime by the Crew dashboard. Mark it as external in the Vite config.

## Testing Your Changes

1. Build the UI: `cd ui && npm run build`
2. Reinstall the app in Crew (disable, uninstall, install, enable)
3. Trigger a reading: ask "read my tarot" in a Crew chat session
4. Verify the dashboard page renders at `/apps/repo-tarot`

## Code Style

- TypeScript strict mode for UI code
- JSON for agent and manifest (no YAML)
- Markdown for skills with YAML frontmatter
- Keep commit messages descriptive

## Reporting Issues

Open a GitHub issue with:
- What you expected
- What happened instead
- Your Kiro Crew version (`kirocrew --version`)
- OS and Python version
