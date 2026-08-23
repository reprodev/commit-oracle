# Detection Algorithms

How Commit Oracle identifies patterns and selects cards.

## Overview

The oracle analyses a repository through 10+ git commands, then applies pattern-matching rules to select the three most significant findings. Each finding maps to a tarot archetype based on quantitative thresholds.

## Data Collection Phase

```
┌─────────────────────────────────────────────────────┐
│                    Git Repository                     │
└───────────────────────┬─────────────────────────────┘
                        │
              ┌─────────▼─────────┐
              │  10 git commands   │
              └─────────┬─────────┘
                        │
         ┌──────────────┼──────────────┐
         │              │              │
    ┌────▼────┐   ┌────▼────┐   ┌────▼────┐
    │Activity │   │ Churn   │   │ Pattern │
    │ Metrics │   │ Analysis│   │  Match  │
    └────┬────┘   └────┬────┘   └────┬────┘
         │              │              │
         └──────────────┼──────────────┘
                        │
              ┌─────────▼─────────┐
              │  Card Selection   │
              │   (3 cards, no    │
              │    repeats)       │
              └───────────────────┘
```

## Pattern Detection Rules

### 1. Collapse Risk (The Tower)

**Signals:**
```
commits_30d > 15 AND bug_fix_ratio > 0.25
OR
reverts_7d >= 2
OR
commits_30d > team_avg * 4
```

**Metrics collected:**
- `git log --oneline --since="30 days" -- <file> | wc -l` → commit count
- `git log --oneline --grep="fix\|bug\|patch\|hotfix" --since="30 days" -- <file> | wc -l` → bug-fix count
- `bug_fix_count / total_count` → bug-fix ratio
- `git log --oneline --grep="revert\|Revert" --since="7 days" -- <file> | wc -l` → revert count

**Threshold:** Bug-fix ratio > 25% OR commit count > 4× team average

---

### 2. Coupling Detection (The Lovers)

**Algorithm:**
```
For each pair of files changed in the same commit:
  co_change_count[file_a][file_b] += 1

For each pair:
  coupling_score = co_change_count / max(total_changes_a, total_changes_b)

If coupling_score > 0.7:
  → The Lovers candidate
```

**Signals:**
- Two files appear in the same commit > 70% of the time
- Both files have > 5 changes in the analysis period
- The coupling is directional or bidirectional

**Detection method:**
```bash
# Find files that always change together
git log --since="30 days" --name-only --format="" | \
  awk 'NF{a[NR]=$0} !NF{for(i in a) for(j in a) if(i<j) print a[i],a[j]; delete a}' | \
  sort | uniq -c | sort -rn | head -10
```

---

### 3. New Untested Code (The Fool)

**Signals:**
```
file_age < 14 days
AND test_file_exists = false
AND lines_of_code > 50
```

**Detection:**
```bash
# Files created recently
git log --diff-filter=A --since="14 days" --name-only --format="" | sort -u

# For each new file, check if a test file exists
# Pattern: if file is src/foo/bar.ts, look for:
#   src/foo/bar.test.ts
#   src/foo/bar.spec.ts
#   src/foo/__tests__/bar.ts
#   test/foo/bar.test.ts
```

**Threshold:** New file with > 50 lines and no corresponding test file

---

### 4. Abandoned Code (The Hermit)

**Signals:**
```
days_since_last_commit > 90
AND file_is_imported_by >= 1 (still in use)
```

**Detection:**
```bash
# Find the last commit date for each file
git log -1 --format="%ai" -- <file>

# Check if it's still imported
grep -rl "<filename>" src/ | wc -l
```

**Threshold:** > 90 days since last change, still referenced by at least 1 other file

---

### 5. Critical Utility (The Magician)

**Signals:**
```
import_count > 10
AND lines_of_code < 200
AND days_since_last_change > 30 (stable)
```

**Detection:**
```bash
# Count how many files import this module
grep -rl "import.*from.*<module>" src/ | wc -l

# Check file size
wc -l <file>
```

**Threshold:** Imported by > 10 files, under 200 lines, stable (< 3 changes in 30 days)

---

### 6. Sprint Velocity (The Chariot)

**Signals:**
```
commits_7d > 10 (for a single directory/feature)
AND contributors >= 2 working in parallel
AND branch_age > 5 days (not yet merged)
```

**Detection:**
```bash
# Commits per directory this week
git log --since="7 days" --name-only --format="" | \
  sed 's|/[^/]*$||' | sort | uniq -c | sort -rn | head -5

# Contributors to that area
git shortlog -sn --since="7 days" -- <directory>
```

---

### 7. Deceptive Code (The Moon)

**Signals:**
```
test_coverage >= 80% (looks healthy)
AND production_incidents > 0 (but still breaks)
OR
recent_bug_fixes where commit message mentions "edge case" or "timezone" or "race condition"
```

**Detection:**
```bash
# Look for bug fixes in seemingly well-tested areas
git log --oneline --grep="edge\|timezone\|race\|intermittent\|flaky" --since="30 days" --name-only
```

**This card requires judgment** — the agent looks for the disconnect between apparent health (test coverage, CI status) and actual health (production issues, specific bug patterns).

---

### 8. Flakiness (Wheel of Fortune)

**Signals:**
```
revert_then_recommit_pattern >= 2
OR
same_file_changed_then_reverted_then_changed_again
```

**Detection:**
```bash
# Find revert patterns
git log --oneline --grep="revert\|Revert" --since="30 days" --name-only

# Find files with inconsistent change patterns
git log --oneline --since="14 days" -- <file>  # look for fix-revert-fix cycles
```

---

## Card Selection Algorithm

After detecting all candidate patterns:

```
1. Score each candidate by severity:
   - Collapse risk (Tower): severity = bug_fix_ratio × commit_count
   - Coupling (Lovers): severity = coupling_score × co_change_count
   - Untested (Fool): severity = lines_of_code × (1 / days_to_production)
   - Abandoned (Hermit): severity = import_count × days_since_change
   
2. Assign to positions by time relevance:
   - PAST: Oldest pattern (> 30 days established)
   - PRESENT: Most active this week
   - FUTURE: Most recently emerging / trajectory-based
   
3. Constraint: No archetype may repeat.
   If top candidate for two positions is the same card,
   use the second-highest candidate for the less relevant position.

4. Check for reversed:
   If a previously-flagged pattern is IMPROVING (metrics declining
   week over week), draw the card reversed.

5. Check for synergies:
   After all three cards are selected, check the synergy table.
   If a named combination exists, reference it in the spread message.
```

## Trend Detection

Trends are calculated by comparing current readings to stored history:

```
trend = "new"           if card never appeared for this file before
trend = "recurring"     if card appeared 2+ times for same file in 7 days
trend = "escalating"    if metrics are WORSE than last time this card appeared
trend = "improving"     if metrics are BETTER (→ consider drawing reversed)
trend = "stable"        if card appeared before with similar metrics
```

## Confidence Levels

Not all detections are equally certain. The agent should indicate confidence:

- **High confidence**: Direct numeric thresholds met (commit count, revert count)
- **Medium confidence**: Pattern-based detection (co-changes, naming patterns)
- **Low confidence**: Judgment-based (The Moon, edge case detection)

For low-confidence cards, the agent should note: "The oracle senses but cannot confirm — investigate with the suggested commands."
