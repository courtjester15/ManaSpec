# ManaSpec Docs

Current product authority is [Epic #26](https://github.com/courtjester15/ManaSpec/issues/26); [Issue #27](https://github.com/courtjester15/ManaSpec/issues/27) is first in the execution queue. Pete and Dex own normal product/UX/engineering decisions. The [promotion report](audits/issue-27-react-promotion-2026-11-01.md) distinguishes actual proof from remaining cutover blockers. React is the selected forward direction; vanilla remains deployed until those gates pass.

This folder holds ManaSpec's canonical product and technical truth. **For work:** start with [AGENTS.md](../AGENTS.md), then [WORKFLOW.md](WORKFLOW.md) and the approved Issue; read only the relevant owning docs. The roadmap is directional, not a blanket assignment.

The `dev notes/` folder contains raw daily notes and historical planning memory. Use `dev notes/inbox/` for current brainstorming and beta observations, and `dev notes/archive/` for older reference notes. Do not treat dev notes as active instructions.

## React research and exit workflows — candidate only

The dependent #36/#43/#30 candidate adds exact-asset manual market evidence and premium-print research, a three-route exit comparison desk using #28 true-cost math, and progressive Radar/Positions table views. Start on Radar for an optional thesis/target and Watch & record buy; open a Position's Compare exits for partial/full batch net outcomes and a confirmed cash-sale handoff. Research never changes holdings or market valuation. See the [sprint evidence and precise review paths](audits/market-exit-workflow-2026-11-11.md) for implemented scope and blocked interactive checks. Vanilla remains deployed; #27/#38 gates remain open.

## Offline access in the React candidate

After Admin shows **Offline launch · Ready on this device**, a previously opened hosted candidate can reopen using this browser’s saved Radar, Positions, Signals, Transactions and History. You can search saved assets, add exact sealed products from the bundled catalog, and save notes and plans locally. The offline banner shows the last recorded single-price audit when available. Individual prices retain their source, date and unknown state.

Recording or reversing trades, deleting holdings, resetting cash, restoring backups and running a provider price audit require a connection. Reconnect and confirm any trade again. Export remains available offline. See [offline build and recovery details](DEPLOYMENT.md#offline-access-in-the-react-candidate).

## Start Here

- [Agent map](../AGENTS.md): short work orders, autonomy, safety and PR authority.
- [Workflow](WORKFLOW.md): canonical contributor lifecycle, Issue readiness, validation and doc closure.
- [README](README.md): product shape, current workflow behavior, and module lineup.
- [Product Principles](PRODUCT_PRINCIPLES.md): stable product philosophy and decision mindset.
- [Architecture](ARCHITECTURE.md): how the authoritative vanilla application is built and how the implemented React spike is bounded from it.
- [React Spike Architecture](REACT_SPIKE_ARCHITECTURE.md): implemented React structure, state, persistence, UI, build, and remaining validation boundaries.
- [Data Model](DATA_MODEL.md): important entities and how they relate.
- [Style Guide](STYLE_GUIDE.md): UI language, terminology, table conventions, and design rules.
- [Roadmap](ROADMAP.md): current phase, next work, and future phases.
- [Engineering Execution Brief Standard](standards/APEX_ENGINEERING_EXECUTION_BRIEF_STANDARD.md) / [template](templates/IMPLEMENTATION_BRIEF_TEMPLATE.md): **optional** added detail for Standard/High-Risk work when the executable Issue alone is insufficient.
- [React Modernization Spike](REACT_MIGRATION_NOTES.md): approved experiment scope, parity order, compatibility rules, and promotion gates.
- [React Spike Progress](REACT_SPIKE_PROGRESS.md): implementation milestones, validation evidence, and unresolved checks.
- [Libraries](LIBRARIES.md): local inventory, React dependency evaluation, adoption records, and CDN-versus-local policy.
- [Deployment](DEPLOYMENT.md): dual vanilla/React Pages model, portable local use, validation, rollback, and removal.
- [Beta Deployment](BETA_DEPLOYMENT.md): GitHub Pages setup, localStorage behavior, backup workflow, and tester handoff checklist.
- [Beta Tester Guide](BETA_TESTER_GUIDE.md): short trusted-tester handoff guide for beta usage, safety, and feedback.
- [Decisions](DECISIONS.md): short log of durable product, architecture, and data choices.
- [Parking Lot](PARKING_LOT.md): useful ideas that are not yet roadmap commitments.
- [Changelog](../CHANGELOG.md): human-readable history of meaningful workflow, product, and process changes.
- [History](../HISTORY.md): reconstructed narrative of how ManaSpec evolved and why major milestones mattered.

Normal execution is: `AGENTS.md` → `WORKFLOW.md` → approved Issue → affected ownership doc → relevant source/tests. Do not load every document or historical audit merely to start a task.

## Documentation Ownership Map

- `../AGENTS.md`: short agent entry point, authority, MTD and self-review obligations.
- `WORKFLOW.md`: contributor lifecycle, P/E Issue readiness, QA, branch/PR and owner acceptance rules.
- `README.md`: what ManaSpec is, current workflow behavior, module lineup, and where to start.
- `PRODUCT_PRINCIPLES.md`: stable product philosophy and decision mindset.
- `ARCHITECTURE.md`: how the authoritative vanilla app is built, including boot flow, module ownership, rendering flow, storage ownership, and the React boundary.
- `REACT_SPIKE_ARCHITECTURE.md`: implemented React-only architecture, delivery outputs, and remaining validation gates; it does not redefine vanilla product truth.
- `DATA_MODEL.md`: conceptual entities, relationships, ownership, lifecycle, and ledger migration context.
- `STYLE_GUIDE.md`: terminology, UI language, dense table rules, formatting conventions, and product feel.
- `ROADMAP.md`: active phase, next work, beta gates, and future phases.
- `standards/APEX_ENGINEERING_EXECUTION_BRIEF_STANDARD.md` and `templates/IMPLEMENTATION_BRIEF_TEMPLATE.md`: optional supplemental planning for complex/risky Issues, not mandatory duplicate plans.
- `REACT_MIGRATION_NOTES.md`: active React spike charter, parity sequence, compatibility contract, and promotion decision criteria.
- `REACT_SPIKE_PROGRESS.md`: dated implementation and validation evidence for the experiment.
- `LIBRARIES.md`: dependency inventory, category audit, selection rules, and adoption records.
- `DEPLOYMENT.md`: dual Pages artifact, React portable output, redeploy, rollback, and removal.
- `BETA_DEPLOYMENT.md`: closed beta GitHub Pages deployment, update workflow, storage expectations, and tester instructions.
- `BETA_TESTER_GUIDE.md`: public-ish closed beta tester instructions, backup guidance, feedback expectations, and known limits.
- `DECISIONS.md`: durable choices and why they were made.
- `PARKING_LOT.md`: useful but uncommitted ideas.
- `CHANGELOG.md`: human-readable history of meaningful changes.
- `HISTORY.md`: project evolution narrative, origin story, major milestones, and retrospective context.
- `audits/`: dated reviews, audit plans, and diagnostic snapshots; not active authority unless findings are promoted into active docs.
- `dev notes/`: raw or historical project memory, not active authority.

## Product Shape

ManaSpec is an MTG speculation tracking and decision-support terminal.

It replaces scattered spreadsheets with a structured workflow for:

- Finding speculative card opportunities.
- Watching ideas before purchase.
- Recording buys and sells.
- Tracking printing-level positions.
- Monitoring price movement and target states.
- Reviewing outcomes against the user's saved notes and plan.

ManaSpec does not make trading decisions. It provides visibility, structure, and discipline around user-driven speculation.

ManaSpec is not a collection tracker, inventory nostalgia tool, prediction engine, automated trading advisor, or multi-user finance platform.

## Current Stack And Implementation Status

ManaSpec currently has two maintained frontend implementations over the same product and storage contracts:

- The vanilla HTML/CSS/JavaScript application at the repository root remains the production/beta and behavioral source of truth.
- The React 19 + Vite 8 application under `react-app/` has completed Issue #15 expansion/parity checkpoints and Issue #16's sealed-product vertical slice. It is an alpha-readiness candidate, not yet the canonical frontend.
- React Router provides hash-safe workflow routes for development, the portable build, and the `/ManaSpec/react-spike/` Pages artifact.
- Both implementations use Scryfall for single-card identity, printings, and pricing snapshots and use compatible localStorage records with no backend. React additionally bundles a generated MTGJSON sealed-product catalog; sealed values are timestamped manual market checks because the verified official MTGJSON price feed is card-only.
- Vanilla uses ManaSpec-native table rendering through `js/ui/table.js`; React uses Tabulator 6.5.2 behind one ManaSpec-owned wrapper across all five dense routes and Chart.js 4.5.1 only for Price History.

React is now the likely forward implementation path because it has demonstrated the full application shape and improves maintainability. That direction is not a production cutover: vanilla remains the parity oracle and authoritative deployed behavior until a separate promotion decision is recorded.

ManaSpec is local-first for user state, but it is not offline-only. Scryfall-backed single search and price refresh require network access. React sealed discovery uses the bundled catalog, while exact TCGplayer product links require network access.

## CSS Structure

Active app styling is layered through `css/style.css`.

For project-wide UI language, terminology, table conventions, wrapping, ellipsis, and formatting rules, use [STYLE_GUIDE.md](STYLE_GUIDE.md) as the owning doc.

Current files:

- `base.css`: design tokens, colors, typography defaults, and app-wide primitives.
- `layout.css`: app shell, header, workbar, summary, and view headings.
- `forms.css`: inputs, selects, buttons, checkboxes, filters, and shared form controls.
- `components.css`: panels, rows, lists, metrics, notices, modals, and reusable UI pieces.
- `tables.css`: native table, row, pagination, and picker styling.

Rules:

- Prefer shared tokens from `base.css` over new raw colors.
- Put reusable styling in `forms.css`, `components.css`, or `tables.css` before adding module-specific overrides.
- Positions and Radar should share the same dark terminal visual language.
- Dense scan surfaces should preserve single-line rhythm. Table cells, search results, prices, set codes, collector numbers, dates, action buttons, numeric values, and compact indicators should not wrap unless a specific workflow needs it.
- In dense surfaces, solve overflow in this order: widen the container, reallocate columns, shorten headers, reduce padding, slightly reduce font size, then use ellipsis only for long recoverable text fields such as card name, set name, or note preview.
- Ellipsis is not appropriate for prices, dates, set codes, collector numbers, finish labels, actions, numeric values, or headers unless explicitly approved.
- Reading and detail surfaces, such as help text, notes, modal body copy, Oracle text, and market explanations, may wrap normally.

## App Shape

ManaSpec is a modular trading terminal running inside one application shell. Vanilla exposes workflow zones through module navigation without routes; the React implementation exposes the same recognizable workflows through hash-safe routes.

For internal build structure, boot flow, module ownership, rendering flow, storage ownership, and future architecture direction, use [ARCHITECTURE.md](ARCHITECTURE.md) as the owning doc.

Terminology:

- Use assets when a shared surface contains both singles and sealed products; use cards or printings for singles-specific objects and products for sealed-specific objects.
- Use tiles for Dashboard, metric, info, and module context UI summary blocks.

Primary zones:

- Dashboard: daily triage and what to inspect first.
- Positions: owned holdings only. React supports exact singles and sealed products; vanilla remains singles-only.
- Radar: ideas without ownership, exact asset discovery, entry planning, and planned buy quantity.
- Signals: targets, price movement, and action triggers.
- Notes: user-authored asset memory attached to exact printing or product identity.
- Transactions: buy/sell ledger events and audit data.
- History: buys, sells, outcomes, and learning.

Current workflow direction:

- Dashboard answers "what should I inspect first today?" with a compact state row and action tiles for Exit Hits, Entry Hits, Exit Near, Entry Near, Market Checks Due, Hold Reviews Due, Missing Plans, and Recent Notes.
- Dashboard queue rows should open Card Detail or route to the exact Radar or Position source when practical.
- Radar is for discovery, watched ideas, entry planning, and planned quantity before money is committed. React search explicitly separates Singles, Sealed, and All.
- Positions is for owned holdings, exit planning, and active position management. Unpriced sealed holdings keep cost basis but are excluded from marked value and P/L.
- Signals is a read-only computed attention layer for target hits, approaching/watch states, missing plans, stale market checks, and navigation/filtering back to source workflows.
- Card Detail is the unified editor for a specific printing and edits canonical plan data.
- Transactions and History are for what happened and what can be audited later.
- Notes are for why the user cared and what changed over time.
- Admin includes Data Safety controls for JSON backup export/import of local user data.
- React schema-v2 backups include `sealedRadar`, `sealedSpecs`, and `sealedTransactions`; schema-v1 backups migrate by adding empty sealed arrays. Existing singles keys remain unchanged.
- Radar, Positions, Transactions, and History use a shared module context band above filters and tables so workflow tables keep a consistent visual rhythm. Dashboard and Signals use shared attention queue language for compact "click to work/inspect" rows.

Near-term product focus:

- The Data Ownership and Storage Readiness Audit and all three approved foundation batches are complete; user-facing feature work can resume.
- Use friend-preview feedback and feature work to capture focused bugs, polish, and user-facing feature opportunities.
- Draft and separately approve the transaction-authority migration path before changing ownership behavior.
- Database or storage upgrades can become a learning project later, after the workflow shape is clearer.

## Current Module Lineup

### App Shell

Purpose: provide the stable frame for ManaSpec.

Current implementation:

- `index.html` is a static shell.
- `js/core/app.js` bootstraps modules and switches workflow zones.
- `#summaryBar` is a compact global account widget in the app header.
- `#viewContainer` receives the active workflow view.
- `js/ui/help.js` provides a contextual help drawer.
- Dashboard, Radar, Positions, Signals, Transactions, History, and Admin have active navigation entries.
- In the vanilla app, Radar and Positions remain the primary singles workflows. React extends the same route pair to sealed products through sibling stores.

Rules:

- Keep `index.html` mostly static.
- Do not put feature logic in `index.html`.
- Keep `app.js` focused on bootstrapping, navigation, and glue.
- Summary is global app UI, not Positions-specific UI.
- Global card search sits in the main workbar beside module navigation.
- Views are workflow zones, not full routed pages yet.

DOM conventions:

- Summary IDs: `cash`, `invested`, `value`, `totalEquity`, `totalPL`.
- Active view mount: `viewContainer`.
- Positions table mount: `portfolioTable`.
- Radar table/list mount: `radarList`.
- Radar card search: `searchBox`, `searchResults`, `printingsView`.
- Help drawer: `helpDrawer`.

### Current Script Order

ManaSpec currently uses ordered global scripts from `index.html`. Do not convert to ES modules until module dependencies are documented well enough to migrate safely.

Current order:

1. `js/core/data-foundation.js`: pure compatibility normalization, serialization, and read-only ledger projection helpers.
2. `js/core/storage.js`: centralized localStorage load/save helpers and backup safety.
3. `js/core/state.js`: global arrays, cash state, and startup migrations/backfills.
4. Metadata, Notes, filters, table, and Dashboard helpers.
5. Positions/Radar modules: trading, table rendering, printing search, Radar, Transactions, Signals, archived Thesis code, History, Admin, and Card Detail.
6. Global UI/status helpers: summary and help.
7. Price snapshots and pricing refresh.
8. `js/core/app.js`: navigation, universal search, boot, and initial render.

Dependency rules:

- `data-foundation.js` must load before `storage.js`.
- `storage.js` must load before `state.js`.
- `state.js` must load before modules that read `specs`, `radar`, `signals`, `cardNotes`, `thesisNotes`, `transactions`, or `cash`.
- `js/ui/table.js` must load before modules that call shared table render, sort, or pagination helpers.
- Card Detail depends on tracked card state, shared notes helpers, market observation storage, target helpers, and price snapshots when available.
- `app.js` stays last because it calls `initApp()` immediately.

### Help

ManaSpec uses contextual help instead of a single large manual.

Current behavior:

- The app shell has a Help button that opens a right-side drawer.
- Help defaults to the currently active workflow.
- Users can switch between help topics inside the drawer.
- Current topics cover Dashboard, Radar, Positions, Signals, Market Check, Transactions, History, and Admin.
- Tutorial entries live with the shared Help content so future module-level guides can deep-link to a topic without duplicating walkthroughs.

Rules:

- Help should be updated in the same pass as workflow changes.
- Keep help task-based and concise.
- Screenshots or GIFs should wait until UI surfaces stabilize.
- Help should reveal confusing workflows, not excuse them.

### Admin

Admin owns local maintenance and data-safety tools.

Current behavior:

- Data Safety can export a timestamped JSON backup from browser localStorage.
- Reset Cash requires confirmation, previews current and reset cash, and changes only available cash.
- Backup schema is `manaspec-localstorage-backup` v1.
- Exports include `specs`, `radar`, `transactions`, `cardNotes`, archived `thesisNotes`, `signals`, `cash`, `priceSnapshots`, `priceRefreshStatus`, and `marketObservations`.
- Import uses a JSON file picker, validates the backup shape, and shows a preview before restore.
- Selecting a file does not change data.
- Restore requires explicit confirmation and replaces current local ManaSpec data in this browser.
- Before restore, ManaSpec stores an emergency pre-import backup under `manaspec_pre_import_backup`.

Rules:

- Do not rename storage keys during backup/import work.
- Reset Cash must not change Positions, Radar, notes, transactions, market checks, price history, or storage schema.
- Do not add cloud sync, accounts, merge logic, or database migration to this workflow.
- Unknown fields in backup files should not break import.
- Invalid backups should fail with a friendly message and no claimed success.

### Card Detail

Card detail is the command center for a tracked printing.

Ownership model:

- Card Detail is the unified editor for one specific printing.
- Card Detail may edit canonical plan data for that printing.
- Card Detail does not own separate planning state.
- When opened from Radar, plan edits apply to the watched idea.
- When opened from Positions, plan edits apply to the owned position.
- Card Detail should preserve context instead of forcing the user to re-find the card after an edit.

Current behavior:

- Card detail opens from Radar, Positions, and Signals.
- Positions card names and Radar rows open card detail.
- The panel is organized as a compact command center: printing context, Plan, Market Check, Market Evaluation, Notes, and reference text.
- Status shows current price, movement, ownership state, buy price, value, and P/L without competing with the working plan.
- Plan edits entry target, exit target, and hold time.
- Plan is the primary working section. Plan fields save on Enter or click-away and update the visible plan status without requiring the user to close and reopen Card Detail.
- Hold time accepts simple month values and ranges such as `3`, `6-12`, and `12-18`.
- Notes adds and reviews append-first notes linked to the current exact printing key.
- Actions opens exact market/reference pages.
- Market Evaluation summarizes observable market mechanics from saved/local data: supply, velocity, price confidence, Scryfall EDH rank, target math, freshness, and data gaps.
- Market Check sits directly after Plan, saves pasted TCGplayer Price Points text as a local observation, and keeps market links/check status aligned.
- Card Data and Oracle text stay available as compact reference context instead of crowding the working workflow.

Market evaluation rules:

- Use only observable market data, Scryfall metadata, local targets, local notes presence, and saved timestamps.
- Scryfall `edhrec_rank` can be shown as an EDH presence signal. It is a rank, not a raw EDHREC deck count.
- Do not evaluate format demand, reprint risk, hype, or speculative catalysts.
- Do not produce buy/sell recommendations.
- Strategy and notes stay user-authored.

### Positions

Purpose: show owned positions and support active holding management.

Ownership model:

- Positions owns cards after money is committed.
- Positions owns quantity, average entry, current value, P/L, exit planning, hold tracking, buy-more, sell, close, and correction/delete workflows.
- Positions does not own card discovery or pre-entry Radar planning.
- Entry planning may be visible for context, but pre-purchase entry intent belongs to Radar until a position exists.

The positions workflow supports:

- Buying and selling from the holdings table.
- Selling one, a chosen quantity, or all copies from an owned position.
- Viewing position value and P/L.
- Filtering owned positions by card metadata and price bands.
- Setting optional exit target and estimated hold time from card detail.
- Scanning optional exit target and estimated hold time directly in the Positions table.
- Editing optional exit target and hold time inline from the Positions table.
- Setting a planned buy quantity on Radar ideas before buying.

Radar owns card discovery, printing selection, watch ideas, entry planning, and planned quantity before ownership.

Current implementation files:

- `js/modules/portfolio/portfolio.js`
- `js/modules/portfolio/search.js`
- `js/modules/portfolio/printings.js`
- `js/modules/portfolio/trading.js`
- `js/modules/portfolio/pricing.js`
- `js/modules/portfolio/snapshots.js`

Current behavior:

- Current state is stored in `specs`.
- Buying increments quantity and updates average buy price.
- Buying gives immediate feedback after cash, quantity, and transaction state update.
- Selling decrements quantity and adds cash.
- Selling asks for confirmation before logging a `SELL` transaction and reducing quantity.
- If selling reduces quantity to zero, the spec is removed.
- Deleting removes the spec directly.
- Deleting asks for confirmation and warns that no transaction will be logged.
- Table pagination defaults to 15 rows to fit laptop-height scan workflows.
- The main Positions table shows compact trading fields plus optional target and hold-time columns; lower-priority identity fields such as set name and type line stay available through card detail or hover context instead of occupying primary table columns.
- Positions shows a compact target delta column beside exit target and uses display-first click-to-edit controls for target and hold fields.
- Positions table action buttons are reserved for state-changing actions such as buy, sell, and delete.
- Local Radar and Positions filters include reset actions and plan-state filters.
- Local Radar and Positions filters use visible labels so filter meaning is clear while scanning.
- Radar filter heading shows the current idea count and filtered count.
- Buying from Radar buys the planned quantity, defaults to 1, asks only for execution details such as purchased quantity, buy price, and optional note, creates or updates the card in Positions, and keeps the Radar item watched.
- Radar entry target is editable directly from the Radar table.
- Existing owned positions are backfilled into opening `BUY` transactions when no ledger quantity already covers them.

Current limitations:

- Positions are directly mutated.
- Transactions is an early ledger/audit surface, but it is not yet the ownership source of truth.
- Position Delete is correction-only and is blocked when Transactions still project an open holding; real exits use Sell. A future reconciliation workflow will make quantity corrections append-only and auditable.
- Fees are not modeled.
- Position rows do not preserve lot-level partial sale history; Transactions holds the current audit trail.

Near-term requirements:

- Keep Radar ideas visually and behaviorally distinct from owned Positions.
- Add local position filtering separate from Scryfall card search.
- Avoid changing the data model until a ledger migration plan exists.

Long-term rule: Positions should become a computed view from transaction events.

### Radar

Radar is the pre-purchase workspace.

Ownership model:

- Radar owns card discovery.
- Radar owns exact printing selection before purchase.
- Radar owns watched ideas before purchase.
- Radar owns entry planning before money is committed.
- Radar owns planned quantity before purchase.
- Radar does not own active position management after a purchase.
- Radar should support specs that are being watched, staged, or scaled into rather than only immediate buys.

Current behavior:

- Search finds card identities and exact printings through Scryfall.
- The search/add-candidate controls sit in Radar's module context band so discovery belongs to the workflow context instead of pushing the table layout down.
- Search and printing results collapse when focus moves outside the Radar search area, and opening Card Detail from Radar dismisses active search UI.
- Printing rows can add exact paper or foil versions to Radar.
- Radar items are stored separately from owned Positions.
- Radar rows show current price, added date, planned quantity, market observation summary fields, and actions.
- Radar rows show entry target, a compact target delta column, and display-first click-to-edit entry target controls as part of pre-purchase planning.
- Duplicate exact printings are blocked within Radar.
- Buying from Radar uses the planned quantity, defaults to 1, asks only for execution details such as purchased quantity, buy price, and optional note, creates or updates an owned Position, logs a transaction when available, and keeps the Radar item watched.
- Removing from Radar only removes the watched idea and does not affect owned Positions.

Workflow rule:

- A Radar item can become a Position, but the app must make the Radar lifecycle clear.
- The intended long-term workflow should let the user understand whether a purchased card remains watched in Radar, moves fully to Positions, or stays in Radar for continued scaling/monitoring.
- Radar should not become a general collection import surface.

### Search

Search must be context-specific. Different search boxes should not secretly perform different domains of work.

Search domains:

- Card Search: Scryfall card discovery and printing selection.
- Local Search: React app-shell search across saved Positions, Radar, Transactions, History events, card notes, and thesis notes.
- Transaction Search: route-local ledger filtering inside Transactions.
- Global Search: the React saved-data router; it never substitutes for Scryfall discovery.

Rules:

- Card search is not local Positions/Radar filtering.
- Local table filtering is not Scryfall discovery.
- Transaction search is not card discovery.
- Global search routes; it should not become a deep filtering UI.

Radar name search:

- Exact set-number input is detected before name search.
- Normal name input is forgiving: autocomplete results are tried first, ordered abbreviation fragments such as `tef pro` are added, partial name-token matches are added, and a Scryfall fuzzy match is used as a final candidate.
- Search should help identify the card first; printing selection happens after the user chooses a card identity.
- Active search and printing result surfaces should collapse when the user clicks elsewhere or opens Card Detail.
- Search and printing results are paper-only in the active UI. Digital/MTGO search is archived until ManaSpec can also render MTGO tix pricing.
- Adding to Radar is explicit: printing rows use a compact Select action and exact set-number results use an Add button instead of whole-row click-to-add.
- Printing rows show available nonfoil and foil prices inline; finish choice happens in the add workflow only when multiple finishes exist.
- Card names in printing rows open an art preview so the user can confirm the version before adding.

Set-number search:

- Radar search supports exact Scryfall printing lookup by set code and collector number.
- Supported examples include `FIN 123`, `FIN #123`, `FIN-123`, `FIN:123`, `FIN123`, and `#123 FIN`.
- Compact input such as `FIN123` is supported for letter-only set codes of at least three letters.
- Short or digit-bearing set codes should use a separator, such as `MH3 123`, `M21 123`, or `2X2 123`, to avoid ambiguous parsing.

Deferred bulk import:

- Bulk set-number lookup is not part of the core Radar view.
- A future Admin workflow may support owned-spec backfill from pasted rows, cleaned GPT output, CSV, or spreadsheet-style data.
- Backfill should create opening or historical transactions first, then create or update Positions from those transactions.
- Practical import headers can include card name, set code or set name, collector number, foil/nonfoil, quantity, buy date, entry price, acquisition method, notes or thesis, target price, and target hold time.
- Estimated dates and prices should be preserved with explicit fields such as `estimatedDate`, `estimatedPrice`, `confidence`, and `sourceNote`.
- Bulk import should live outside the normal Radar search flow so ManaSpec does not drift toward general collection tracking.

### Signals

Signals surfaces target-state awareness from local Radar and Positions data.

Ownership model:

- Signals is a read-only attention layer.
- Signals owns alerts, reminders, target-state awareness, and navigation back to the source workflow.
- Signals does not own entry, exit, hold, quantity, notes, transaction, or position state.
- Signals should filter or deep-link to the relevant Radar idea or Position whenever possible.
- Any quick edit shown in Signals is a shortcut to canonical Radar or Positions plan data, not Signals-owned data.
- Active Signals are computed from Radar, Positions, current prices, hold timing, and market-check state. Legacy saved `signals` storage may remain in backups, but it is not the normal active Signals workflow.

Current behavior:

- Signals uses Dashboard-style attention tiles and shared compact queue rows.
- Clicking a tile header/background filters the Signals table by that bucket; clicking a queue row filters the table to that exact tracked printing.
- The table header includes a `Show all` reset when a bucket or exact-card filter is active.
- Target panels show exit hits, entry hits, approaching targets, tracked cards with no plan, and stale market checks.
- Target states are based on local `entryTarget`, `exitTarget`, month-based `holdTime`, ownership, elapsed hold time, and current price snapshots.
- Approaching uses the true near-target threshold first, then fills remaining preview rows with the closest cards outside that threshold so the tile stays useful on quiet days.
- Target signal rows show compact printing identity, source workflow, and action context such as buy, sell, review, watch, or market check.
- Target signal rows include a compact reason column so the user can see why the row exists before opening Detail.
- Target signal rows can open Card Detail or filter/focus the exact Radar or Positions source row.
- No Plan uses ownership-specific rules: Radar items require Entry Target only; Positions require Exit Target and Hold.
- No Plan reason text should name what is missing, such as `Missing Entry`, `Missing Exit`, `Missing Hold`, or `Missing Exit + Hold`.

Current limitations:

- Signals do not yet create transaction actions.
- Signals do not use external listing count or unusual-activity data.
- Signals exact-card/source filtering exists; any remaining highlight, scroll, or edge-case problems should be tracked as individual bugs or polish.

Workflow rule:

- Signals should answer: what needs attention, why, and where should the user go next?
- Signals should not become a data-entry module except for narrow shortcuts that save back to the canonical source.

### Notes

Notes are user-authored card memory.

Current behavior:

- Notes are stored in `cardNotes`, separate from both Radar rows and Position rows.
- Notes are keyed by exact tracked printing identity, currently Scryfall card id plus finish.
- Card Detail can add append-first notes and show newest-to-oldest note history.
- Radar, Positions, and History use a compact notepad icon for note presence. Radar and Positions open Card Detail, expand/focus Notes, and let the user continue writing.
- Buying from Radar, buying more, partial selling, selling all, and re-buying the same exact printing should not delete or duplicate note history.

Rules:

- Notes belong to the tracked printing identity, not to Radar, Positions, Signals, Transactions, History, or Thesis.
- Notes remain user-authored; ManaSpec should not generate them.
- Do not attach new notes only to a module-specific Radar row or Position row.
- Thesis code and `thesisNotes` are archived for now, not destructively deleted.

### Transactions

Transactions are the planned source of truth for buy and sell activity. They answer: what actually happened?

Ownership model:

- Transactions own the durable record of buys, sells, openings, corrections, and future acquisition methods.
- Transactions should become append-first and auditable.
- Transactions do not own Radar intent or notes.
- Positions should eventually be computed from transaction history rather than manually maintained as independent truth.
- History presents transaction and activity records for review; it should not be the source of transaction truth.

Current state:

- Buy and sell actions still directly mutate records in `specs`.
- Buy and sell actions also log transaction records.
- Existing owned positions are backfilled into opening `BUY` records using current quantity, average buy price, and buy date when available.
- Transactions shows local ledger context above filters for buys, sells, net cash flow, and recent activity.
- Transactions can be filtered by text and transaction type.
- Transaction totals display as signed cash movement.
- Transactions display balance after each event and realized gain/loss on SELL rows when cost basis is available.

Future behavior:

- Buy creates a `BUY` transaction.
- Sell creates a `SELL` transaction.
- Historical owned-spec backfill creates opening or historical acquisition transactions instead of directly stuffing rows into Positions.
- Positions are computed from transactions.
- History is a view over transactions.
- Realized P/L is calculated from transaction history.
- Deletes should be avoided or replaced with explicit correction records once the ledger exists.

Migration requirements:

- Preserve existing `specs` data.
- Convert owned positions into opening buy transactions where possible.
- Preserve watched specs separately from owned positions.
- Do not remove current Positions behavior until derived positions are verified.

Rules:

- Transactions are append-first.
- Positions are computed views.
- History should not disappear when quantity reaches zero.
- Corrections should be explicit once the ledger exists.

### History

History is an audit-oriented activity feed across local app events.

Current behavior:

- History includes transactions, Radar additions, shared card notes, and archived thesis notes.
- History shows local review context above filters for events, trades, lessons/review, and notes.
- History can be filtered by text and event type.
- History transaction details include balance context and SELL realized gain/loss when available.
- Transaction history rows preserve buy/sell activity even when a current position reaches zero quantity.

## Current Data Concepts

This section is a quick workflow reference. For entity relationships, lifecycle, ownership semantics, and ledger migration context, use [DATA_MODEL.md](DATA_MODEL.md) as the owning doc.

### Card

Represents a specific Scryfall card or printing.

Relevant fields:

- `id`
- `name`
- `set_code`
- `set_name`
- `collector_number`
- `foil`
- `currentPrice`

### Radar Item

Radar items are stored separately from owned Positions in `radar`. They represent exact printings being watched or staged before purchase.

Radar and Positions tracked cards can also carry optional planning fields:

- `plannedQty`
- `entryTarget`
- `exitTarget`
- `holdTime`

### Position

Current implementation stores positions directly in `specs`.

Relevant fields:

- `qty`
- `buyPrice`
- `buyDate`
- `currentPrice`
- `pl`

Long-term model: positions should be computed from transaction history.

### Card Note

Append-first user note for an exact tracked printing.

Current fields:

- `id`
- `cardKey`
- `cardId`
- `scryfall_id`
- `finish`
- `cardName`
- `set_code`
- `set_name`
- `collector_number`
- `text`
- `createdAt`
- `updatedAt`

### Transaction

Planned source of truth for buys and sells.

Future fields:

- card or printing reference
- date
- type or acquisition method: `BUY`, `SELL`, `OPENED`, `TRADE_IN`, `TRADE_OUT`, `PRIZE`, `PROMO`, `GIFT`, `STORE_CREDIT`, or `CORRECTION`
- quantity
- price
- fees
- notes
- source metadata for backfills, estimates, and imported batches

## Current Position Shape

```js
{
  id,
  name,
  set_code,
  set_name,
  collector_number,
  foil,
  qty,
  buyPrice,
  currentPrice,
  pl,
  buyDate
}
```

## Future Transaction Shape

```js
{
  id,
  cardId,
  name,
  set_code,
  set_name,
  collector_number,
  foil,
  type, // BUY, SELL, OPENED, TRADE_IN, PRIZE, PROMO, GIFT, STORE_CREDIT, CORRECTION
  quantity,
  price,
  fees,
  date,
  notes,
  source,
  estimatedDate,
  estimatedPrice,
  confidence,
  sourceNote
}
```

## Pricing Philosophy

- Current single price is a snapshot from Scryfall. Current sealed value is an explicit timestamped manual observation.
- Printing matters.
- USD is the current pricing currency.
- Price is a signal, not a recommendation.
- Listing count and liquidity context are useful later but not required for current alpha.
- Scryfall EDHREC rank is useful as a compact popularity signal, but raw EDHREC deck counts are deferred until there is a reliable external-signal fetch path.
- Comparable single printing prices are available through same-Oracle Scryfall printings; sealed product comparison remains exact-link/manual research.

## React Sealed Product Vertical Slice

Issue #16 deliberately activated sealed in the React candidate while leaving the vanilla singles app unchanged.

Implemented approach:

- Use MTGJSON sealed product data for canonical product identity.
- Preserve MTGJSON product identifiers and TCGplayer purchase URLs when available.
- Store sealed products separately from single-card printings.
- Reuse the market-check pattern: open exact market links, paste visible price/seller/quantity signals, and save timestamped observations.
- Avoid merging sealed into the card model. Sealed is a sibling asset type keyed by MTGJSON UUID.
- Keep products unpriced until the user saves a timestamped manual valuation; the verified MTGJSON card-price feed does not cover sealed UUIDs.
- Carry exact sealed identity through Radar, Positions, weighted buys, partial/full sells, Transactions, History, Signals, Notes, local search, and schema-v2 backups.

## Success Criteria For v1

- User can track specs without spreadsheets.
- User can clearly separate watched ideas from owned positions.
- User can record buys and sells cleanly.
- User can see Positions P/L and total equity.
- User can define and monitor entry/exit targets.
- User can review past trades and saved card notes.

## When To Split Docs Again

Keep the docs flat until the app earns more structure.

Split a module into its own spec only when it has:

- Independent state.
- Multiple files with non-obvious behavior.
- Its own workflow decisions.
- Enough implementation detail that this README becomes hard to scan.
