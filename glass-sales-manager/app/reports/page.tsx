"use client";
import * as React from "react";
import { useData } from "@/store/data";
import { GlassCard } from "@/components/glass-card";
import { ChartArea } from "@/components/chart-area";

function exportCSV(rows: any[], filename: string){
  const cols = Object.keys(rows[0] ?? {});
  const csv = [cols.join(",")].concat(rows.map(r => cols.map(c => JSON.stringify(r[c] ?? "")).join(","))).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ReportsPage(){
  const { orders } = useData();
  const [from, setFrom] = React.useState<string>(()=> new Date(Date.now() - 1000*60*60*24*30).toISOString().slice(0,10));
  const [to, setTo] = React.useState<string>(()=> new Date().toISOString().slice(0,10));

  const filtered = orders.filter(o => {
    const d = o.date.slice(0,10);
    return d >= from && d <= to;
  });
  const byDay: Record<string, number> = {};
  for (const o of filtered){
    const d = o.date.slice(0,10);
    byDay[d] = (byDay[d] ?? 0) + o.total;
  }
  const trend = Object.entries(byDay).sort(([a],[b])=> a.localeCompare(b)).map(([k,v])=> ({ name: k.slice(5), value: Math.round(v) }));

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-3">
        <div><label className="label">From</label><input type="date" className="input" value={from} onChange={e=> setFrom(e.target.value)} /></div>
        <div><label className="label">To</label><input type="date" className="input" value={to} onChange={e=> setTo(e.target.value)} /></div>
        <button className="btn" onClick={()=> exportCSV(filtered, `orders_${from}_${to}.csv`)}>Export CSV</button>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold mb-2">Revenue Trend</h3>
        <ChartArea kind="line" data={trend} />
      </GlassCard>
    </div>
  )
}
