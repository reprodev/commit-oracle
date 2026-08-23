<p align="center">
  <img src="assets/banner.svg" alt="Repo Tarot Reader" width="800"/>
</p>

<p align="center">
  <a href="#installation"><img src="https://img.shields.io/badge/Kiro_Crew-App-7c3aed?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHRleHQgeD0iNCIgeT0iMTgiIGZvbnQtc2l6ZT0iMTYiPvCflK48L3RleHQ+PC9zdmc+" alt="Kiro Crew App"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-blue?style=for-the-badge" alt="License"/></a>
  <a href="#the-tarot-deck"><img src="https://img.shields.io/badge/Cards-18_Major_Arcana-d4ac0d?style=for-the-badge" alt="18 Cards"/></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/Version-1.0.0-green?style=for-the-badge" alt="Version"/></a>
</p>

<p align="center">
  <strong>A Kiro Crew App that draws a daily three-card tarot spread from your codebase</strong><br/>
  Surfacing past decisions, present hotspots, and future risks through the mystical lens of tarot archetypes.
</p>

---

Instead of dry metrics, you get *The Tower* warning that your auth module is about to crumble, *The Lovers* revealing two files locked in unhealthy co-dependency, or *The Fool* stepping boldly into untested territory.

Every reading is grounded in real git data. The mysticism is the delivery — the insight is actionable.

## Demo

<p align="center">
  <img src="assets/cards-spread.svg" alt="Sample three-card spread" width="700"/>
</p>

```
🔮 Repo Tarot Reading — August 23, 2026
The cards reveal what the commit history whispers...

━━━ PAST ━━━
⚡ The Tower — src/auth/tokenValidator.js
This module was built hastily in Sprint 3 and has been patched
23 times since. Its foundation cracks are showing in today's
session timeout bugs.
→ Guidance: The Tower falls so something stronger can rise.
  Consider a clean rewrite before the next incident.

━━━ PRESENT ━━━
👥 The Lovers — src/api/orders.js & src/db/orderQueries.js
These two files move as one — 12 co-changes this week. Their
bond is tight, perhaps too tight. The line between API and
data layer blurs.
→ Guidance: Honor the connection, but ask: should they be
  formally united, or do they need clearer boundaries?

━━━ FUTURE ━━━
🃏 The Fool — src/services/notifications/
Three new files appeared this week with zero tests. The
Fool steps boldly into the unknown. Exciting, but the cliff
edge approaches.
→ Guidance: The Fool's optimism is a gift. Channel it — add
  tests before this innocent code meets production.

━━━ THE SPREAD SPEAKS ━━━
Your past shortcuts in auth are catching up, your present
energy is locked in tightly-coupled modules, and your future
code runs unprotected. The cards urge: slow down and fortify.
```

## Features

| Component | What It Does |
|-----------|-------------|
| 🤖 Agent | Analyzes git history, file churn, co-change patterns, and contributor activity |
| 📚 Skill | Maps 18 tarot archetypes to code situations with detailed trigger patterns |
| ⏰ Cron | Runs a daily reading every weekday at 9 AM |
| 📊 Dashboard | Shows current and past readings with card visuals and history |

## The Tarot Deck

The app maps real code patterns to 18 Major Arcana cards:

| Card | What It Means in Code |
|------|----------------------|
| ⚡ The Tower | Module about to collapse — high churn, reverts, bugs |
| 🃏 The Fool | New experimental code — no tests, fresh branches |
| 💪 Strength | Battle-tested, stable module — rarely changed, solid coverage |
| 💀 Death | Code being deprecated or migrated away |
| 🏔️ The Hermit | Isolated code nobody touches anymore |
| 👥 The Lovers | Two files always changed together — high coupling |
| 🎡 Wheel of Fortune | Unpredictable area — flaky CI, inconsistent patterns |
| ✨ The Magician | Small utility that powers everything |
| ⭐ The Star | Clean, well-documented, aspirational code |
| ⚖️ Temperance | Balanced refactor in progress |
| 🌙 The High Priestess | Hidden complexity beneath a simple interface |
| 👑 The Emperor | Core architecture — the backbone |
| 🏎️ The Chariot | Feature racing toward completion |
| ⚔️ Justice | Code review and quality enforcement |
| 🌑 The Moon | Deceptive code — looks fine, hides bugs |
| ☀️ The Sun | Recently shipped success |
| 🌍 The World | Completed cycle, ready for next chapter |
| 📯 Judgement | Major decision point approaching |

