"use client";
import * as React from "react";
import { DataTable } from "@/components/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import type { Product } from "@/lib/types";
import { useData } from "@/store/data";
import { currency } from "@/lib/format";
import { FormModal } from "@/components/form-modal";
import { useUI } from "@/store/ui";

export default function ProductsPage(){
  const [grid, setGrid] = React.useState(false);
  const { products, upsertProduct } = useData();
  const { currency: cur } = useUI();
  const [open, setOpen] = React.useState(false);

  React.useEffect(()=>{
    const onNew = ()=> setOpen(true);
    document.addEventListener("new-intent", onNew);
    return ()=> document.removeEventListener("new-intent", onNew);
  }, []);

  const columns: ColumnDef<Product>[] = [
    { accessorKey: "sku", header: "SKU" },
    { accessorKey: "name", header: "Product", cell: ({ row, getValue }) => (
      <input className="input bg-transparent border-none p-0" defaultValue={String(getValue())} onBlur={(e)=> upsertProduct({ ...row.original, name: e.target.value })} aria-label={`Edit name for ${row.original.sku}`}/>
    ) },
    { accessorKey: "category", header: "Category" },
    { accessorKey: "price", header: "Price", cell: ({ row }) => currency(row.original.price, cur) },
    { accessorKey: "stock", header: "Stock", cell: ({ row }) => (
      <span className={`badge ${row.original.stock < row.original.reorderPoint ? "border-red-400/30 text-red-300" : ""}`}>
        {row.original.stock} {row.original.stock < row.original.reorderPoint ? "(Low)" : ""}
      </span>
    )},
    { accessorKey: "status", header: "Status" },
  ];

  function searchable(p: Product){
    return [p.sku, p.name, p.category, p.status].join(" ");
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <label className="label">View</label>
          <button className={`btn ${'${'}grid ? '' : 'btn-ghost'${'}'}`} onClick={()=> setGrid(true)}>Grid</button>
          <button className={`btn ${'${'}!grid ? '' : 'btn-ghost'${'}'}`} onClick={()=> setGrid(false)}>Table</button>
        </div>
        <h1 className="text-lg font-semibold">Products</h1>
        <button className="btn" onClick={()=> setOpen(true)} aria-keyshortcuts="n">New Product</button>
      </div>
{!grid ? (
  <DataTable columns={columns} data={products} searchable={searchable}/>
) : (
  <div className="card">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {products.map(p => (
        <div key={p.id} className="glass p-4">
          <div className="text-sm text-white/70">{p.sku}</div>
          <div className="font-semibold">{p.name}</div>
          <div className="text-sm">{p.category}</div>
          <div className="mt-2 text-sm">Price: {p.price.toFixed(2)}</div>
          <div className="mt-1 text-sm">Stock: <span className={p.stock < p.reorderPoint ? 'text-red-300' : ''}>{p.stock}</span></div>
        </div>
      ))}
    </div>
  </div>
)}

      <FormModal open={open} onOpenChange={setOpen} title="Create Product" footer={<>
        <button className="btn btn-ghost" onClick={()=> setOpen(false)}>Cancel</button>
        <button className="btn" onClick={()=> setOpen(false)}>Create</button>
      </>}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Name</label>
            <input className="input" placeholder="Product name" />
          </div>
          <div>
            <label className="label">SKU</label>
            <input className="input" placeholder="SKU-123" />
          </div>
          <div>
            <label className="label">Price</label>
            <input className="input" type="number" placeholder="0.00" />
          </div>
          <div>
            <label className="label">Stock</label>
            <input className="input" type="number" placeholder="100" />
          </div>
        </div>
      </FormModal>
    </div>
  )
}
