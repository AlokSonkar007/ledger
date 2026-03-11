// src/components/charts/CashFlowChart.jsx
import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { CASHFLOW_6M, CASHFLOW_1Y } from "../../utils/seedData";
import { Card } from "../ui";

export default function CashFlowChart({ v, dark, fmtShort, currency }) {
  const [period, setPeriod] = useState("6M");
  const data = period === "6M" ? CASHFLOW_6M : CASHFLOW_1Y;

  const ttStyle = { backgroundColor: dark ? "#1C1A17" : "#fff", border:`1px solid ${v.border}`, borderRadius:10, fontFamily:"Outfit,sans-serif", fontSize:12 };

  return (
    <Card v={v} hover={false}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
        <div>
          <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary }}>Cash Flow</div>
          <div style={{ fontSize:12, color:v.textMuted, marginTop:2 }}>Income vs expenses</div>
        </div>
        <div style={{ display:"flex", gap:4 }}>
          {["6M","1Y"].map((p) => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding:"5px 12px", borderRadius:7, fontSize:12, fontWeight:500,
              border:"none", cursor:"pointer", fontFamily:"Outfit,sans-serif",
              background: period===p ? v.accentLight : "transparent",
              color:       period===p ? v.accent      : v.textMuted,
            }}>{p}</button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={v.green} stopOpacity={0.25} />
              <stop offset="95%" stopColor={v.green} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={v.accent} stopOpacity={0.25} />
              <stop offset="95%" stopColor={v.accent} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={v.border} />
          <XAxis dataKey="month" tick={{ fill:v.textMuted, fontSize:11, fontFamily:"Outfit" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill:v.textMuted, fontSize:11, fontFamily:"Outfit" }} axisLine={false} tickLine={false} tickFormatter={fmtShort} />
          <Tooltip contentStyle={ttStyle} formatter={(val) => [fmtShort(val)]} />
          <Legend wrapperStyle={{ fontFamily:"Outfit,sans-serif", fontSize:12, color:v.textSecondary }} />
          <Area type="monotone" dataKey="income"   name="Income"   stroke={v.green}  fill="url(#gradIncome)"  strokeWidth={2} dot={false} />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke={v.accent} fill="url(#gradExpense)" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
