# Issue #32 offline access candidate

December 3, 2026. Stacked on PR #49 at `38ac036`. This change is under review independently of React promotion.

## Delivered

- The hosted builds generate an installable manifest and a versioned worker. The precache includes the entry page, icons, built JavaScript and CSS, the lazy chart, and the bundled sealed catalog. It excludes map files, quotes, image-provider responses and portfolios. Cache names include the full worker scope, including the GitHub Pages subpath.
- A prepared app reopens its ordinary React routes with the existing browser-local records. Offline work includes saved search, bundled sealed discovery, notes, plan edits, saved market research and backup export. Saved quote dates and missing values retain their meaning. Recovery uses the existing storage adapter and backup format.
- The trade and reversal forms retain draft fields on a connection failure. A trade requires explicit confirmation after connecting, and an in-flight confirmation cannot commit twice. Cash reset, holding deletion, price refresh and backup replacement use the same online entry guard. A cancelled trade or restore form cannot commit after its connection check returns.
- The first release uses the existing browser-local store as the authoritative portfolio in each profile. A future hosted adapter would attach an exact asset or note ID and the server revision observed at edit time to each permitted plan or note edit. An idempotent operation ID would allow retry. Reconciliation would compare the base revision before writing and surface newer remote edits for review. The current candidate stores changes locally and has no hosted endpoint or outbox.

## Evidence

- 125 React checks passed. The targeted worker harness exercised cache installation, fallback to the same-scope entry and lazy assets, quota failure, scoped cleanup, replacement while connected and retirement. Storage checks exercised foil identity, unknown price, plan reload, disconnected buy/sell rejection and a single explicit buy after reconnection.
- Static React rendering exercised the populated and empty offline dashboard, last audit timestamp, and the disabled sale confirmation. Existing true-cost, stale-tab, backup and interrupted-write coverage passed.
- The source, formatting, ESLint, repository skill references and vanilla storage/valuation/finish checks passed. Normal, Pages, portable and canonical builds succeeded. Pages verified a 19-file artifact with 10 allowlisted worker assets. The canonical worker references also resolved. The portable build has no worker or hosted web manifest. The guarded vanilla archive assembled with the retirement script.
- The in-app browser timed out opening the healthy preview twice. The loopback server responded with HTTP 200 for the entry, worker and web manifest. Actual PWA installation, offline cold reload, service-worker browser updates and retirement, keyboard/focus, interaction walkthroughs, console, phone and desktop layout, and direct-file portable behavior remain pending.

## Review paths

Run `npm run build` and `npm run preview -- --port 5192 --strictPort` from `react-app/`. Use `http://127.0.0.1:5192/#/admin` on a disposable origin. Confirm offline readiness in Admin, add a synthetic exact asset and note, disconnect and reload, then open the saved position or Radar detail and preview a trade. Reconnect, confirm independently, and export a backup. Repeat on the Pages and canonical paths with private test data only. The rollback procedure is in [Deployment](../DEPLOYMENT.md#offline-access-in-the-react-candidate).
