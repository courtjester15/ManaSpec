# ManaSpec weekly engineering digest

## Week of December 28, 2026

### Verified since the previous digest

- **Mobile and first spec.** Three hosted Chromium jobs passed on their first attempt at #50 head `943be3fa`. They exercised responsive Notes, exact foil/nonfoil search and keyboard navigation, discovery failure and retry, sealed-product detail, first-spec planning and evidence, buy and partial sale. Loopback was ready in about 1.02 s, Chromium launched in 189–222 ms, and Radar became usable in 119–197 ms. Candidate gates passed 119 tests, four builds, artifact drift and release/recovery packaging. [Chromium](https://github.com/courtjester15/ManaSpec/actions/runs/52052093442) · [Candidate gates](https://github.com/courtjester15/ManaSpec/actions/runs/52052093425) · [PR evidence](https://github.com/courtjester15/ManaSpec/pull/50#issuecomment-8111094316)
- **Offline and rollback.** #51 at `9a6cad88` passed hosted Chromium and 125 candidate tests. Synthetic profiles reopened at three widths with the server stopped. Notes persisted and offline buy and sale drafts required a fresh confirmation after reconnect. Desktop Chromium exercised worker update, scoped retirement during ordinary navigation and standalone launch with the server stopped. This proof used #49 base `f8e27bc0`. [Offline smoke](https://github.com/courtjester15/ManaSpec/actions/runs/52219361204) · [Candidate gates](https://github.com/courtjester15/ManaSpec/actions/runs/52219361316)
- **True-cost trade recovery.** #38 at `e72e814c` passed 47 focused tests. All 35 injected persistence failures preserved the prior state and retry saved exactly one intended event. Seven export/import round trips preserved receipt and reversal data. This evidence covers storage and selectors. Browser cancel/retry and rendered totals agreement remain open. [Trade recovery evidence](https://github.com/courtjester15/ManaSpec/pull/38#issuecomment-8079143115)
- **CI diagnostics.** Two candidate runs timed out after reporting the rebuilt Pages manifest and before the first validation log. Same-head retries passed. #49 at `ea817d96` split Pages sync, manifest writing and rebuilt validation into separately timed steps. The first run passed and the stall did not recur. Its cause remains open. [Failed attempts and retries](https://github.com/courtjester15/ManaSpec/pull/49#issuecomment-8138702280) · [Timed run](https://github.com/courtjester15/ManaSpec/actions/runs/52223438603)

### Outstanding PRs

- Promotion stack in dependency order. [#18](https://github.com/courtjester15/ManaSpec/pull/18) · [#21](https://github.com/courtjester15/ManaSpec/pull/21) · [#23](https://github.com/courtjester15/ManaSpec/pull/23) · [#25](https://github.com/courtjester15/ManaSpec/pull/25) · [#37](https://github.com/courtjester15/ManaSpec/pull/37)
- True-cost trades and market evidence, exit comparison and first-spec work. [#38](https://github.com/courtjester15/ManaSpec/pull/38) · [#47](https://github.com/courtjester15/ManaSpec/pull/47)
- Engineering checks, mobile and offline. #49 and #50 target #47. #51 targets #49. Review each head against its own base and refresh evidence when the stack moves. [#49](https://github.com/courtjester15/ManaSpec/pull/49) · [#50](https://github.com/courtjester15/ManaSpec/pull/50) · [#51](https://github.com/courtjester15/ManaSpec/pull/51)

### Blockers and decisions

- Vanilla remains the production reference. React promotion still requires direct-file recovery evidence, fresh authorized read-only compatibility evidence at the owner origin, and release/rollback rehearsal. [Promotion gate](https://github.com/courtjester15/ManaSpec/issues/27)
- The hosted pilot supplies reproducible browser behavior on synthetic data. Manual visual critique of #50 and #51 and device-specific installation QA remain open. The in-app attachment timeout cause is unconfirmed. Keep the mobile and offline acceptance checks distinct when consolidating CI. [Browser pilot](../ENGINEERING_QUEUE.md#browser-verification-pilot)
- Keep beginner work centered on finding and planning an exact printing with clear evidence and price status. For experienced speculators, prioritize auditable cost basis and net exit comparison. Reconcile opening holdings and events before changing ownership authority. [Product direction](https://github.com/courtjester15/ManaSpec/issues/26) · [Ledger reconciliation](https://github.com/courtjester15/ManaSpec/issues/29)

### Next priorities

1. Advance #27's direct-file and release recovery proof on synthetic data in an authorized environment. Track owner-origin compatibility separately.
2. Review #50 and #51 screenshots through a permitted artifact path. Check #51 against the current #49 base before requesting review, then record any device-specific install gap.
3. Close #38's exact-head browser cancel/retry and rendered totals checks before using true-cost results as the basis for #29's read-only reconciliation.
