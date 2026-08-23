# Sample Reading Output

This is what a typical Commit Oracle reading looks like when run against an active repository.

---

```
🔮 Commit Oracle Reading — August 23, 2026
The cards reveal what the commit history whispers...
Repository: ~/projects/payment-api
Period analysed: Jul 24 – Aug 23, 2026 (89 commits, 4 contributors)

━━━ PAST ━━━
👑 The Emperor — src/config/appConfig.ts

📊 Metrics:
  • 31 lifetime commits (created in project's first week)
  • 4 contributors have modified it
  • 14 other files import from this module
  • Config values defined: 47 (was 12 at creation)
  • Breaking change risk: HIGH (everything depends on its shape)

🔮 Reading:
  This file was crowned Emperor on day one and has ruled unchallenged since.
  Its 47 config values have grown organically — what began as 12 clean
  settings is now a sprawling decree. Every service bows to its structure,
  making change dangerous and understanding difficult.

⚡ Actions:
  1. Audit: `git log --oneline -- src/config/appConfig.ts | wc -l`
  2. Map dependents: `grep -rl "appConfig" src/ | wc -l`
  3. Split by domain: create `src/config/auth.ts`, `src/config/payments.ts`,
     `src/config/notifications.ts` — each owning their own slice

📈 Trend: Stable — has been The Emperor since first reading. Not worsening,
   but technical debt compounds silently.

━━━ PRESENT ━━━
🏎️ The Chariot — src/features/checkout/

📊 Metrics:
  • 17 commits in last 5 days (3.4/day velocity)
  • 3 contributors racing in parallel on same directory
  • 400+ new lines per day
  • 0 integration tests added
  • Branch age: 8 days, not yet rebased on main
  • Open PR comments: 7 unresolved

🔮 Reading:
  The Chariot surges forward with tremendous velocity — 17 commits, three
  drivers, 400 lines daily. But the reins are held by many hands with no
  coordination gate. The branch diverges further from main each day, and
  zero integration tests guard the path ahead. Speed without direction
  is just chaos with momentum.

⚡ Actions:
  1. Check divergence: `git log main..feature/checkout --oneline | wc -l`
  2. Add integration test: create `src/features/checkout/__tests__/checkout.integration.test.ts`
  3. Rebase NOW before it gets worse: `git rebase main` (resolve conflicts while they're small)
  4. Resolve those 7 PR comments — they'll be 20 by Monday

📈 Trend: New — first appearance. Velocity is increasing daily.

━━━ FUTURE ━━━
🌑 The Moon — src/utils/dateHelpers.js

📊 Metrics:
  • Only 2 commits this month (low activity)
  • BUT: both commits were bug fixes for timezone issues
  • Test coverage: 94% (looks healthy!)
  • Production incidents traced here: 2 (in last 30 days)
  • All tests pass in CI... but CI runs in UTC only

🔮 Reading:
  The Moon's deception runs deep. 94% coverage. All tests green.
  Yet two production incidents this month — both timezone bugs that
  only manifest for users east of UTC+5. The tests pass because they
  test the happy path in the happy timezone. The Moon shows one face
  to CI and another to production.

⚡ Actions:
  1. Find the gaps: `TZ=Asia/Kolkata npx jest src/utils/dateHelpers.test.js`
  2. Add property test: randomised timezone offsets with `fast-check`
  3. Add CI matrix: run tests in UTC, UTC+5:30, UTC+12, UTC-8
  4. Audit: `git log --grep="timezone\|tz\|UTC" --oneline -- src/utils/`

📈 Trend: Recurring — timezone bugs appeared in 2 of last 4 readings.
   Pattern is NOT improving. Fundamental approach may be flawed.

━━━ THE SPREAD SPEAKS ━━━
Your architecture was set by an Emperor who never planned for this scale,
your team charges forward at Chariot speed without guardrails, and a quiet
Moon hides bugs that only distant users will find. The common thread: all
three problems are invisible to your current testing and review process.

🎯 Top Priority: Run `TZ=Asia/Kolkata npx jest src/utils/dateHelpers.test.js`
   RIGHT NOW. Two production incidents in a month from the same root cause
   means a third is coming. This is a 5-minute check that prevents a weekend
   incident.
```

---

## What the agent analysed to produce this reading:

**Commands run:**
```bash
git log --oneline --since="30 days ago"                          # 89 commits
git log --oneline --since="7 days ago" --name-only               # checkout/ dominates
git shortlog -sn --since="30 days ago"                           # 4 active contributors
git log --diff-filter=A --since="14 days ago" --name-only        # 12 new files
git log --oneline --grep="fix\|bug" --since="30 days" --name-only # 11 bug fixes
git log --all --oneline -- src/config/appConfig.ts               # 31 lifetime commits
git log --oneline --since="7 days" -- src/features/checkout/     # 17 commits this week
git log --oneline --since="30 days" -- src/utils/dateHelpers.js  # 2 commits, both fixes
grep -rl "appConfig" src/ | wc -l                                # 14 dependent files
find src/features/checkout -name "*.test.*"                      # 0 integration tests
```

**Key signals detected:**
- `src/config/appConfig.ts` — high import count (14), lifetime 31 commits, structural chokepoint
- `src/features/checkout/` — 17 commits in 5 days, 3 parallel contributors, 0 integration tests
- `src/utils/dateHelpers.js` — 94% coverage BUT 2 timezone production incidents, tests only run in UTC

**Card selection logic:**
- Past: Emperor — file from day one that dictates architecture, never refactored
- Present: Chariot — highest velocity area this week, multiple contributors racing
- Future: Moon — deceptive coverage hiding real production bugs, pattern recurring
