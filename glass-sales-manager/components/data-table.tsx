"use client";
import * as React from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  useReactTable,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  RowSelectionState
} from "@tanstack/react-table";

type TableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  searchable?: (row: TData)=>string;
  onBulkDelete?: (rows: TData[])=>void;
  renderToolbarExtras?: (table: any)=>React.ReactNode;
};

export function DataTable<TData, TValue>({ columns, data, searchable, onBulkDelete, renderToolbarExtras }: TableProps<TData, TValue>){
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = React.useState<string>("");
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});

  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnFilters, rowSelection, globalFilter, columnVisibility },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: (row, columnId, filterValue) => {
      if (!searchable) return true;
      const hay = searchable(row.original).toLowerCase();
      const needle = String(filterValue).toLowerCase();
      return hay.includes(needle);
    }
  });

  return (
    <div className="card">
      <div className="flex items-center justify-between gap-2">
        <input
          aria-label="Search rows"
          className="input w-72"
          placeholder="Search…"
          value={globalFilter ?? ""}
          onChange={(e)=> setGlobalFilter(e.target.value)}
        />
        <div className="flex items-center gap-2">
          {renderToolbarExtras && renderToolbarExtras(table)}
          <button className="btn" onClick={()=> table.setPageIndex(0)} aria-label="First page">&laquo;</button>
          <button className="btn" onClick={()=> table.previousPage()} disabled={!table.getCanPreviousPage()} aria-label="Previous page">Prev</button>
          <span className="text-white/70 text-sm">Page {table.getState().pagination.pageIndex + 1} / {table.getPageCount()}</span>
          <button className="btn" onClick={()=> table.nextPage()} disabled={!table.getCanNextPage()} aria-label="Next page">Next</button>
          <button className="btn" onClick={()=> table.setPageIndex(table.getPageCount()-1)} aria-label="Last page">&raquo;</button>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-lg border border-white/10">
        <table className="table">
          <thead>
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id}>
                {hg.headers.map(h => (
                  <th key={h.id} style={{ width: h.getSize() }}>
                    {h.isPlaceholder ? null : (
                      <button
                        className="inline-flex items-center gap-1 hover:underline"
                        onClick={h.column.getToggleSortingHandler()}
                        aria-label={`Sort by ${h.column.id}`}
                      >
                        {flexRender(h.column.columnDef.header, h.getContext())}
                        {{ asc: "▲", desc: "▼" }[h.column.getIsSorted() as string] ?? null}
                      </button>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr key={row.id} className={row.getIsSelected() ? "bg-white/10" : ""}>
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm text-white/70">
        <div>{table.getFilteredRowModel().rows.length} results</div>
        <div className="flex items-center gap-2">
          <label htmlFor="toggle-all" className="label">Select All</label>
          <input id="toggle-all" type="checkbox" className="size-4" checked={table.getIsAllPageRowsSelected()} onChange={table.getToggleAllPageRowsSelectedHandler()} />
          {onBulkDelete && <button className="btn" onClick={()=> onBulkDelete(table.getSelectedRowModel().rows.map(r=>r.original as any))} aria-label="Bulk delete">Delete</button>}
        </div>
      </div>
    </div>
  )
}
