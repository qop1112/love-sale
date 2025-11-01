"use client";
import { useUI } from "@/store/ui";
import { useI18n } from "@/lib/i18n";
import { Menu, Search, Globe2 } from "lucide-react";

export function Topbar({ onSearch }: { onSearch: ()=>void }){
  const { toggleSidebar, density, setDensity, currency, setCurrency } = useUI();
  const { locale, setLocale, t } = useI18n();
  return (
    <div className="glass px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button className="btn btn-ghost" aria-label="Toggle sidebar" onClick={toggleSidebar}><Menu className="size-4" aria-hidden/></button>
        <button className="btn" onClick={onSearch} aria-label="Search (/)"><Search className="size-4 mr-2" aria-hidden/>{t("search")}</button>
      </div>
      <div className="flex items-center gap-4">
        <details className="relative">
          <summary className="btn btn-ghost cursor-pointer list-none">Density: <span className="ml-1 font-semibold">{density}</span></summary>
          <ul className="absolute right-0 mt-2 card p-1 w-40" role="listbox">
            {["compact","cozy","comfortable"].map(d=>(
              <li key={d}><button className="btn btn-ghost w-full justify-start" onClick={()=> setDensity(d as any)}>{d}</button></li>
            ))}
          </ul>
        </details>
        <details className="relative">
          <summary className="btn btn-ghost cursor-pointer list-none">Currency: <span className="ml-1 font-semibold">{currency}</span></summary>
          <ul className="absolute right-0 mt-2 card p-1 w-40" role="listbox">
            {["USD","EUR","GBP"].map(c=>(
              <li key={c}><button className="btn btn-ghost w-full justify-start" onClick={()=> setCurrency(c as any)}>{c}</button></li>
            ))}
          </ul>
        </details>
        <details className="relative">
          <summary className="btn btn-ghost cursor-pointer list-none"><Globe2 className="size-4 mr-2" aria-hidden/>{locale.toUpperCase()}</summary>
          <ul className="absolute right-0 mt-2 card p-1 w-28" role="listbox">
            {["en","ar"].map(l=>(
              <li key={l}><button className="btn btn-ghost w-full justify-start" onClick={()=> setLocale(l as any)}>{l.toUpperCase()}</button></li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  )
}
