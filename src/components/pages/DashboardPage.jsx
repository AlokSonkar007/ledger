// src/components/pages/DashboardPage.jsx
import { Card, StatCard, ProgressBar, EmptyState, Button } from "../ui";
import CashFlowChart from "../charts/CashFlowChart";
import SpendingChart from "../charts/SpendingChart";

export default function DashboardPage({ stats, transactions, budgets, v, dark, onAddTx, fmt, fmtShort, currency }) {
  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  return (
    <div style={{ animation:"fadeIn 0.35s ease" }}>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
        <StatCard label="Total Balance"    value={fmt(stats.balance)}  sub="Net income − expenses" subColor={v.green} icon="💰" iconBg={v.greenLight} v={v} />
        <StatCard label="Monthly Income"   value={fmt(stats.income)}   sub="All income sources"    subColor={v.green} icon="📈" iconBg={v.greenLight} v={v} />
        <StatCard label="Monthly Expenses" value={fmt(stats.expenses)} sub="All spending"          subColor={v.red}   icon="💳" iconBg={v.redLight}   v={v} />
        <StatCard label="Net Savings"      value={fmt(stats.net)}      sub="Income minus expenses" subColor={v.blue}  icon="🎯" iconBg={v.blueLight}  v={v} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.6fr 1fr", gap:16, marginBottom:24 }}>
        <CashFlowChart v={v} dark={dark} fmtShort={fmtShort} currency={currency} />
        <SpendingChart budgets={budgets} v={v} dark={dark} fmt={fmt} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <Card v={v} hover={false}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
            <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary }}>Recent Transactions</div>
            <Button onClick={onAddTx} v={v} size="sm">+ Add</Button>
          </div>
          {recent.length === 0 ? (
            <EmptyState icon="💸" title="No transactions yet" subtitle="Add your first transaction to get started" v={v}
              action={<Button onClick={onAddTx} v={v} size="sm">Add Transaction</Button>} />
          ) : (
            recent.map((t) => (
              <div key={t.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:`1px solid ${v.border}` }}>
                <div style={{ width:36, height:36, borderRadius:10, flexShrink:0,
                  background: t.type==="income" ? v.greenLight : v.accentLight,
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>
                  {t.icon}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13.5, fontWeight:500, color:v.textPrimary }}>{t.name}</div>
                  <div style={{ fontSize:11, color:v.textMuted, marginTop:1 }}>{t.date}</div>
                </div>
                <div style={{ fontSize:14, fontWeight:700, color: t.type==="income" ? v.green : v.textPrimary }}>
                  {t.type==="income" ? "+" : "−"}{fmt(t.amount)}
                </div>
              </div>
            ))
          )}
        </Card>

        <Card v={v} hover={false}>
          <div style={{ fontFamily:"Lora,serif", fontSize:17, color:v.textPrimary, marginBottom:4 }}>Budget Tracker</div>
          <div style={{ fontSize:12, color:v.textMuted, marginBottom:20 }}>This month's limits</div>
          {budgets.length === 0 ? (
            <EmptyState icon="📊" title="No budgets set" subtitle="Go to the Budget page to add spending limits" v={v} />
          ) : (
            budgets.map((b) => (
              <div key={b.id} style={{ marginBottom:18 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:7 }}>
                  <span style={{ fontSize:13.5, fontWeight:500, color:v.textPrimary }}>{b.name}</span>
                  <span style={{ fontSize:12, color:v.textMuted }}>
                    <strong style={{ color:v.textPrimary }}>{fmt(b.spent)}</strong> / {fmt(b.total)}
                  </span>
                </div>
                <ProgressBar value={b.spent} max={b.total} color={b.spent>=b.total ? v.red : b.color} />
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );
}
