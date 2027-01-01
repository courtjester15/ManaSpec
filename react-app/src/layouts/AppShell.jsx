import { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import logo from "../assets/manaspec-mark.png";
import { calculatePortfolioSummary, formatMoney, formatPriceRefreshStatus, getZeroValuationWarning } from "../domain/portfolio.js";
import { LocalSearch } from "../features/shared/LocalSearch.jsx";
import { useAppState } from "../state/AppState.jsx";
import { useConnectivity } from "../state/Connectivity.jsx";

const navigation = [
  ["dashboard", "Dashboard", <><path d="M12 3v9h9" /><path d="M20.5 15.5A9 9 0 1 1 8.5 3.5" /></>],
  ["radar", "Radar", <><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></>],
  ["positions", "Positions", <><rect x="4" y="7" width="16" height="12" rx="2" /><path d="M9 7V5h6v2M4 12h16M10 12v2h4v-2" /></>],
  ["signals", "Signals", <><path d="M5 12a7 7 0 0 1 14 0M8 12a4 4 0 0 1 8 0M12 12v6M9 18h6" /></>],
  ["transactions", "Transactions", <><path d="M7 7h11m-3-3 3 3-3 3M17 17H6m3-3-3 3 3 3" /></>],
  ["history", "History", <><path d="M4 12a8 8 0 1 0 2.3-5.7M4 5v5h5M12 8v5l3 2" /></>],
  ["admin", "Admin", <><circle cx="12" cy="12" r="3" /><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.4 1a7.8 7.8 0 0 0-1.7-1L14.5 3h-5l-.4 3.1a7.8 7.8 0 0 0-1.7 1l-2.4-1-2 3.4L5 11a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7.8 7.8 0 0 0 1.7 1l.4 3.1h5l.4-3.1a7.8 7.8 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5a7 7 0 0 0 .1-1z" /></>],
];

function HelpDrawer({ open, onClose, returnFocusRef }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) {
      dialog.close();
      returnFocusRef.current?.focus();
    }
  }, [open, returnFocusRef]);
  useEffect(() => {
    if (!open) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose, open]);

  return (
    <dialog
      ref={ref}
      className="help-dialog"
      aria-labelledby="helpDrawerTitle"
      onCancel={onClose}
      onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside className="help-drawer">
        <header><h3 id="helpDrawerTitle">ManaSpec workflow</h3><button type="button" autoFocus onClick={onClose} aria-label="Close help">×</button></header>
        <section>
          <h4>1. Research on Radar</h4><p>Search Scryfall singles or the local MTGJSON sealed catalog, select the exact asset, set an entry target and planned quantity, then record decision notes.</p>
          <h4>2. Buy into Positions</h4><p>A Radar buy creates or adds to a Position, updates weighted cost basis and cash, and logs a BUY. The candidate stays on Radar.</p>
          <h4>3. Review signals</h4><p>Entry and exit targets drive the attention queue. Signals are computed from your saved plan and current prices.</p>
          <h4>4. Value honestly</h4><p>Singles use Scryfall pricing. Sealed products start unpriced because the verified MTGJSON feed has no sealed prices; save a timestamped manual TCGplayer check from product detail.</p>
          <h4>5. Search saved work</h4><p>The toolbar searches saved ManaSpec data across both asset classes. Use Radar search to discover and add a new single or sealed product.</p>
          <h4>6. Exit and preserve history</h4><p>Compare exits on a Position to estimate cash or store-credit outcomes after costs. Research does not record a sale. Record an actual cash sale to reduce the holding and log realized P/L; review its receipt in Transactions.</p>
          <h4>Protect your work</h4><p>ManaSpec stores data in this browser. Export a JSON backup from Admin before browser cleanup or moving devices.</p>
        </section>
      </aside>
    </dialog>
  );
}
export function AppShell() {
  const navigate = useNavigate();
  const [helpOpen, setHelpOpen] = useState(false);
  const helpButtonRef = useRef(null);
  const { state, storagePersistent, storageError, lastSavedAt } = useAppState();
  const { offline, checking, checkConnection, shell } = useConnectivity();
  const hasSavedWork = [state.specs, state.radar, state.transactions, state.sealedSpecs, state.sealedRadar, state.sealedTransactions, state.cardNotes, state.thesisNotes].some(rows => rows?.length);
  const summary = useMemo(() => calculatePortfolioSummary(state.specs, state.cash, { sealedSpecs: state.sealedSpecs, transactions: state.transactions, sealedTransactions: state.sealedTransactions, radar: state.radar, sealedRadar: state.sealedRadar }), [state.cash, state.radar, state.sealedRadar, state.sealedSpecs, state.sealedTransactions, state.specs, state.transactions]);
  const profitLoss = `${summary.profitLoss >= 0 ? "+" : ""}${formatMoney(summary.profitLoss)} (${summary.profitLossPercent.toFixed(1)}%)`;
  const zeroWarnings = state.specs.filter(item => getZeroValuationWarning(item));


  return (
    <main className="container">
      <header className="app-header">
        <div className="app-logo-frame" aria-hidden="true">
          <img className="app-logo" src={logo} alt="" />
        </div>
        <div className="app-title-block">
          <h1>
            ManaSpec <small>v0.9.0-alpha.1</small>
          </h1>
          <p className="app-subtitle">MTG speculation workflow and positions terminal</p>
        </div>
        <div className="app-header-actions">
          <section id="summaryBar" aria-label="Account summary">
            <div><span>Cash</span> <strong>{formatMoney(summary.cash)}</strong></div>
            <div><span>Invested</span> <strong>{formatMoney(summary.invested)}</strong></div>
            <div><span>Value</span> <strong>{formatMoney(summary.value)}</strong></div>
            <div><span>Total</span> <strong>{formatMoney(summary.totalEquity)}</strong></div>
            <div><span>P/L</span> <strong className={summary.profitLoss >= 0 ? "positive" : "negative"}>{profitLoss}</strong></div>
            <div id="priceRefreshStatus">{formatPriceRefreshStatus(state.priceRefreshStatus)}</div>
          </section>
          <button ref={helpButtonRef} type="button" className="help-open-btn" onClick={() => setHelpOpen(true)}>Help</button>
        </div>
      </header>

      <section className="workbar">
        <nav className="toolbar" aria-label="Main navigation">
          {navigation.map(([path, label, icon]) => (
            <NavLink
              key={path}
              className={({ isActive }) => `toolbar-tab${isActive ? " active" : ""}`}
              to={`/${path}`}
            >
              <span className="toolbar-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{icon}</svg></span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <LocalSearch state={state} onNavigate={navigate} />
      </section>

      <div className="toast-stack" role="status" aria-live="polite" />
      {offline && <div className="storage-warning offline-banner" role="status">
        <div>
          <strong>Offline · this browser’s saved data</strong>
          <p>{hasSavedWork ? "Prices are last saved values. Unknown quotes stay unpriced." : "No watched ideas, holdings, or trades are saved in this browser."}
            {state.priceRefreshStatus?.checkedAt && ` Last single-price audit: ${new Date(state.priceRefreshStatus.checkedAt).toLocaleString()}.`}
          </p>
          <p>{lastSavedAt && storagePersistent ? `Saved on this device at ${lastSavedAt.toLocaleTimeString()}.` : "Notes and plans can be saved on this device."} Reconnect to trade or refresh prices.</p>
        </div>
        <button type="button" className="secondary" disabled={checking} onClick={checkConnection}>{checking ? "Checking…" : "Retry connection"}</button>
      </div>}
      {shell === "update" && <div className="storage-warning" role="status">An app update is ready. Close all ManaSpec tabs for this address, then reopen.</div>}
      {storageError && <div className="storage-warning" role="alert">Changes could not be saved. {storageError}</div>}
      {!storagePersistent && (
        <div className="storage-warning" role="status">
          Browser storage is unavailable in this context. Changes will last only until this tab closes.
        </div>
      )}
      <section className="view-container">
        {zeroWarnings.length > 0 && <aside className="storage-warning" role="status" aria-label="Valuation review">
          <strong>Review {zeroWarnings.length} zero-valued {zeroWarnings.length === 1 ? "Position" : "Positions"}.</strong>{" "}
          Value, equity and P/L still include these saved zeros. Run Single Price Audit in Admin; unavailable quotes keep the warning. No values or finishes are changed by this warning.
          <ul>{zeroWarnings.map(item => <li key={item.id}>{item.name} · {String(item.set_code || "").toUpperCase()} #{item.collector_number}: {getZeroValuationWarning(item)}</li>)}</ul>
        </aside>}
        <Outlet />
      </section>
      <footer>
        <small>ManaSpec v0.9.0-alpha.1<br />&copy; 2026 Jason Elie</small>
      </footer>
      <HelpDrawer open={helpOpen} onClose={() => setHelpOpen(false)} returnFocusRef={helpButtonRef} />
    </main>
  );
}
