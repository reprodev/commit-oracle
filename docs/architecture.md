# Architecture

## Overview

Commit Oracle is a Kiro Crew App built on the App Kit framework. It combines an AI agent, a domain skill, scheduled cron jobs, and a dashboard UI to deliver daily code health readings.

```
┌──────────────────────────────────────────────────────────────┐
│                      Kiro Crew Gateway                        │
│                                                              │
│  ┌──────────┐       ┌──────────────┐       ┌─────────────┐  │
│  │   Cron   │──────▶│    Agent     │──────▶│  Dashboard  │  │
│  │ Scheduler │       │ (tarot-reader)│       │    Page     │  │
│  └──────────┘       └──────┬───────┘       └─────────────┘  │
│                            │                                  │
│  ┌──────────┐       ┌──────▼───────┐                         │
│  │   Chat   │──────▶│    Skill     │                         │
│  │ (on-demand)│       │(tarot-reading)│                        │
│  └──────────┘       └──────────────┘                         │
│                                                              │
└──────────────────────────────────────────────────────────────┘
                             │
                    (git commands via shell)
                             │
                    ┌────────▼────────┐
                    │  Target Repo    │
                    │  (any git repo) │
                    └─────────────────┘
```

## Components

### 1. App Manifest (`app.json`)

The single entry point that declares all resources:
- Agent reference
- Skill reference
- Dashboard page (route, label, icon)
- Cron jobs (daily + weekly)

Kiro Crew reads this file to register, enable, and manage the app lifecycle.

### 2. Agent (`agents/tarot-reader.json`)

Defines the AI agent with:
- **Model**: `auto` (Crew selects the best available)
- **Prompt**: Detailed system instructions for the oracle persona, data collection process, and output format rules
- **Tools**: `@kirocrew-core` for shell access (git commands)

The agent is the execution engine — it runs git commands, analyses the output, and produces the structured reading.

### 3. Skill (`skills/tarot-reading/SKILL.md`)

A markdown knowledge file loaded on-demand when trigger words appear. Contains:
- The full tarot deck (18 archetypes with signal patterns)
- Per-card-type metric specifications
- Reading format template
- Style rules and constraints
- Data collection command reference
- Edge case handling

The skill teaches the agent HOW to perform readings. The agent prompt tells it WHEN and WHY.

### 4. Cron Jobs

Two scheduled tasks:
- **daily-reading** (`0 9 * * 1-5`): Standard three-card spread, weekday mornings
- **weekly-deep-reading** (`0 9 * * 1`): Deeper Monday analysis covering the full previous week

Crew registers these on app enable and deregisters on disable.

### 5. Dashboard UI (`ui/`)

A React component using `@kirocrew/app-sdk`:
- Fetches readings from the app API
- Displays cards with metrics, actions, and trends
- Shows reading history with expandable detail
- Pre-built to `ui/dist/index.mjs` (no build step required for installation)

## Data Flow

### On-Demand Reading

```
User message ("Read my tarot")
  → Gateway routes to tarot-reader agent
    → Skill loaded (trigger word match)
      → Agent runs 10 git commands
        → Agent analyses patterns
          → Agent selects 3 archetypes
            → Structured output returned to user
              → Reading stored for dashboard
```

### Cron Reading

```
Cron fires (9 AM weekday)
  → Gateway spawns agent session
    → Same flow as above
      → Result delivered to dashboard + connected channels
```

## Design Decisions

1. **Why tarot?** — Metrics dashboards exist but nobody checks them. The tarot metaphor creates an engaging daily ritual that people actually look forward to. The insight underneath is the same quality data.

2. **Why 18 cards?** — Covers the full spectrum of code situations without being overwhelming. Each card maps to a distinct, recognisable pattern.

3. **Why copy-pasteable commands?** — Reduces friction from "I see the problem" to "I'm investigating the problem" to zero.

4. **Why trends?** — A single reading is interesting. Recurring patterns across readings are actionable intelligence. Trends turn a novelty into a monitoring tool.

5. **Why pre-built UI?** — Removes the npm install barrier. Clone, install, enable — working app in under a minute.
