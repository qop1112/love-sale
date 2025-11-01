import { cn } from "@/lib/cn";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function KPIStat({ label, value, delta }: { label: string; value: string | number; delta?: number }){
  const up = typeof delta === "number" ? delta >= 0 : null;
  return (
    <div className="card">
      <div className="text-sm text-white/70">{label}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
      {up !== null && (
        <div className="mt-2 inline-flex items-center text-xs rounded-full px-2 py-1 border border-white/20">
          {up ? <ArrowUpRight className="size-3 mr-1 text-green-400" /> : <ArrowDownRight className="size-3 mr-1 text-red-400" />}
          <span className={cn(up ? "text-green-300" : "text-red-300")}>{Math.abs(delta!).toFixed(1)}%</span>
        </div>
      )}
    </div>
  );
}
