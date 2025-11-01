"use client";
import * as React from "react";
import { DataTable } from "@/components/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import type { Order } from "@/lib/types";
import { useData } from "@/store/data";
import { currency, shortDate } from "@/lib/format";
import { DrawerPanel } from "@/components/drawer-panel";
import { cn } from "@/lib/cn";
import { FormModal } from "@/components/form-modal";
import { useUI } from "@/store/ui";

export default function OrdersPage(){
  const { orders, upsertOrder, removeOrders } = useData();
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<Order | null>(null);
  const [createOpen, setCreateOpen] = React.useState(false);
  const { currency: cur } = useUI();

  React.useEffect(()=>{
    const onNew = ()=> setCreateOpen(true);
    document.addEventListener("new-intent", onNew);
    return ()=> document.removeEventListener("new-intent", onNew);
  }, []);

  const columns: ColumnDef<Order>[] = [
    { accessorKey: "orderNo", header: "Order", cell: ({ row }) => <button className="underline" onClick={()=> { setSelected(row.original); setOpen(true); }}>#{row.original.orderNo}</button> },
    { accessorKey: "date", header: "Date", cell: ({ getValue }) => shortDate(String(getValue())) },
    { accessorKey: "customerName", header: "Customer" },
    { accessorKey: "status", header: "Status" },
    { accessorKey: "channel", header: "Channel" },
    { accessorKey: "itemCount", header: "Items" },
    { accessorKey: "total", header: "Total", cell: ({ row }) => currency(row.original.total, cur) },
  ];

  function handleBulkDelete(rows: Order[]){
    if (confirm(`Delete ${rows.length} orders?`)){
      removeOrders(rows.map(r=>r.id));
    }
  }

  function searchable(o: Order){
    return [o.orderNo, o.customerName, o.status, o.channel].join(" ");
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Orders</h1>
        <button className="btn" onClick={()=> setCreateOpen(true)} aria-keyshortcuts="n">New Order</button>
      </div>
<DataTable
  columns={columns}
  data={orders}
  searchable={searchable}
  onBulkDelete={handleBulkDelete}
  renderToolbarExtras={(table)=> (
    <div className="flex items-center gap-2">
      <select className="input w-40" onChange={(e)=> table.getColumn('status')?.setFilterValue(e.target.value || undefined)}>
        <option value="">All Statuses</option>
        <option>Pending</option>
        <option>Processing</option>
        <option>Shipped</option>
        <option>Delivered</option>
        <option>Cancelled</option>
      </select>
      <select className="input w-40" onChange={(e)=> table.getColumn('channel')?.setFilterValue(e.target.value || undefined)}>
        <option value="">All Channels</option>
        <option>Web</option>
        <option>Store</option>
        <option>Marketplace</option>
      </select>
      <button
        className="btn"
        onClick={()=> {
          const rows = table.getSelectedRowModel().rows.map((r:any)=> r.original);
          rows.forEach((r:any)=> upsertOrder({ ...r, status: 'Shipped' }));
        }}
      >
        Mark Selected Shipped
      </button>
    </div>
  )}
/>

      <DrawerPanel open={open} onOpenChange={setOpen} title={selected ? `Order #${selected.orderNo}` : "Order"}>
        {selected && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div><div className="label">Customer</div><div>{selected.customerName}</div></div>
              <div><div className="label">Status</div><div>{selected.status}</div></div>
              <div><div className="label">Channel</div><div>{selected.channel}</div></div>
              <div><div className="label">Items</div><div>{selected.itemCount}</div></div>
            </div>
            <div className="border-t border-white/10 pt-3">
              <div className="label mb-1">Totals</div>
              <div>Subtotal: {currency(selected.subtotal, cur)}</div>
              <div>Tax: {currency(selected.tax, cur)}</div>
              <div className="font-semibold">Total: {currency(selected.total, cur)}</div>
            </div>
            <div className="flex gap-2">
              <button className="btn" onClick={()=> { if(!selected) return; const up = { ...selected, status: "Shipped" as const }; upsertOrder(up); }}>Mark as Shipped</button>
              <button className="btn">Refund</button>
            </div>
          </div>
        )}
      </DrawerPanel>

      <FormModal open={createOpen} onOpenChange={setCreateOpen} title="Create Order" footer={<>
        <button className="btn btn-ghost" onClick={()=> setCreateOpen(false)}>Cancel</button>
        <button className="btn" onClick={()=> setCreateOpen(false)}>Create</button>
      </>}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Customer</label>
            <input className="input" placeholder="Name" />
          </div>
          <div>
            <label className="label">Items</label>
            <input className="input" type="number" placeholder="1" />
          </div>
          <div>
            <label className="label">Channel</label>
            <select className="input"><option>Web</option><option>Store</option><option>Marketplace</option></select>
          </div>
          <div>
            <label className="label">Status</label>
            <select className="input"><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select>
          </div>
        </div>
      </FormModal>
    </div>
  )
}
