"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { X, Search, PlusCircle } from "lucide-react";

export function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (v:boolean)=>void }){
  const router = useRouter();
  React.useEffect(()=>{
    function on(e: any){ onOpenChange(true); }
    document.addEventListener("open-search", on);
    return ()=> document.removeEventListener("open-search", on);
  }, [onOpenChange]);
  return (
    <div role="dialog" aria-modal="true" aria-label="Command palette" className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
      <div className={`absolute inset-0 transition ${open ? "bg-black/50" : "bg-transparent"}`} onClick={()=>onOpenChange(false)} />
      <div className={`mx-auto mt-24 w-full max-w-2xl transition ${open ? "" : "opacity-0 translate-y-4"}`}>
        <Command label="Global search" className="glass p-2">
          <div className="flex items-center px-2">
            <Search className="size-4 text-white/60" aria-hidden />
            <Command.Input autoFocus placeholder="Search orders, products, customers…" className="input bg-transparent border-none shadow-none focus:ring-0 w-full" />
            <button className="btn btn-ghost" onClick={()=>onOpenChange(false)} aria-label="Close"><X className="size-4"/></button>
          </div>
          <Command.List className="max-h-80 overflow-y-auto">
            <Command.Empty className="px-3 py-4 text-white/60">No results.</Command.Empty>
            <Command.Group heading="Navigate">
              <Command.Item onSelect={()=>router.push("/")}>Dashboard</Command.Item>
              <Command.Item onSelect={()=>router.push("/orders")}>Orders</Command.Item>
              <Command.Item onSelect={()=>router.push("/products")}>Products</Command.Item>
              <Command.Item onSelect={()=>router.push("/customers")}>Customers</Command.Item>
              <Command.Item onSelect={()=>router.push("/reports")}>Reports</Command.Item>
              <Command.Item onSelect={()=>router.push("/settings")}>Settings</Command.Item>
            </Command.Group>
            <Command.Separator />
            <Command.Group heading="Actions">
              <Command.Item onSelect={()=>document.dispatchEvent(new CustomEvent("new-intent"))}><PlusCircle className="size-4 mr-2" aria-hidden/>New… (n)</Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  )
}
