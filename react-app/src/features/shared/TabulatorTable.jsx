import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  EditModule,
  FormatModule,
  InteractionModule,
  KeybindingsModule,
  PageModule,
  ResizeColumnsModule,
  ResizeTableModule,
  SortModule,
  Tabulator,
  TooltipModule,
} from "tabulator-tables";

Tabulator.registerModule([
  EditModule,
  FormatModule,
  InteractionModule,
  KeybindingsModule,
  PageModule,
  ResizeColumnsModule,
  ResizeTableModule,
  SortModule,
  TooltipModule,
]);

const INTERACTIVE_SELECTOR = "button,input,select,a,textarea,label,[role='button']";

export function compareValues(left, right) {
  if (typeof left === "number" && typeof right === "number") return left === right ? 0 : left - right;
  return String(left ?? "").localeCompare(String(right ?? ""), undefined, { numeric: true });
}

function cloneRows(rows) {
  return rows.map(row => ({ ...row }));
}

function columnSignature(columns) {
  return columns.map(column => [
    column.key,
    column.label,
    column.align,
    column.width,
    column.minWidth,
    column.widthGrow,
    column.widthShrink,
    column.sort === false,
    column.editor || "",
  ].join(":")).join("|");
}

function makeTextNode(value, className = "") {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = String(value ?? "");
  return span;
}

function assignDefined(target, options) {
  for (const [key, value] of Object.entries(options)) {
    if (value !== undefined) target[key] = value;
  }
  return target;
}

