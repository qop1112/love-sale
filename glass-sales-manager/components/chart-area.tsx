"use client";
import dynamic from "next/dynamic";
const Line = dynamic(()=> import("./charts/Line"), { ssr: false, loading: ()=> <div className='h-48 animate-pulse rounded-lg bg-white/5'/> });
const Bar = dynamic(()=> import("./charts/Bar"), { ssr: false, loading: ()=> <div className='h-48 animate-pulse rounded-lg bg-white/5'/> });
const Pie = dynamic(()=> import("./charts/Pie"), { ssr: false, loading: ()=> <div className='h-48 animate-pulse rounded-lg bg-white/5'/> });

export function ChartArea({ kind, data }: { kind: "line" | "bar" | "pie", data: { name: string; value: number }[] }){
  if (kind === "line") return <Line data={data} />;
  if (kind === "bar") return <Bar data={data} />;
  return <Pie data={data} />;
}
