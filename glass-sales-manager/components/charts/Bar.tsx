"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
type Props = { data: { name: string; value: number }[] };
export default function BarMini({ data }: Props){
  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)"/>
          <YAxis stroke="rgba(255,255,255,0.5)" />
          <Tooltip contentStyle={{ background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,255,255,0.2)", color: "white" }} />
          <Bar dataKey="value" fill="#fff" radius={[6,6,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
