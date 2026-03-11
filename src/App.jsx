// src/App.jsx
import { useState } from "react";
import { getThemeVars }    from "./context/ThemeContext";
import { ToastProvider }   from "./components/ui";
import Sidebar             from "./components/layout/Sidebar";
import LoginPage           from "./components/pages/LoginPage";
import DashboardPage       from "./components/pages/DashboardPage";
import TransactionsPage    from "./components/pages/TransactionsPage";
import BudgetPage          from "./components/pages/BudgetPage";
import SavingsPage         from "./components/pages/SavingsPage";
import MarketsPage         from "./components/pages/MarketsPage";
import SettingsPage        from "./components/pages/SettingsPage";
import useFinance          from "./hooks/useFinance";
import useCurrency         from "./hooks/useCurrency";

if (typeof document !== "undefined") {
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=Lora:wght@400;500;600;700&family=Outfit:wght@300;400;500;600&display=swap";
  if (!document.querySelector("link[href*='Lora']")) document.head.appendChild(l);
}

const GLOBAL_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  @keyframes fadeIn       { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
  @keyframes slideInRight { from { opacity:0; transform:translateX(60px); } to { opacity:1; transform:translateX(0); } }
  @keyframes spin         { to { transform:rotate(360deg); } }
  ::-webkit-scrollbar       { width:4px; }
  ::-webkit-scrollbar-thumb { background:#ccc; border-radius:4px; }
  select option { background: #1C1A17; }
`;

const PAGE_TITLES = {
  dashboard: "Overview", transactions: "Transactions",
  budget: "Budget", savings: "Savings",
  market: "Markets", settings: "Settings",
};

export default function App() {
  const [dark,         setDark]        = useState(false);
  const [user,         setUser]        = useState(null);
  const [page,         setPage]        = useState("dashboard");
  const [isNewAccount, setIsNewAccount] = useState(false);

  const v        = getThemeVars(dark);
  const finance  = useFinance(isNewAccount);
  const currency = useCurrency();   // ← global currency state + fmt()

  const handleLogin = (userData) => {
    setIsNewAccount(userData.isNew);
    setUser(userData);
    setPage("dashboard");
  };

  const handleLogout = () => { setUser(null); setPage("dashboard"); };

  // Shared props passed to every page that shows money
  const currencyProps = {
    fmt:      currency.fmt,
    fmtShort: currency.fmtShort,
    currency: currency.currency,
  };

  return (
    <ToastProvider>
      <style>{GLOBAL_CSS}</style>
      <div style={{ fontFamily:"Outfit,sans-serif", background:v.bg, color:v.textPrimary, minHeight:"100vh", transition:"background 0.3s" }}>

        {!user ? (
          <LoginPage onLogin={handleLogin} v={v} />
        ) : (
          <div style={{ display:"flex" }}>
            <Sidebar
              page={page} setPage={setPage}
              user={user} onLogout={handleLogout}
              dark={dark} toggleDark={() => setDark((d) => !d)}
              v={v}
            />

            <main style={{ marginLeft:230, flex:1, padding:"32px 36px", minHeight:"100vh" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:32 }}>
                <div>
                  {page === "dashboard" && (
                    <p style={{ color:v.textMuted, fontSize:13, marginBottom:4 }}>
                      Good morning, {user.name.split(" ")[0]} ☀️
                    </p>
                  )}
                  <h2 style={{ fontFamily:"Lora,serif", fontSize:28, color:v.textPrimary, letterSpacing:"-0.5px" }}>
                    {PAGE_TITLES[page]}
                  </h2>
                </div>
                {/* Currency badge */}
                <div style={{ fontSize:12, color:v.textMuted, background:v.accentLight,
                  padding:"5px 12px", borderRadius:20, border:`1px solid ${v.border}` }}>
                  {currency.ratesLoaded ? `💱 ${currency.currency}` : "Loading rates…"}
                </div>
              </div>

              {page === "dashboard" && (
                <DashboardPage
                  stats={finance.stats} transactions={finance.transactions}
                  budgets={finance.budgets} v={v} dark={dark}
                  onAddTx={() => setPage("transactions")}
                  {...currencyProps}
                />
              )}
              {page === "transactions" && (
                <TransactionsPage
                  transactions={finance.transactions}
                  onAdd={finance.addTransaction}
                  onUpdate={finance.updateTransaction}
                  onDelete={finance.deleteTransaction}
                  v={v} {...currencyProps}
                />
              )}
              {page === "budget" && (
                <BudgetPage
                  budgets={finance.budgets}
                  onAdd={finance.addBudget}
                  onUpdate={finance.updateBudget}
                  onDelete={finance.deleteBudget}
                  v={v} {...currencyProps}
                />
              )}
              {page === "savings" && (
                <SavingsPage
                  savingsGoals={finance.savingsGoals} stats={finance.stats}
                  onAdd={finance.addGoal} onDelete={finance.deleteGoal}
                  onDeposit={finance.depositToGoal}
                  v={v} dark={dark} {...currencyProps}
                />
              )}
              {page === "market" && (
                <MarketsPage v={v} dark={dark} />
              )}
              {page === "settings" && (
                <SettingsPage
                  user={user}
                  onUpdateUser={(u) => setUser((p) => ({ ...p, ...u }))}
                  dark={dark} toggleDark={() => setDark((d) => !d)}
                  currency={currency.currency}
                  onCurrencyChange={currency.setCurrency}
                  ratesLoaded={currency.ratesLoaded}
                  v={v}
                />
              )}
            {/* ── Footer ── */}
              <footer style={{
                marginTop:60, paddingTop:20,
                borderTop:`1px solid ${v.border}`,
                display:"flex", alignItems:"center", justifyContent:"center", gap:8,
              }}>
                <span style={{ fontSize:12, color:v.textMuted, fontFamily:"Outfit,sans-serif" }}>
                  crafted with
                </span>
                <span style={{ fontSize:13, color:v.accent }}>♥</span>
                <span style={{ fontSize:12, color:v.textMuted, fontFamily:"Outfit,sans-serif" }}>
                  by
                </span>
                <span style={{
                  fontSize:12, fontFamily:"Lora,serif", fontWeight:600,
                  color:v.textSecondary, letterSpacing:"0.3px",
                }}>
                  Alok Sonkar
                </span>
              </footer>
            </main>
          </div>
        )}
      </div>
    </ToastProvider>
  );
}
