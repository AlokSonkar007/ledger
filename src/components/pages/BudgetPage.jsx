// src/components/pages/BudgetPage.jsx
import { useState } from "react";
import { Card, Modal, Input, Button, EmptyState, ProgressBar, StatCard, useToast } from "../ui";
import { BUDGET_COLORS } from "../../utils/formatters";

const EMPTY = { name:"", total:"", color:"#C8956C" };

export default function BudgetPage({ budgets, onAdd, onUpdate, onDelete, v, fmt }) {
  const [showModal, setShowModal]   = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm]             = useState(EMPTY);
  const toast = useToast();

  const openAdd  = () => { setEditTarget(null); setForm(EMPTY); setShowModal(true); };
  const openEdit = (b) => { setEditTarget(b); setForm({ name:b.name, total:String(b.total), color:b.color }); setShowModal(true); };
  const close    = () => { setShowModal(false); setEditTarget(null); };
  const setField = (k) => (val) => setForm((p) => ({ ...p, [k]: val }));

  const handleSave = () => {
    if (!form.name.trim() || !form.total || parseFloat(form.total) <= 0) { toast("Enter name and amount.", "error"); return; }
    const b = { ...form, total: parseFloat(form.total) };
    if (editTarget) { onUpdate({ ...editTarget, ...b }); toast("Budget updated ✓"); }
    else            { onAdd(b);                          toast("Budget added ✓");   }
    close();
  };

  const totalBudgeted = budgets.reduce((a, b) => a + b.total, 0);
  const totalSpent    = budgets.reduce((a, b) => a + b.spent, 0);

  return (
    <div style={{ animation:"fadeIn 0.3s ease" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <div style={{ fontFamily:"Lora,serif", fontSize:26, color:v.textPrimary }}>Budget</div>
          <div style={{ color:v.textMuted, fontSize:13, marginTop:3 }}>Track your spending limits</div>
        </div>
        <Button onClick={openAdd} v={v}>+ New Budget</Button>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:24 }}>
        <StatCard label="Total Budgeted" value={fmt(totalBudgeted)}            sub="Across all categories" subColor={v.blue}  icon="🗓" iconBg={v.blueLight}  v={v} />
        <StatCard label="Total Spent"    value={fmt(totalSpent)}               sub="This month"            subColor={v.red}   icon="💳" iconBg={v.redLight}   v={v} />
        <StatCard label="Remaining"      value={fmt(totalBudgeted-totalSpent)} sub="Still available"       subColor={v.green} icon="✅" iconBg={v.greenLight} v={v} />
      </div>

      {budgets.length === 0 ? (
        <Card v={v}><EmptyState icon="📊" title="No budgets yet" subtitle="Add your first budget category." v={v}
          action={<Button onClick={openAdd} v={v} size="sm">Add Budget</Button>} /></Card>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
          {budgets.map((b) => {
            const pct  = Math.min(100, (b.spent / b.total) * 100);
            const over = b.spent >= b.total;
            return (
              <Card key={b.id} v={v}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
                  <div>
                    <div style={{ fontSize:15, fontWeight:600, color:v.textPrimary }}>{b.name}</div>
                    <div style={{ fontSize:12, color:v.textMuted, marginTop:2 }}>{fmt(b.spent)} spent of {fmt(b.total)}</div>
                  </div>
                  <div style={{ display:"flex", gap:6 }}>
                    <Button onClick={() => openEdit(b)} variant="ghost" size="sm" v={v} style={{ background:v.blueLight, color:v.blue }}>Edit</Button>
                    <Button onClick={() => { onDelete(b.id); toast("Removed","info"); }} variant="ghost" size="sm" v={v} style={{ background:v.redLight, color:v.red }}>Del</Button>
                  </div>
                </div>
                <ProgressBar value={b.spent} max={b.total} color={over ? v.red : b.color} height={10} />
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:v.textMuted, marginTop:8 }}>
                  <span style={{ color: over ? v.red : v.green, fontWeight:600 }}>{Math.round(pct)}% used</span>
                  <span>{fmt(b.total - b.spent)} remaining</span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={showModal} onClose={close} title={editTarget ? "Edit Budget" : "New Budget"} v={v}>
        <Input label="Category Name"     value={form.name}  onChange={setField("name")}  placeholder="e.g. Food & Dining" v={v} />
        <Input label="Monthly Limit ($)" value={form.total} onChange={setField("total")} type="number" placeholder="500" v={v} />
        <div style={{ marginBottom:20 }}>
          <label style={{ display:"block", fontSize:11, fontWeight:600, letterSpacing:"0.7px",
            textTransform:"uppercase", color:v.textMuted, marginBottom:10 }}>Colour</label>
          <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
            {BUDGET_COLORS.map((c) => (
              <div key={c} onClick={setField("color")(c)} style={{
                width:30, height:30, borderRadius:"50%", background:c, cursor:"pointer",
                border:`3px solid ${form.color===c ? v.textPrimary : "transparent"}`,
              }} />
            ))}
          </div>
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
          <Button onClick={close} variant="outline" v={v}>Cancel</Button>
          <Button onClick={handleSave} v={v}>{editTarget ? "Save" : "Add Budget"}</Button>
        </div>
      </Modal>
    </div>
  );
}
