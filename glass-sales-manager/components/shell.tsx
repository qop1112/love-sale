"use client";
import * as React from "react";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { useHotkeys } from "@/lib/hotkeys";
import { CommandPalette } from "./ui/command-palette";

export function Shell({ children }: { children: React.ReactNode }){
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [anyOpen, setAnyOpen] = React.useState(false);
  useHotkeys({
    openSearch: ()=> setSearchOpen(true),
    closeAll: ()=> { setSearchOpen(false); setAnyOpen(false); },
    newAction: ()=> document.dispatchEvent(new CustomEvent("new-intent")),
  });
  return (
    <div className="grid grid-cols-[auto,1fr] gap-4">
      <Sidebar />
      <main className="space-y-4">
        <Topbar onSearch={()=>setSearchOpen(true)} />
        {children}
      </main>
      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />
      <span aria-hidden className="noise fixed inset-0 pointer-events-none"></span>
    </div>
  )
}
