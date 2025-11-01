"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
type Props = { data: { name: string; value: number }[] };
const COLORS = ["#ffffff", "#bfbfbf", "#7c7c7c", "#4a4a4a"];
export default function PieMini({ data }: Props){
  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={40} outerRadius={64} paddingAngle={2}>
            {data.map((_, idx)=> <Cell key={idx} fill={COLORS[idx % COLORS.length]} /> )}
          </Pie>
          <Tooltip contentStyle={{ background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
