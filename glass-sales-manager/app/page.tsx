"use client";
import { GlassCard } from "@/components/glass-card";
import { KPIStat } from "@/components/kpi-stat";
import { FadeIn } from "@/components/fade-in";
import { ChartArea } from "@/components/chart-area";
import { useData } from "@/store/data";
import { currency } from "@/lib/format";

export default function DashboardPage(){
  const { orders, products, customers } = useData();
  const last30 = orders.filter(o=> new Date(o.date) > new Date(Date.now() - 1000*60*60*24*30));
  const revenue = last30.reduce((s, o)=> s + o.total, 0);
  const avgOrder = last30.length ? revenue / last30.length : 0;
  const byDay: Record<string, number> = {};
  for (const o of last30){
    const d = new Date(o.date).toISOString().slice(0,10);
    byDay[d] = (byDay[d] ?? 0) + o.total;
  }
  const line = Object.entries(byDay).sort(([a],[b])=> a.localeCompare(b)).map(([k,v])=> ({ name: k.slice(5), value: Math.round(v) }));
  const productBar = products.slice(0, 10).map(p => ({ name: p.name.split(" ").slice(0,2).join(" "), value: p.stock }));
  const channelPie = ["Web","Store","Marketplace"].map(ch => ({ name: ch, value: orders.filter(o=>o.channel===ch).length }));
  const recent = orders.slice(0, 8);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <FadeIn delay={0.02}><KPIStat label="Revenue (30d)" value={currency(revenue)} delta={7.2}/></FadeIn>
      <FadeIn delay={0.04}><KPIStat label="Avg Order (30d)" value={currency(avgOrder)} delta={-2.1}/></FadeIn>
      <FadeIn delay={0.06}><KPIStat label="Products" value={products.length}/></FadeIn>
      <FadeIn delay={0.08}><KPIStat label="Customers" value={customers.length}/></FadeIn>

      <GlassCard className="md:col-span-2">
        <h3 className="text-lg font-semibold mb-2">Revenue (Last 30 days)</h3>
        <ChartArea kind="line" data={line} />
      </GlassCard>
      <GlassCard>
        <h3 className="text-lg font-semibold mb-2">Stock by Top Products</h3>
        <ChartArea kind="bar" data={productBar} />
      </GlassCard>
      <GlassCard>
        <h3 className="text-lg font-semibold mb-2">Orders by Channel</h3>
        <ChartArea kind="pie" data={channelPie} />
      </GlassCard>

      <GlassCard className="md:col-span-4">
        <h3 className="text-lg font-semibold mb-3">Recent Orders</h3>
        <ul className="divide-y divide-white/10">
          {recent.map(o=> (
            <li key={o.id} className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <span className="badge">{o.status}</span>
                <div>
                  <div className="font-medium">#{o.orderNo}</div>
                  <div className="text-white/60 text-sm">{o.customerName}</div>
                </div>
              </div>
              <div className="text-right">
                <div>{currency(o.total)}</div>
                <div className="text-white/60 text-sm">{new Date(o.date).toDateString().slice(4,10)}</div>
              </div>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  )
}
