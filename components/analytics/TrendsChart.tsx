"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

interface TrendPoint {
  date: string;
  views: number;
  clicks: number;
  qr: number;
}

export default function TrendsChart({ data }: { data: TrendPoint[] }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-8">
      <h3 className="text-xl mb-4 font-semibold">Engagement Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="views" stroke="#2563eb" strokeWidth={3} />
          <Line type="monotone" dataKey="clicks" stroke="#16a34a" strokeWidth={3} />
          <Line type="monotone" dataKey="qr" stroke="#dc2626" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
