# Commit Oracle — Specification

## Requirements

### Problem Statement
Developers lack a daily habit of reviewing their codebase health. Metrics dashboards exist but nobody checks them. We need a format that's engaging enough to build a daily habit around, while delivering genuinely useful engineering insights.

### User Stories

1. As a developer, I want to receive a daily code health summary so I can catch problems before they escalate.
2. As a team lead, I want to see which modules are accumulating technical debt so I can prioritise refactoring.
3. As a developer, I want actionable commands I can copy-paste so I don't have to figure out the diagnostic steps myself.
4. As a developer, I want to track trends over time so I can see if a recurring problem is getting better or worse.

### Acceptance Criteria

- [ ] Draws three cards (Past, Present, Future) from a deck of 18 archetypes
- [ ] Each card is grounded in real git data (commit counts, file churn, co-changes)
- [ ] Each card includes 4-5 concrete metrics
- [ ] Each card includes 2-3 copy-pasteable action commands
- [ ] Each card includes a trend indicator (new/recurring/escalating/improving)
- [ ] The spread ends with a unified message connecting all three cards
- [ ] A single Top Priority action is highlighted
- [ ] Runs automatically via cron (daily weekdays + weekly Monday deep reading)
- [ ] Dashboard page shows current and past readings
- [ ] Handles edge cases (empty repo, no recent commits, single file)

## Design

### Architecture

```
┌─────────────────────────────────────────────────┐
│                  Kiro Crew Gateway               │
├─────────────────────────────────────────────────┤
│                                                  │
│  ┌─────────┐   ┌──────────┐   ┌─────────────┐  │
│  │  Cron   │──▶│  Agent   │──▶│  Dashboard  │  │
│  │ (daily) │   │ (oracle) │   │    (UI)     │  │
│  └─────────┘   └────┬─────┘   └─────────────┘  │
│                      │                           │
│                ┌─────▼─────┐                     │
│                │   Skill   │                     │
│                │  (tarot   │                     │
│                │  mapping) │                     │
│                └───────────┘                     │
│                                                  │
└─────────────────────────────────────────────────┘
                       │
                       ▼
              ┌─────────────────┐
              │   Target Repo   │
              │  (git commands) │
              └─────────────────┘
```

### Data Flow

1. Cron triggers → spawns agent session
2. Agent loads tarot-reading skill
3. Agent runs 10 git commands against target repo
4. Agent analyses output, identifies 3 significant patterns
5. Agent maps patterns to tarot archetypes using skill rules
6. Agent produces structured reading with metrics + actions
7. Reading stored → appears in dashboard + connected channels

### Card Selection Algorithm

Priority order for each position:
- **Past**: Highest lifetime commits, oldest unresolved patterns, established architecture
- **Present**: Highest 7-day churn, most active branches, hottest files
- **Future**: New untested code, growing complexity, converging patterns

Constraint: No archetype may repeat across the three positions.

## Implementation Tasks

- [x] Create app manifest (app.json)
- [x] Build tarot-reader agent with comprehensive prompt
- [x] Write tarot-reading skill with 18 archetypes and per-card metrics
- [x] Implement dashboard UI (React + Vite)
- [x] Add daily and weekly cron jobs
- [x] Create install scripts (Windows + macOS/Linux)
- [x] Write comprehensive README with demo output
- [x] Add visual assets (SVG banner, card spread, card back)
- [x] Add interactive dashboard preview (docs/demo.html)
- [x] Include .kiro directory with steering and specs
