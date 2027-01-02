import { useState, useSyncExternalStore } from "react";
import { assetContextLabel } from "../../domain/assetIdentity.js";
import { TabulatorTable, compareValues } from "./TabulatorTable.jsx";

const narrowScreen = "(max-width: 820px)";

function subscribe(onChange) {
  const query = window.matchMedia(narrowScreen);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function isNarrow() {
  return window.matchMedia(narrowScreen).matches;
}

function isNarrowOnServer() {
  return false;
}

function cellValue(column, item) {
  const value = item[column.key];
  if (column.mobileFormat) return column.mobileFormat(item);
  if (column.render) return column.render(item);
  return column.format ? column.format(item, value) : value;
}

export function ResponsiveAssetTable({
  mobileColumns, mobileFields, mobileActions = [], mobileActionLabel, canOpen, ...table
}) {
  const narrow = useSyncExternalStore(subscribe, isNarrow, isNarrowOnServer);
  if (!narrow) return <TabulatorTable {...table} />;
  return <AssetList {...table} columns={mobileColumns || table.columns}
    fields={mobileFields} actions={mobileActions} actionLabel={mobileActionLabel} canOpen={canOpen} />;
}

function AssetList({
  columns, fields, actions, actionLabel, canOpen, rows, initialSort, ariaLabel, onRowClick, empty, pageSize,
}) {
  const [sort, setSort] = useState(initialSort[0].column);
  const [page, setPage] = useState(1);
  const metrics = fields.map(key => columns.find(column => column.key === key));
  const controls = actions.map(key => columns.find(column => column.key === key));
  const primaryControls = controls.filter(column => column.key !== "manage");
  const manage = controls.find(column => column.key === "manage");
  const sortColumns = columns.filter(column => column.sort !== false && (column.key === "name" || fields.includes(column.key)));
  const sortColumn = sortColumns.find(column => column.key === sort);
  const nameColumn = columns.find(column => column.key === "name");
  const referenceColumn = metrics.find(column => column.key === "currentPrice" && column.title);
  const direction = sort === "name" ? 1 : -1;
  const sorted = [...rows].sort((left, right) => {
    const value = item => sortColumn.sortValue ? sortColumn.sortValue(item) : item[sort];
    return direction * compareValues(value(left), value(right)) || compareValues(left.name, right.name);
  });
  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, pages);

  if (!rows.length) return <p className="workspace-empty" role="status">{empty}</p>;
  return <section className="asset-list" aria-label={ariaLabel}>
    <label className="asset-list-sort"><span>Sort by</span>
      <select value={sort} onChange={event => { setSort(event.target.value); setPage(1); }}>
        {sortColumns.map(column => <option key={column.key} value={column.key}>
          {column.key === "name" ? "Name (A to Z)" : column.key === "date" ? "Date (newest first)" : `${column.label} (descending)`}
        </option>)}
      </select>
    </label>
    <ul className="asset-list-items">
      {sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize).map(item => <li key={item.id}>
        <div className="asset-list-name">{cellValue(nameColumn, item)}</div>
        <p className="asset-list-context">{assetContextLabel(item)}</p>
        <dl className="asset-list-metrics">{metrics.map(column => <div key={column.key}>
          <dt>{column.label}</dt><dd>{cellValue(column, item) ?? "—"}</dd>
        </div>)}</dl>
        {referenceColumn && <p className="asset-list-context">{referenceColumn.title(item)}</p>}
        <div className="asset-list-actions">
          {actionLabel && (!canOpen || canOpen(item)) && <button type="button" onClick={() => onRowClick(item)}
            aria-label={`Open ${actionLabel.toLowerCase()} for ${item.name}, ${assetContextLabel(item)}`}>{actionLabel}</button>}
          {primaryControls.map(column => <div key={column.key}>{cellValue(column, item)}</div>)}
        </div>
        {manage && <details className="asset-list-manage"><summary>Manage position</summary>{cellValue(manage, item)}</details>}
      </li>)}
    </ul>
    {pages > 1 && <nav className="asset-list-pages" aria-label={`${ariaLabel} pages`}>
      <button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button>
      <span role="status">Page {currentPage} of {pages}</span>
      <button type="button" disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)}>Next</button>
    </nav>}
  </section>;
}
