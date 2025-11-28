"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

interface BestCTAProps {
  data: { action_type: string; count: number }[];
}

export default function BestCTA({ data }: BestCTAProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow mb-8">
      <h3 className="text-xl mb-4 font-semibold">Best Performing Actions</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="action_type" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
