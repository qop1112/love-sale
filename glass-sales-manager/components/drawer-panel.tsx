"use client";
import * as React from "react";

export function DrawerPanel({ open, onOpenChange, title, children, side = "right" }: { open: boolean; onOpenChange: (v:boolean)=>void; title: string; children: React.ReactNode; side?: "left" | "right" }){
  return (
    <div role="dialog" aria-modal="true" aria-label={title} className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`}>
      <div className={`absolute inset-0 transition ${open ? "bg-black/50" : "bg-transparent"}`} onClick={()=>onOpenChange(false)} />
      <div className={`absolute top-0 ${side === "right" ? "right-0" : "left-0"} h-full w-full max-w-md transition ${open ? "" : side === "right" ? "translate-x-full" : "-translate-x-full"}`}>
        <div className="h-full card rounded-none rounded-l-2xl">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{title}</h3>
            <button className="btn btn-ghost" onClick={()=>onOpenChange(false)} aria-label="Close">×</button>
          </div>
          <div className="mt-4 h-[calc(100%-4rem)] overflow-y-auto pr-2">{children}</div>
        </div>
      </div>
    </div>
  )
}
