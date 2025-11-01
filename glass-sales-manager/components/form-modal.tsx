"use client";
import * as React from "react";

export function FormModal({ open, onOpenChange, title, children, footer }: { open: boolean; onOpenChange: (v:boolean)=>void; title: string; children: React.ReactNode; footer?: React.ReactNode }){
  return (
    <div role="dialog" aria-modal="true" aria-label={title} className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}>
      <div className={`absolute inset-0 transition ${open ? "bg-black/50" : "bg-transparent"}`} onClick={()=>onOpenChange(false)} />
      <div className={`mx-auto mt-24 w-full max-w-lg transition ${open ? "" : "opacity-0 translate-y-4"}`}>
        <div className="card">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{title}</h3>
            <button className="btn btn-ghost" onClick={()=>onOpenChange(false)} aria-label="Close">×</button>
          </div>
          <div className="mt-4">{children}</div>
          {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
        </div>
      </div>
    </div>
  )
}