## Project Structure

```
repo-tarot/
├── app.json                        ← App manifest (agents, skills, crons, UI)
├── agents/
│   └── tarot-reader.json           ← Agent definition and prompt
├── skills/
│   └── tarot-reading/
│       └── SKILL.md                ← Tarot archetype mappings and reading format
├── ui/
│   ├── src/
│   │   └── App.tsx                 ← Dashboard page component
│   ├── vite.config.ts              ← Build config
│   ├── tsconfig.json               ← TypeScript config
│   └── package.json                ← UI dependencies
├── .kiro/
│   └── steering/
│       └── project-context.md      ← Kiro IDE steering for this project
└── README.md
```

## Prerequisites

- [Kiro Crew](https://github.com/kirodotdev/KiroCrew) installed and running
- A git repository to analyze (the app reads from whatever repo you point it at)
- Node.js 18+ (for building the UI)

## Installation

### 1. Clone this repository

```bash
git clone https://github.com/YOUR_USERNAME/repo-tarot.git
cd repo-tarot
```

### 2. Build the UI

```bash
cd ui
npm install
npm run build
cd ..
```

### 3. Install the app into Kiro Crew

```bash
# Get your auth token
TOKEN=$(kirocrew token | grep -oP 'token=\K[^&]+')

# Install from local directory
curl -s -X POST "http://localhost:5476/api/apps/install?token=$TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"source": "./repo-tarot"}' | python3 -m json.tool

# Enable the app
curl -s -X POST "http://localhost:5476/api/apps/repo-tarot/enable?token=$TOKEN" \
  | python3 -m json.tool
```

### 4. Verify installation

Open the Kiro Crew dashboard at `http://localhost:5476`. You should see "Tarot" in the sidebar.

## Usage

### On-demand reading

In any Kiro Crew chat session:

```
Read my tarot for ~/projects/my-app
```

or simply:

```
Perform a tarot reading on this repository
```

### Automatic daily readings

The cron job runs every weekday at 9 AM automatically. Readings appear in the dashboard and can be delivered to connected channels (Slack, Discord, etc.).

### Windows (PowerShell)

```powershell
# Get token
$TOKEN = (kirocrew token) -replace '.*token=([^&]+).*', '$1'

# Install
Invoke-RestMethod -Uri "http://localhost:5476/api/apps/install?token=$TOKEN" `
  -Method POST -ContentType "application/json" `
  -Body '{"source": "./repo-tarot"}'

# Enable
Invoke-RestMethod -Uri "http://localhost:5476/api/apps/repo-tarot/enable?token=$TOKEN" `
  -Method POST
```

## How It Works

1. **Data Collection** — The agent runs git commands to gather commit history, file change frequency, co-change patterns, contributor activity, and file creation/deletion events.

2. **Pattern Matching** — The skill maps observed patterns to tarot archetypes. High-churn files become "The Tower," brand-new untested code becomes "The Fool," and so on.

3. **Card Selection** — Three cards are drawn for Past (historical forces), Present (current energy), and Future (predicted trajectory).

4. **Reading Delivery** — Each card gets a mystical interpretation grounded in real data, plus actionable guidance. The spread concludes with a connecting message.

## Built With Kiro

This project was built using [Kiro IDE](https://kiro.dev) with:

- **Specs** — Structured requirements and design documents driving implementation
- **Steering** — Project context and coding standards loaded into every session
- **Skills** — Reusable workflow knowledge for the Kiro Crew agent

The `.kiro/` directory is included to demonstrate the spec-to-ship workflow.

## Kiro Usage Highlights

- Used Kiro's spec-driven workflow to define requirements and design before implementation
- Steering files guided the agent on project conventions and the tarot metaphor system
- The app itself demonstrates Kiro Crew's App Kit capabilities: agents, skills, crons, and dashboard UI
- All code was authored collaboratively with Kiro IDE

## Card Design

<p align="center">
  <img src="assets/card-back.svg" alt="Tarot card back design" width="120"/>
</p>

<p align="center"><em>Every card drawn reveals what your commit history has been hiding.</em></p>

## License

Apache License 2.0

---

<p align="center">
  <strong>🔮 The cards have spoken.</strong><br/>
  <em>Built for the <a href="https://codingagents.fyi/hackathon/kiro/">Ready, Spec, Ship Hackathon</a> — powered by <a href="https://kiro.dev">Kiro</a></em>
</p>
