// src/components/charts/SpendingChart.jsx
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, EmptyState } from "../ui";

export default function SpendingChart({ budgets, v, dark, fmt }) {
  const data = budgets.map((b) => ({ name: b.name, value: b.spent, color: b.color }));
  const ttStyle = { backgroundColor: dark ? "#1C1A17" : "#fff", border:`1px solid ${v.border}`, borderRadius:10, fontFamily:"Outfit,sans-serif", fontSize:12 };

  return (
    <Card v={v} hover={false}>
      <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary, marginBottom:4 }}>Spending</div>
      <div style={{ fontSize:12, color:v.textMuted, marginBottom:16 }}>By category this month</div>
      {data.length === 0 ? (
        <EmptyState icon="📊" title="No spending data" subtitle="Add budget categories to see the breakdown" v={v} />
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3}>
              {data.map((e, i) => <Cell key={i} fill={e.color} stroke="none" />)}
            </Pie>
            <Tooltip contentStyle={ttStyle} formatter={(val) => [fmt(val)]} />
            <Legend wrapperStyle={{ fontFamily:"Outfit,sans-serif", fontSize:11, color:v.textSecondary }} iconSize={8} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
}
