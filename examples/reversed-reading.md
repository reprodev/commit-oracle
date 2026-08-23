# Example: Reading With Reversed Cards

This example shows how reversed cards and synergies work together in a reading. It demonstrates what happens when a previously-problematic area improves.

---

```
🔮 Commit Oracle Reading — August 23, 2026
The cards reveal what the commit history whispers...
Repository: ~/projects/payment-api
Period analysed: Aug 16 – Aug 23, 2026 (34 commits, 3 contributors)

━━━ PAST ━━━
⚡ The Tower (Reversed) — src/auth/tokenValidator.js

📊 Metrics:
  • 3 commits this week (down from 23 last month)
  • 0 bug-fix commits this week (was 35% bug-fix ratio)
  • 0 reverts
  • Last bug fix: 12 days ago (longest stable stretch in 2 months)
  • Coverage added: 78% (was 34%)

🔮 Reading:
  What once was The Tower — crumbling, patched 23 times, feared by all —
  now stands rebuilt. The 12-day stable stretch is the longest since Sprint 3.
  The reversed Tower speaks of renewal: what collapsed has been rebuilt
  stronger. The foundation holds. For now.

⚡ Actions:
  1. Verify stability continues: `git log --oneline --since="14 days" -- src/auth/tokenValidator.js`
  2. Celebrate: share the coverage improvement with the team
  3. Watch: if commits spike again, the Tower may re-emerge upright

📈 Trend: Improving — was Tower (upright) for 3 consecutive weeks, now reversed.
   The refactor worked. Maintain vigilance.

━━━ PRESENT ━━━
👥 The Lovers (Reversed) — src/api/orders.js & src/db/orderQueries.js

📊 Metrics:
  • Co-change rate: 45% this week (down from 92% last week)
  • New file created: src/orders/OrderRepository.ts (interface extracted)
  • orders.js changed 4 times WITHOUT orderQueries.js changing
  • Import structure: orderQueries now implements OrderRepository interface
  • Contributors: same 2 developers, but working independently now

🔮 Reading:
  The Lovers, once codependent, now find healthy separation. The 92%
  coupling has dropped to 45% in a single week — the interface extraction
  is working. They still know each other, still work together when needed,
  but each can now change alone. This is what healthy boundaries look like
  in code.

⚡ Actions:
  1. Verify decoupling: `git log --oneline --since="7 days" -- src/api/orders.js`
  2. Ensure the interface is tested: `npm test -- src/orders/OrderRepository`
  3. Continue: consider extracting pricing logic next

📈 Trend: Improving — was Lovers (upright, 92% coupling) last week.
   Interface extraction reduced coupling by 47 percentage points.

━━━ FUTURE ━━━
🃏 The Fool — src/services/webhooks/

📊 Metrics:
  • 2 new files created yesterday
  • 0 test files in this directory
  • 94 lines of code, growing fast
  • 1 TODO: "handle retry logic"
  • No error handling visible in initial implementation

🔮 Reading:
  While your past modules heal and your present code decouples, a new
  Fool steps forward. The webhooks service emerged yesterday with the
  optimism of fresh code and the vulnerability of zero tests. History
  does not repeat — but it rhymes. The patterns that created the Tower
  begin here if unchecked.

⚡ Actions:
  1. Create test file: `touch src/services/webhooks/webhooks.test.ts`
  2. Address the TODO: retry logic is critical for webhooks
  3. Add error handling before this grows past 150 lines

📈 Trend: New — first appearance. Catch it early.

━━━ SYNERGY DETECTED ━━━
⚡ The Tower (Reversed) + 🃏 The Fool = "The Cycle"
The Tower that once collapsed is now rebuilt — but a new Fool walks the
same path the Tower once did. The lesson of the past must be applied to
the future, or the cycle repeats.

━━━ THE SPREAD SPEAKS ━━━
Your codebase tells a story of recovery: The Tower is rebuilt (12 days
stable), The Lovers have found healthy boundaries (45% coupling), but
The Fool emerges as a reminder that new code can repeat old mistakes.
The synergy is clear — apply the lessons of your past collapse to this
new module before it needs its own Tower moment.

🎯 Top Priority: Add tests to src/services/webhooks/ TODAY. You learned
   this lesson the hard way with tokenValidator. The Fool doesn't have to
   become the Tower. Run: `npm test -- --coverage src/services/webhooks/`
```

---

## Why This Reading Is Interesting

1. **Two reversed cards** show the codebase is improving — not all readings are doom and gloom
2. **The Fool contrasts with the reversed cards** — new risk emerging even as old risks resolve
3. **The Cycle synergy** is unique to this combination — connects past lessons to future risk
4. **The Top Priority references history** — "you learned this the hard way" ties the narrative together
5. **Concrete improvement numbers** (92% → 45% coupling, 35% → 0% bug-fix ratio) make the reversed cards credible
