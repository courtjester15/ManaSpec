# ManaSpec weekly engineering digest

## Week of December 21, 2026

### Completed

- Fixed static rendering for the responsive mobile table. [PR #50](https://github.com/courtjester15/ManaSpec/pull/50) at `b7309ec5` passed 119 tests, all four builds, generated artifact checks and release packaging. [CI](https://github.com/courtjester15/ManaSpec/actions/runs/51504607356)
- Rechecked the React promotion PR stack through [draft #37](https://github.com/courtjester15/ManaSpec/pull/37) at `ab281946`. Live branch comparisons showed intact ancestry. Exact-head candidate CI passed. [CI](https://github.com/courtjester15/ManaSpec/actions/runs/41373952397)
- Reviewed true-cost [PR #38](https://github.com/courtjester15/ManaSpec/pull/38) at `e72e814c` from a clean detached checkout. A focused local run passed 39 tests. A synthetic mixed-finish trade and reversal reconciled cash, basis and realized profit. The local offline npm cache lacked the pinned Vite package, so the full local install and build remain unverified. [Exact-head CI](https://github.com/courtjester15/ManaSpec/actions/runs/42316574400)

### Outstanding PRs

- Promotion stack in dependency order. [#18](https://github.com/courtjester15/ManaSpec/pull/18) · [#21](https://github.com/courtjester15/ManaSpec/pull/21) · [#23](https://github.com/courtjester15/ManaSpec/pull/23) · [#25](https://github.com/courtjester15/ManaSpec/pull/25) · [#37](https://github.com/courtjester15/ManaSpec/pull/37)
- True-cost trades and market/exit/first-spec candidate. [#38](https://github.com/courtjester15/ManaSpec/pull/38) · [#47](https://github.com/courtjester15/ManaSpec/pull/47)
- Engineering checks, mobile and offline. #50 branches from #47. #51 branches from #49. Review their exact heads independently. [#49](https://github.com/courtjester15/ManaSpec/pull/49) · [#50](https://github.com/courtjester15/ManaSpec/pull/50) · [#51](https://github.com/courtjester15/ManaSpec/pull/51)

### Blockers and decisions

- React promotion still needs direct-file recovery evidence and a fresh, authorized compatibility check for the owner origin. Vanilla remains the production reference. [#27](https://github.com/courtjester15/ManaSpec/issues/27)
- Mobile visual, keyboard and trade walkthroughs remain open. In-app tab creation timed out. Investigate a hosted Chromium smoke path on synthetic data. [Browser pilot](../ENGINEERING_QUEUE.md#browser-verification-pilot)
- Adopt a single engineering writer across scheduled sessions and keep durable review evidence in the existing Issue/PR chain. This week’s trade finding reinforces the #29 migration requirement to preserve weighted basis and reconcile lots and events before changing ownership authority. [#29](https://github.com/courtjester15/ManaSpec/issues/29)

### Next priorities

1. Finish #28’s synthetic persistence-failure, export/import and reload evidence for true-cost receipts and reversals.
2. Investigate the [browser smoke pilot](../ENGINEERING_QUEUE.md#browser-verification-pilot) in the #48 candidate workflow and use the results to close mobile QA gaps.
3. Reconcile the existing promotion stack and exact-head results. Advance the reversible parts of #27 and maintain its open release gates.
