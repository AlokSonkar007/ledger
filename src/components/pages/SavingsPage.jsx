// src/components/pages/SavingsPage.jsx
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, Modal, Input, Button, StatCard, EmptyState, ProgressBar, useToast } from "../ui";
import { today } from "../../utils/formatters";

const GOAL_ICONS = ["💰","✈","🏠","💻","🚗","📚","💊","🛡","🎯","🎉","🎸","🌍"];
const EMPTY = { name:"", target:"", saved:"", icon:"💰", color:"#4A8C6A" };

export default function SavingsPage({ savingsGoals, stats, onAdd, onDelete, onDeposit, v, dark, fmt, fmtShort }) {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm]           = useState(EMPTY);
  const [customAmt, setCustomAmt] = useState({});
  const toast = useToast();

  const setField = (k) => (val) => setForm((p) => ({ ...p, [k]: val }));

  const handleAdd = () => {
    if (!form.name.trim() || !form.target || parseFloat(form.target) <= 0) { toast("Enter name and target.", "error"); return; }
    onAdd({ ...form, target: parseFloat(form.target), saved: parseFloat(form.saved||0) });
    toast("Goal added ✓"); setShowModal(false); setForm(EMPTY);
  };

  const barData = savingsGoals.map((g) => ({
    name: g.name.slice(0, 12),
    Saved:     g.saved,
    Remaining: Math.max(0, g.target - g.saved),
  }));

  const ttStyle = { backgroundColor: dark ? "#1C1A17" : "#fff", border:`1px solid ${v.border}`, borderRadius:10, fontFamily:"Outfit,sans-serif", fontSize:12 };

  return (
    <div style={{ animation:"fadeIn 0.3s ease" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <div style={{ fontFamily:"Lora,serif", fontSize:26, color:v.textPrimary }}>Savings Goals</div>
          <div style={{ color:v.textMuted, fontSize:13, marginTop:3 }}>Track your financial targets</div>
        </div>
        <Button onClick={() => setShowModal(true)} v={v}>+ New Goal</Button>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:24 }}>
        <StatCard label="Total Saved"  value={fmt(savingsGoals.reduce((a,g)=>a+g.saved,0))}  sub="Across all goals"      subColor={v.green} icon="💰" iconBg={v.greenLight} v={v} />
        <StatCard label="Total Target" value={fmt(savingsGoals.reduce((a,g)=>a+g.target,0))} sub="Combined target"       subColor={v.blue}  icon="🎯" iconBg={v.blueLight}  v={v} />
        <StatCard label="Monthly Net"  value={fmt(stats.net)} sub="Income minus expenses" subColor={stats.net>=0?v.green:v.red} icon="📊" iconBg={stats.net>=0?v.greenLight:v.redLight} v={v} />
      </div>

      {savingsGoals.length === 0 ? (
        <Card v={v}><EmptyState icon="🏦" title="No savings goals" subtitle="Set a target and track progress." v={v}
          action={<Button onClick={() => setShowModal(true)} v={v} size="sm">Add Goal</Button>} /></Card>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"1.2fr 1fr", gap:16 }}>
          <Card v={v} hover={false}>
            <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary, marginBottom:20 }}>Progress Chart</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} barCategoryGap="30%">
                <CartesianGrid strokeDasharray="3 3" stroke={v.border} />
                <XAxis dataKey="name" tick={{ fill:v.textMuted, fontSize:11, fontFamily:"Outfit" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill:v.textMuted, fontSize:11, fontFamily:"Outfit" }} axisLine={false} tickLine={false} tickFormatter={fmtShort} />
                <Tooltip contentStyle={ttStyle} formatter={(val) => [fmt(val)]} />
                <Legend wrapperStyle={{ fontFamily:"Outfit", fontSize:11, color:v.textSecondary }} />
                <Bar dataKey="Saved"     fill={v.green}  radius={[4,4,0,0]} />
                <Bar dataKey="Remaining" fill={v.border} radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card v={v} hover={false}>
            <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary, marginBottom:20 }}>Goals</div>
            {savingsGoals.map((g) => {
              const pct = Math.min(100, (g.saved / g.target) * 100);
              return (
                <div key={g.id} style={{ marginBottom:22 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                    <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                      <span style={{ fontSize:22 }}>{g.icon}</span>
                      <div>
                        <div style={{ fontSize:13.5, fontWeight:600, color:v.textPrimary }}>{g.name}</div>
                        <div style={{ fontSize:11, color:v.textMuted }}>{fmt(g.saved)} / {fmt(g.target)}</div>
                      </div>
                    </div>
                    <div style={{ fontSize:14, fontWeight:700, color:g.color }}>{Math.round(pct)}%</div>
                  </div>
                  <ProgressBar value={g.saved} max={g.target} color={g.color} height={8} />
                  <div style={{ display:"flex", gap:6, marginTop:8, alignItems:"center" }}>
                    <input type="number" placeholder="Amount"
                      value={customAmt[g.id]||""} onChange={(e) => setCustomAmt((p) => ({ ...p, [g.id]: e.target.value }))}
                      style={{ width:80, padding:"4px 8px", border:`1px solid ${v.border}`, borderRadius:6,
                        background:v.bg, color:v.textPrimary, fontFamily:"Outfit", fontSize:12, outline:"none" }} />
                    <Button onClick={() => {
                      const amt = parseFloat(customAmt[g.id]||100);
                      if (!amt||amt<=0) { toast("Enter a valid amount","error"); return; }
                      onDeposit(g.id, amt);
                      setCustomAmt((p) => ({ ...p, [g.id]:"" }));
                      toast(`+${fmt(amt)} added to "${g.name}" ✓`);
                    }} v={v} size="sm" style={{ background:v.greenLight, color:v.green, border:"none" }}>
                      + Deposit
                    </Button>
                    <Button onClick={() => { onDelete(g.id); toast("Goal removed","info"); }}
                      v={v} size="sm" style={{ background:v.redLight, color:v.red, border:"none" }}>✕</Button>
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)} title="New Savings Goal" v={v}>
        <Input label="Goal Name"           value={form.name}   onChange={setField("name")}   placeholder="e.g. Europe Trip" v={v} />
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          <Input label="Target ($)" value={form.target} onChange={setField("target")} type="number" placeholder="5000" v={v} />
          <Input label="Saved so far ($)" value={form.saved} onChange={setField("saved")} type="number" placeholder="0" v={v} />
        </div>
        <div style={{ marginBottom:20 }}>
          <label style={{ display:"block", fontSize:11, fontWeight:600, letterSpacing:"0.7px",
            textTransform:"uppercase", color:v.textMuted, marginBottom:10 }}>Icon</label>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {GOAL_ICONS.map((ic) => (
              <button key={ic} onClick={setField("icon")(ic)} style={{
                fontSize:22, padding:"4px 8px", cursor:"pointer", borderRadius:8,
                background: form.icon===ic ? v.accentLight : "transparent",
                border:`2px solid ${form.icon===ic ? v.accent : "transparent"}`,
              }}>{ic}</button>
            ))}
          </div>
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
          <Button onClick={() => setShowModal(false)} variant="outline" v={v}>Cancel</Button>
          <Button onClick={handleAdd} v={v}>Add Goal</Button>
        </div>
      </Modal>
    </div>
  );
}
