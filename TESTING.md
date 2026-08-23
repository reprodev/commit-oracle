# Testing Instructions

## Quick Verification (No Kiro Crew Required)

### 1. View the Dashboard Demo

Open `docs/demo.html` in any browser to see the full interactive dashboard with:
- Today's three-card reading with metrics and actions
- Expandable past readings (click any row to see the full spread)
- Starfield animation and mystical theme

### 2. Review the App Structure

Verify the Kiro Crew App Kit structure is correct:

```bash
# Check manifest is valid JSON
cat app.json | python3 -m json.tool

# Check agent is valid JSON
cat agents/tarot-reader.json | python3 -m json.tool

# Check skill exists with frontmatter
head -5 skills/tarot-reading/SKILL.md

# Check pre-built UI exists
ls ui/dist/index.mjs
```

### 3. Verify the Skill

The skill at `skills/tarot-reading/SKILL.md` should contain:
- YAML frontmatter with name, description, and triggers
- 18 tarot card archetypes with signal patterns
- Per-card-type metric specifications
- Reading format template
- Data collection commands (10 git commands)
- Edge case handling

---

## Full Verification (With Kiro Crew Running)

### Prerequisites

- Kiro Crew installed and gateway running at localhost:5476
- A git repository with commit history to analyse

### 1. Install the App

```bash
# From the commit-oracle directory:
TOKEN=$(kirocrew token | grep -oP 'token=\K[^&]+')

curl -s -X POST "http://localhost:5476/api/apps/install?token=$TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"source": "."}'

curl -s -X POST "http://localhost:5476/api/apps/commit-oracle/enable?token=$TOKEN"
```

Expected response includes:
```json
{
  "ok": true,
  "registration": {
    "agents": ["commit-oracle/tarot-reader"],
    "skills": ["commit-oracle/tarot-reading"],
    "crons": ["commit-oracle/daily-reading", "commit-oracle/weekly-deep-reading"]
  }
}
```

### 2. Trigger a Reading

In a Kiro Crew chat session:

```
Read my tarot for /path/to/any/git/repo
```

### 3. Expected Output

The agent should produce a reading containing:
- Opening with date and repository info
- Three cards (Past, Present, Future) — each with:
  - A tarot archetype name and emoji
  - A specific file or module path
  - 4-5 concrete metrics with numbers
  - 2-3 actionable commands
  - A trend indicator
- A "Spread Speaks" connecting message
- A single Top Priority action

### 4. Verify Dashboard

Navigate to `http://localhost:5476/apps/commit-oracle` — the "Oracle" page should appear in the sidebar.

### 5. Verify Cron Registration

```bash
kirocrew cron list
```

Should show:
- `commit-oracle/daily-reading` — `0 9 * * 1-5`
- `commit-oracle/weekly-deep-reading` — `0 9 * * 1`

---

## What to Look For

### Quality Signals
- Cards reference REAL files from the analysed repo (not generic examples)
- Metrics are specific numbers, not vague ("14 commits" not "many commits")
- Actions are copy-pasteable commands that would work in the target repo
- The three cards never repeat the same archetype
- The spread message connects all three cards into a coherent narrative

### Edge Cases Handled
- Empty repository → graceful "The Fool" message
- No recent commits → "The Hermit" for Present position
- Very active repo → focuses on risk concentration