export function TabulatorTable({
  columns,
  rows,
  empty = "No rows yet.",
  onRowClick,
  tableClass = "",
  ariaLabel = "Data table",
  initialSort,
  pageSize,
}) {
  const mountRef = useRef(null);
  const tableRef = useRef(null);
  const columnsRef = useRef(columns);
  const onRowClickRef = useRef(onRowClick);
  const rootsRef = useRef(new Set());
  const rowsRef = useRef(rows);
  // Opening a dialog or changing unrelated view state must not rebuild all cells
  // and detach the focused row action. Rows are plain serializable view data.
  const rowSignature = JSON.stringify(rows);
  const rowSignatureRef = useRef(rowSignature);
  const pageSizeRef = useRef(pageSize);
  const signature = useMemo(() => columnSignature(columns), [columns]);
  const signatureRef = useRef(signature);

  columnsRef.current = columns;
  onRowClickRef.current = onRowClick;

  function cleanupCellRoots() {
    const staleRoots = [...rootsRef.current];
    rootsRef.current.clear();
    queueMicrotask(() => {
      for (const root of staleRoots) root.unmount();
    });
  }

  function currentColumn(key) {
    return columnsRef.current.find(column => column.key === key);
  }

  function makeColumn(column) {
    const definition = {
      title: column.label,
      field: column.key,
      headerSort: column.sort !== false,
      headerHozAlign: "center",
      hozAlign: column.align === "money" ? "right" : column.align === "actions" ? "center" : column.align || "left",
      resizable: false,
      cssClass: [column.align, column.className].filter(Boolean).join(" "),
      tooltip: column.title ? cell => currentColumn(column.key)?.title?.(cell.getRow().getData()) : false,
    };

    assignDefined(definition, {
      width: column.width,
      minWidth: column.minWidth,
      widthGrow: column.widthGrow,
      widthShrink: column.widthShrink,
      sorter: column.sortValue
        ? (_left, _right, leftRow, rightRow) => {
          const active = currentColumn(column.key);
          return compareValues(active?.sortValue?.(leftRow.getData()), active?.sortValue?.(rightRow.getData()));
        }
        : undefined,
      cellClick: column.onCellClick ? (_event, cell) => currentColumn(column.key)?.onCellClick?.(cell.getRow().getData(), cell) : undefined,
    });

    if (column.render) {
      definition.formatter = cell => {
        const host = document.createElement("div");
        host.className = "ms-tabulator-cell-content";
        const root = createRoot(host);
        rootsRef.current.add(root);
        // React controls own these clicks; do not let Tabulator inspect a row
        // that a trade/filter action may replace during the same event.
        host.addEventListener("click", event => {
          if (event.target.closest(INTERACTIVE_SELECTOR)) event.stopPropagation();
        });
        root.render(currentColumn(column.key)?.render?.(cell.getRow().getData(), cell));
        cell.getElement().dataset.label = column.label;
        return host;
      };
    } else if (column.format) {
      definition.formatter = cell => {
        cell.getElement().dataset.label = column.label;
        return makeTextNode(currentColumn(column.key)?.format?.(cell.getRow().getData(), cell.getValue()), column.formatClass || "");
      };
    } else {
      definition.formatter = cell => {
        cell.getElement().dataset.label = column.label;
        return makeTextNode(cell.getValue());
      };
    }

    if (column.editor) {
      definition.editor = column.editor;
      assignDefined(definition, { editorParams: column.editorParams });
      definition.editable = column.editable ?? true;
      definition.cellEdited = cell => {
        const active = currentColumn(column.key);
        active?.onEdit?.(cell.getRow().getData(), cell.getValue(), cell.getOldValue());
      };
    }

    return definition;
  }

  function makeColumns() {
    return columnsRef.current.map(makeColumn);
  }

  useLayoutEffect(() => {
    const defaultSort = initialSort || (() => {
      const column = columnsRef.current.find(item => item.sort !== false);
      return column ? [{ column: column.key, dir: "asc" }] : [];
    })();
    const table = new Tabulator(mountRef.current, {
      data: cloneRows(rowsRef.current),
      columns: makeColumns(),
      index: "id",
      layout: "fitColumns",
      layoutColumnsOnNewData: true,
      placeholder: empty,
      // Tabulator mutates sorter objects; never pass React-owned props through.
      initialSort: defaultSort.map(sorter => ({ ...sorter })),
      rowHeight: 27,
      columnHeaderVertAlign: "middle",
      movableColumns: false,
      reactiveData: false,
      ...(pageSize ? { pagination: "local", paginationSize: pageSize, paginationCounter: "rows" } : {}),
    });

    const syncSortAria = sorters => {
      for (const sorter of sorters) {
        sorter.column.getElement().setAttribute("aria-sort", sorter.dir === "desc" ? "descending" : "ascending");
      }
    };
    table.on("tableBuilt", () => syncSortAria(table.getSorters()));
    table.on("dataSorted", syncSortAria);

    table.on("rowClick", (event, row) => {
      if (!onRowClickRef.current || event.target.closest(INTERACTIVE_SELECTOR)) return;
      const cell = event.target.closest(".tabulator-cell");
      if (cell && currentColumn(cell.getAttribute("tabulator-field"))?.editor) return;
      onRowClickRef.current(row.getData());
    });
    tableRef.current = table;

    return () => {
      cleanupCellRoots();
      table.destroy();
      tableRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!tableRef.current || rowSignatureRef.current === rowSignature) return;
    rowsRef.current = rows;
    rowSignatureRef.current = rowSignature;
    cleanupCellRoots();
    tableRef.current.replaceData(cloneRows(rows));
  }, [rows, rowSignature]);

  useEffect(() => {
    if (!tableRef.current || signatureRef.current === signature) return;
    signatureRef.current = signature;
    cleanupCellRoots();
    tableRef.current.setColumns(makeColumns());
  }, [signature]);

  useEffect(() => {
    if (!tableRef.current || !pageSize || pageSizeRef.current === pageSize) return;
    pageSizeRef.current = pageSize;
    tableRef.current.setPageSize(pageSize);
  }, [pageSize]);

  return <div className={`ms-tabulator ${tableClass}`} role="region" aria-label={ariaLabel} ref={mountRef} />;
}
