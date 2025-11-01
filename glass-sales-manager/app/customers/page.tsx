"use client";
import * as React from "react";
import { DataTable } from "@/components/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import type { Customer } from "@/lib/types";
import { useData } from "@/store/data";

export default function CustomersPage(){
  const { customers, upsertCustomer } = useData();
  const [selected, setSelected] = React.useState<Customer | null>(null);

  const columns: ColumnDef<Customer>[] = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "phone", header: "Phone" },
    { accessorKey: "location", header: "Location" },
    { accessorKey: "totalOrders", header: "Orders" },
  ];
  function searchable(c: Customer){
    return [c.name, c.email, c.phone, c.location].join(" ");
  }

  return (
    <div className="space-y-4">
      <h1 className="text-lg font-semibold">Customers</h1>
      <div className="grid grid-cols-1 lg:grid-cols-[2fr,1fr] gap-4">
<div className="card">
  <table className="table">
    <thead>
      <tr>{["Name","Email","Phone","Location","Orders"].map(h => <th key={h}>{h}</th>)}</tr>
    </thead>
    <tbody>
      {customers.map(c => (
        <tr key={c.id} onClick={()=> setSelected(c)} className="cursor-pointer hover:bg-white/5">
          <td>{c.name}</td>
          <td>{c.email}</td>
          <td>{c.phone}</td>
          <td>{c.location}</td>
          <td>{c.totalOrders}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

        <aside className="card">
          <h3 className="text-lg font-semibold mb-2">Detail Panel</h3>
          <p className="text-white/70 text-sm mb-2">Click a customer row to preview here.</p>
          {selected ? (
            <div className="space-y-2">
              <div className="font-semibold">{selected.name}</div>
              <div className="text-white/70 text-sm">{selected.email}</div>
              <textarea className="input min-h-[120px]" placeholder="Notes…" defaultValue={selected.notes ?? ""}
                onBlur={(e)=> upsertCustomer({ ...selected, notes: e.target.value })} aria-label="Customer notes"/>
            </div>
          ) : <div className="text-white/60">No customer selected.</div>}
        </aside>
      </div>
    </div>
  )
}
