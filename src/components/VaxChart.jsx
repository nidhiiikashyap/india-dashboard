import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid
} from "recharts";


export default function VaxChart({ data = [], highlightedId = null }) {
  const sorted = [...data].sort((a, b) => b.doses - a.doses);

  return (
    <div style={{ width: "100%", height: 420 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={sorted} layout="vertical" margin={{ top: 10, right: 20, left: 40, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" tickFormatter={(v) => (v / 1_000_000) + "M"} />
          <YAxis type="category" dataKey="state" width={140} />
          <Tooltip formatter={(v) => v.toLocaleString()} />
          <Bar dataKey="doses" isAnimationActive={false}>
            {sorted.map((entry) => (
              <Cell
                key={entry.id}
                fill={entry.id === highlightedId ? "#a0d68cff" : "#267535ff"}
                style={entry.id === highlightedId ? { stroke: "#333", strokeWidth: 2 } : {}}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
