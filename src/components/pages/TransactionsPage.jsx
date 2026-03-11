// src/components/pages/TransactionsPage.jsx
import { useState } from "react";
import { Card, Modal, Input, Select, Button, TypeToggle, EmptyState, useToast } from "../ui";
import { today, CAT_ICONS, CATEGORIES } from "../../utils/formatters";

const EMPTY_FORM = { name:"", category:"Food & Dining", amount:"", date:today(), type:"expense" };

export default function TransactionsPage({ transactions, onAdd, onUpdate, onDelete, v, fmt }) {
  const [showModal, setShowModal]   = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm]             = useState(EMPTY_FORM);
  const [filter, setFilter]         = useState("all");
  const [search, setSearch]         = useState("");
  const [sortBy, setSortBy]         = useState("date");
  const toast = useToast();

  const openAdd  = () => { setEditTarget(null); setForm(EMPTY_FORM); setShowModal(true); };
  const openEdit = (tx) => { setEditTarget(tx); setForm({ ...tx, amount:String(tx.amount) }); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditTarget(null); };
  const setField = (key) => (val) => setForm((p) => ({ ...p, [key]: val }));

  const handleSave = () => {
    if (!form.name.trim()) { toast("Description is required.", "error"); return; }
    if (!form.amount || parseFloat(form.amount) <= 0) { toast("Enter a valid amount.", "error"); return; }
    const tx = { ...form, amount: parseFloat(form.amount), icon: CAT_ICONS[form.category] || "📦",
      ...(editTarget ? { id: editTarget.id } : {}) };
    if (editTarget) { onUpdate(tx); toast("Transaction updated ✓"); }
    else            { onAdd(tx);    toast("Transaction added ✓");   }
    closeModal();
  };

  const filtered = transactions
    .filter((t) => filter === "all" || t.type === filter)
    .filter((t) => t.name.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) =>
      sortBy === "date"   ? new Date(b.date) - new Date(a.date) :
      sortBy === "amount" ? b.amount - a.amount :
                            a.name.localeCompare(b.name)
    );

  return (
    <div style={{ animation:"fadeIn 0.3s ease" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <div style={{ fontFamily:"Lora,serif", fontSize:26, color:v.textPrimary }}>Transactions</div>
          <div style={{ color:v.textMuted, fontSize:13, marginTop:3 }}>{transactions.length} total records</div>
        </div>
        <Button onClick={openAdd} v={v}>+ Add Transaction</Button>
      </div>

      <Card v={v} hover={false} style={{ marginBottom:16, padding:"14px 20px" }}>
        <div style={{ display:"flex", gap:10, alignItems:"center", flexWrap:"wrap" }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍  Search…"
            style={{ flex:1, minWidth:180, padding:"8px 14px", border:`1px solid ${v.border}`, borderRadius:10,
              background:v.bg, color:v.textPrimary, fontFamily:"Outfit,sans-serif", fontSize:13.5, outline:"none" }} />
          {["all","income","expense"].map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding:"8px 16px", borderRadius:8, border:"none", cursor:"pointer",
              fontFamily:"Outfit,sans-serif", fontSize:13, fontWeight:500, textTransform:"capitalize",
              background: filter===f ? v.accent : v.accentLight,
              color:       filter===f ? "#fff"   : v.textSecondary,
            }}>
              {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{
            padding:"8px 12px", border:`1px solid ${v.border}`, borderRadius:10,
            background:v.bg, color:v.textPrimary, fontFamily:"Outfit,sans-serif", fontSize:13, outline:"none", cursor:"pointer",
          }}>
            <option value="date">Sort: Date</option>
            <option value="amount">Sort: Amount</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>
      </Card>

      <Card v={v} hover={false}>
        {filtered.length === 0 ? (
          <EmptyState icon="📭" title="No transactions found"
            subtitle={transactions.length === 0 ? "Add your first transaction." : "Try adjusting your filter."}
            v={v} action={transactions.length === 0 && <Button onClick={openAdd} v={v} size="sm">Add</Button>} />
        ) : (
          filtered.map((t, i) => (
            <div key={t.id} style={{
              display:"flex", alignItems:"center", gap:14, padding:"12px 0",
              borderBottom: i < filtered.length-1 ? `1px solid ${v.border}` : "none",
            }}>
              <div style={{ width:40, height:40, borderRadius:11, flexShrink:0,
                background: t.type==="income" ? v.greenLight : v.accentLight,
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>
                {t.icon}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:500, color:v.textPrimary }}>{t.name}</div>
                <div style={{ fontSize:11.5, color:v.textMuted, marginTop:2 }}>{t.category} · {t.date}</div>
              </div>
              <div style={{ textAlign:"right", marginRight:12 }}>
                <div style={{ fontSize:15, fontWeight:700, color: t.type==="income" ? v.green : v.textPrimary }}>
                  {t.type==="income" ? "+" : "−"}{fmt(t.amount)}
                </div>
                <div style={{ fontSize:11, color: t.type==="income" ? v.green : v.red, marginTop:2, fontWeight:500, textTransform:"capitalize" }}>
                  {t.type}
                </div>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                <Button onClick={() => openEdit(t)} variant="ghost" size="sm" v={v} style={{ background:v.blueLight, color:v.blue }}>Edit</Button>
                <Button onClick={() => { onDelete(t.id); toast("Deleted","info"); }} variant="ghost" size="sm" v={v} style={{ background:v.redLight, color:v.red }}>Del</Button>
              </div>
            </div>
          ))
        )}
      </Card>

      <Modal open={showModal} onClose={closeModal} title={editTarget ? "Edit Transaction" : "Add Transaction"} v={v}>
        <TypeToggle value={form.type} onChange={setField("type")} v={v} />
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          <Input label="Amount (USD)" value={form.amount} onChange={setField("amount")} type="number" placeholder="0.00" v={v} />
          <Input label="Date"         value={form.date}   onChange={setField("date")}   type="date"   v={v} />
        </div>
        <Input label="Description" value={form.name} onChange={setField("name")} placeholder="e.g. Netflix" v={v} />
        <Select label="Category" value={form.category} onChange={setField("category")} options={CATEGORIES} v={v} />
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:8 }}>
          <Button onClick={closeModal} variant="outline" v={v}>Cancel</Button>
          <Button onClick={handleSave} v={v}>{editTarget ? "Save Changes" : "Add"}</Button>
        </div>
      </Modal>
    </div>
  );
}
