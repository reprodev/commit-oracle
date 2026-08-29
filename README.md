<p align="center">
  <img src="assets/banner.svg" alt="Commit Oracle" width="800"/>
</p>

<p align="center">
  <a href="#installation"><img src="https://img.shields.io/badge/Kiro_Crew-App-7c3aed?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHRleHQgeD0iNCIgeT0iMTgiIGZvbnQtc2l6ZT0iMTYiPvCflK48L3RleHQ+PC9zdmc+" alt="Kiro Crew App"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License"/></a>
  <a href="#the-tarot-deck"><img src="https://img.shields.io/badge/Cards-18_Major_Arcana-d4ac0d?style=for-the-badge" alt="18 Cards"/></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/Version-1.0.0-green?style=for-the-badge" alt="Version"/></a>
</p>

<p align="center">
  <strong>A Kiro Crew App that draws daily code health readings from your codebase</strong><br/>
  Surfacing past decisions, present hotspots, and future risks through tarot archetypes — grounded in real git data.
</p>

---

Instead of dry metrics dashboards nobody checks, Commit Oracle delivers a daily **three-card tarot spread** with hard numbers, specific file paths, and copy-pasteable commands. *The Tower* warns your auth module's bug-fix ratio is 7x the average. *The Lovers* reveals two files with 92% coupling. *The Fool* flags untested code 4 days from production.

The mysticism is the hook. The data is the value. The actions are what you do about it.

## Demo

<p align="center">
  <img src="assets/cards-spread.svg" alt="Sample three-card spread" width="700"/>
</p>

```
🔮 Commit Oracle Reading — August 23, 2026
The cards reveal what the commit history whispers...
Repository: ~/projects/payment-api
Period analysed: Jul 24 – Aug 23, 2026 (89 commits, 4 contributors)

━━━ PAST ━━━
⚡ The Tower — src/auth/tokenValidator.js

📊 Metrics:
  • 23 commits in 30 days (team avg: 4)
  • 8 bug-fix commits (35% bug-fix ratio)
  • 2 reverts this week
  • Last stable period: 47 days ago
  • Contributors: 3 (knowledge silo risk)

🔮 Reading:
  This module was built under Sprint 3 pressure and has been in
  firefighting mode since. The bug-fix ratio is 7x the project
  average. The Tower does not ask if it will fall — only when.

⚡ Actions:
  1. git log --oneline --since="30 days" -- src/auth/tokenValidator.js
  2. npm test -- --coverage src/auth/
  3. Extract token refresh logic (lines 45-89) into src/auth/tokenRefresh.ts

📈 Trend: Recurring — Tower 3x this week, escalating

━━━ THE SPREAD SPEAKS ━━━
Speed without safeguards is catching up to you.

🎯 Top Priority: Add tests to src/services/notifications/ before it ships.
```

> Open `docs/demo.html` in a browser to see the full interactive dashboard mockup with expandable past readings.

## Features

| Component | What It Does |
|-----------|-------------|
| 🤖 Agent | Analyses git history, file churn, co-change patterns, bug-fix ratios, and contributor activity |
| 📚 Skill | Maps 18 tarot archetypes to code situations with per-card metrics and action templates |
| ⏰ Cron | Daily reading (weekdays 9 AM) + deep weekly reading (Mondays) |
| 📊 Dashboard | Card display with metrics, actions, trends, top priority, and expandable history |

## The Tarot Deck

18 Major Arcana cards, each mapped to a real code situation:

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

## Each Card Includes

Every card in a reading delivers:

- **📊 Metrics** — 4-5 hard numbers (commit counts, coupling %, bug-fix ratios, days since stability)
- **🔮 Reading** — Mystical interpretation grounded in the data above
- **⚡ Actions** — 2-3 copy-pasteable terminal commands or specific refactoring steps
- **📈 Trend** — Is this new, recurring, escalating, or improving?

Plus a **🎯 Top Priority** at the end — the single most important action for today.

## Project Structure

