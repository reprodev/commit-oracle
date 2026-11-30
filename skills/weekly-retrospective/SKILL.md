---
name: weekly-retrospective
description: Deep weekly reading format for Monday spreads — compares this week vs last, tracks card history, and sets the week's intention
triggers: [weekly, retrospective, monday, deep reading, week summary, week review]
always: false
---

# Weekly Deep Reading

This skill is used for the **Monday deep reading** — a more thorough spread that looks back at the full previous week and sets the tone for the week ahead.

## How It Differs From Daily Readings

| Aspect | Daily Reading | Weekly Deep Reading |
|--------|--------------|---------------------|
| Time range | Last 7 days (Present), 30 days (Past) | Full previous week vs the week before |
| Depth | 3 cards, quick metrics | 3 cards + Card of the Week + Week-over-Week comparison |
| Tone | Quick morning check-in | Reflective retrospective |
| Focus | What's hot right now | What patterns defined the week |
| Output | Actions for today | Intentions for the week ahead |

## Weekly Reading Format

```
🔮 Weekly Deep Reading — Week of [date]
The oracle reflects on what the past seven days have wrought...
Repository: [repo name/path]
Period: [Monday to Friday of previous week]
Commits this week: [count] | Last week: [count] | Change: [+/-X%]
Contributors active: [count]

━━━ CARD OF THE WEEK ━━━
[emoji] [Card Name] — appeared [X] times across daily readings

This week was defined by [archetype]. [Explanation of why this card
dominated — what pattern kept recurring and what it means for the
project's trajectory.]

━━━ THE WEEKLY SPREAD ━━━

[Standard 3-card spread with enhanced metrics comparing this week vs last]

━━━ WEEK-OVER-WEEK ━━━

📊 Velocity:
  • Commits: [this week] vs [last week] ([+/-X%])
  • Files changed: [this week] vs [last week]
  • New files: [count] | Deleted files: [count]
  • Bug-fix ratio: [this week %] vs [last week %]

📊 Health Indicators:
  • Hot files (>5 changes): [list top 3]
  • Stable files (0 changes, previously hot): [list]
  • New coupling detected: [any new co-change patterns?]
  • Resolved issues: [files that were flagged last week but stabilised]

━━━ INTENTIONS FOR THE WEEK ━━━

Based on this reading, the oracle sets three intentions:

1. 🛡️ PROTECT: [Something stable that needs guarding this week]
2. ⚔️ ADDRESS: [The most urgent pattern that must be dealt with]
3. 🌱 NURTURE: [Something growing that needs care — tests, docs, reviews]

━━━ THE SPREAD SPEAKS ━━━
[Weekly summary connecting cards, patterns, and intentions]

🎯 This Week's Priority: [The single most impactful thing to accomplish
this week, informed by the full analysis]
```

## Card of the Week Logic

Track which archetypes appeared in daily readings throughout the week:

1. If one card appeared 3+ times for the SAME file → it's the Card of the Week
2. If one card appeared 3+ times for DIFFERENT files → the pattern is systemic
3. If no card repeated → "No dominant archetype — a balanced week"

### Card of the Week Commentary

| Frequency | Interpretation |
|-----------|---------------|
| 3 out of 5 days | "A persistent presence — this pattern defined your week" |
| 4 out of 5 days | "Near-constant — this is now critical and demands immediate action" |
| 5 out of 5 days | "The week belonged entirely to [card]. This is no longer a warning — it is the reality." |

## Week-over-Week Comparison

For each metric, indicate trajectory:
- 📈 **Rising** (>10% increase)
- 📉 **Falling** (>10% decrease)
- ➡️ **Stable** (within 10%)

Colour commentary for notable changes:
- Commit velocity up + bug-fix ratio up = "Moving fast but breaking things"
- Commit velocity up + bug-fix ratio down = "Productive week — shipping quality"
- Commit velocity down + no new issues = "Consolidation — the code rests"
- New coupling detected = "New dependencies forming — watch these"

## Weekly Intentions

The three intentions should be:

1. **PROTECT** — Identify something from the "Strength" or "Star" category that could degrade this week. What's stable that needs active protection?

2. **ADDRESS** — The highest-risk item from the reading. What's the one thing that, if left alone, will be worse by Friday?

3. **NURTURE** — Something in early stages that needs investment. New code needing tests, a refactor that needs continuation, documentation that's half-done.

## Data Collection (Extended)

In addition to the standard data collection, the weekly reading should also gather the following. Run each command on its own, in exactly this shape: scheduled readings run with nobody to approve commands, so a command with a pipe (including a `|` inside quotes), `;`, `&&` or redirection waits for approval and is refused after three minutes. Count by reading the output, not with `wc`, `sort` or `uniq`.

```bash
# Week-over-week comparison: exact counts for each window
git rev-list --count --since="14 days ago" --until="7 days ago" HEAD   # last week's commits
git rev-list --count --since="7 days ago" HEAD                          # this week's commits

# Bug-fix ratio comparison: one --grep per word (git combines them with OR); -i ignores case
git rev-list --count -i --grep=fix --grep=bug --since="14 days ago" --until="7 days ago" HEAD
git rev-list --count -i --grep=fix --grep=bug --since="7 days ago" HEAD

# Files that were hot last week but quiet this week (resolved?): list the files changed in each window,
# then count how often each appears yourself
git log --since="14 days ago" --until="7 days ago" --name-only --format=

# New coupling (files changed together this week that weren't before)
git log --since="7 days ago" --name-only --format=%h
git log --format=%h -- <file>   # once per file, to compare hash lists
```

## Tone

The weekly reading should feel more reflective and wise than the daily reading:
- Daily = quick oracle consultation before battle
- Weekly = sitting with the elder after the campaign, reviewing the map

Use phrases like:
- "The week revealed..."
- "What began as [X] on Monday had become [Y] by Friday"
- "The pattern speaks of..."
- "Looking ahead, the cards counsel..."