```
commit-oracle/
├── app.json                        ← App manifest (agents, skills, crons, UI)
├── agents/
│   └── tarot-reader.json           ← Agent definition and prompt
├── skills/
│   └── tarot-reading/
│       └── SKILL.md                ← Tarot archetype mappings and reading format
├── ui/
│   ├── dist/
│   │   └── index.mjs              ← Pre-built dashboard (ready to install)
│   ├── src/
│   │   └── App.tsx                 ← Dashboard page component
│   ├── vite.config.ts              ← Build config
│   ├── tsconfig.json               ← TypeScript config
│   └── package.json                ← UI dependencies
├── assets/                         ← SVG artwork (banner, card spread, card back)
├── examples/
│   └── sample-reading.md           ← Full example reading with agent analysis
├── scripts/
│   ├── install.ps1                 ← Windows installer
│   └── install.sh                  ← macOS/Linux installer
├── .kiro/
│   └── steering/
│       ├── project-context.md      ← Project context (always loaded)
│       └── hackathon-requirements.md
├── docs/
│   └── demo.html                   ← Interactive dashboard mockup (open in browser)
├── CONTRIBUTING.md
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## Prerequisites

- [Kiro Crew](https://github.com/kirodotdev/KiroCrew) installed and running
- A git repository to analyse (the app reads from whatever repo you point it at)
- **Third-party apps enabled.** Kiro Crew refuses to run a third-party app's
  agents, skills, and crons unless the operator opts in. Set
  `agent.apps_allow_third_party` to `true` in `~/.kiro/crew/config.json` before
  installing, otherwise `enable` reports `app_execution_denied`. Only the
  literal boolean `true` enables it.

## Installation

### 1. Clone this repository

```bash
git clone https://github.com/reprodev/commit-oracle.git
cd commit-oracle
```

### 2. Install the app into Kiro Crew

The UI is pre-built — no npm install required.

**macOS/Linux:**
```bash
./scripts/install.sh
```

**Windows (PowerShell):**
```powershell
.\scripts\install.ps1
```

**Manual install:**
```bash
TOKEN=$(kirocrew token | grep -oP 'token=\K[^&]+')

curl -s -X POST "http://localhost:5476/api/apps/install?token=$TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"source": "."}'

curl -s -X POST "http://localhost:5476/api/apps/commit-oracle/enable?token=$TOKEN"
```

### 3. Verify

Open `http://localhost:5476` — you should see "Oracle" in the sidebar.

## Usage

### On-demand reading

In any Kiro Crew chat session:

```
Read my tarot for ~/projects/my-app
```

```
Perform a code health reading on this repository
```

```
What do the cards say about src/auth/?
```

### Automatic readings

- **Daily** (Mon–Fri 9 AM) — standard three-card spread
- **Weekly** (Monday 9 AM) — deep retrospective covering the full previous week

Readings appear in the dashboard and deliver to connected channels (Slack, Discord, etc.).

### Windows (PowerShell) manual install

```powershell
$TOKEN = (kirocrew token) -replace '.*token=([^&]+).*', '$1'

Invoke-RestMethod -Uri "http://localhost:5476/api/apps/install?token=$TOKEN" `
  -Method POST -ContentType "application/json" `
  -Body '{"source": "."}'

Invoke-RestMethod -Uri "http://localhost:5476/api/apps/commit-oracle/enable?token=$TOKEN" `
  -Method POST
```

## How It Works

1. **Data Collection** — The agent runs 10 git commands to gather commit history, file change frequency, co-change patterns, bug-fix ratios, contributor activity, and file creation/deletion events.

2. **Pattern Matching** — The skill maps observed patterns to tarot archetypes with specific metric thresholds (e.g., >15 changes/week = The Tower).

3. **Card Selection** — Three cards are drawn for Past (historical forces), Present (current energy), and Future (predicted trajectory).

4. **Structured Delivery** — Each card includes hard metrics, mystical interpretation, copy-pasteable actions, and trend tracking. The spread ends with a single Top Priority.

## Built With Kiro

This project was built using [Kiro IDE](https://kiro.dev) with:

- **Steering** — Project context and coding standards loaded into every session
- **Skills** — Reusable workflow knowledge for the Kiro Crew agent
- **Collaborative authoring** — All code written in partnership with Kiro

The `.kiro/` directory is included to demonstrate the workflow.

## Kiro Usage Highlights

- Steering files guided the agent on project conventions and the tarot metaphor system
- The app itself demonstrates Kiro Crew's App Kit capabilities: agents, skills, crons, and dashboard UI
- All code was authored collaboratively with Kiro IDE
- Iterative development visible in commit history — brainstorm → build → polish → ship

## Card Design

<p align="center">
  <img src="assets/card-back.svg" alt="Oracle card back design" width="120"/>
</p>

<p align="center"><em>Every card drawn reveals what your commit history has been hiding.</em></p>

## License

MIT License

---

<p align="center">
  <strong>🔮 The oracle has spoken.</strong><br/>
  <em>Built using <a href="https://kiro.dev">Kiro</a> for the <a href="https://codingagents.fyi/hackathon/kiro/">Ready, Spec, Ship Hackathon 2026</a> by <a href="https://codingagents.fyi">codingagents.fyi</a> — Sponsored by <a href="https://kiro.dev">Kiro</a></em>
</p>
