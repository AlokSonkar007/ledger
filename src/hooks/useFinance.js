// src/hooks/useFinance.js
import { useState, useMemo } from "react";
import { SEED_TRANSACTIONS, SEED_BUDGETS, SEED_SAVINGS_GOALS } from "../utils/seedData";

export default function useFinance(isNewAccount) {
  // New accounts start completely empty. Returning/demo users get seed data.
  const [transactions,  setTransactions]  = useState(isNewAccount ? [] : SEED_TRANSACTIONS);
  const [budgets,       setBudgets]       = useState(isNewAccount ? [] : SEED_BUDGETS);
  const [savingsGoals,  setSavingsGoals]  = useState(isNewAccount ? [] : SEED_SAVINGS_GOALS);

  const stats = useMemo(() => {
    const income   = transactions.filter((t) => t.type === "income") .reduce((a, t) => a + t.amount, 0);
    const expenses = transactions.filter((t) => t.type === "expense").reduce((a, t) => a + t.amount, 0);
    return { income, expenses, balance: income - expenses, net: income - expenses };
  }, [transactions]);

  // ── Transactions ────────────────────────────────────────────────────────────
  const addTransaction    = (tx) => setTransactions((p) => [...p, { ...tx, id: Date.now() }]);
  const updateTransaction = (tx) => setTransactions((p) => p.map((t) => t.id === tx.id ? tx : t));
  const deleteTransaction = (id) => setTransactions((p) => p.filter((t) => t.id !== id));

  // ── Budgets ─────────────────────────────────────────────────────────────────
  const addBudget    = (b)  => setBudgets((p) => [...p, { ...b, id: Date.now(), spent: 0 }]);
  const updateBudget = (b)  => setBudgets((p) => p.map((x) => x.id === b.id ? b : x));
  const deleteBudget = (id) => setBudgets((p) => p.filter((b) => b.id !== id));

  // ── Savings Goals ───────────────────────────────────────────────────────────
  const addGoal       = (g)   => setSavingsGoals((p) => [...p, { ...g, id: Date.now() }]);
  const deleteGoal    = (id)  => setSavingsGoals((p) => p.filter((g) => g.id !== id));
  const depositToGoal = (id, amount) =>
    setSavingsGoals((p) =>
      p.map((g) => g.id === id ? { ...g, saved: Math.min(g.target, g.saved + amount) } : g)
    );

  return {
    transactions, budgets, savingsGoals, stats,
    addTransaction, updateTransaction, deleteTransaction,
    addBudget, updateBudget, deleteBudget,
    addGoal, deleteGoal, depositToGoal,
  };
}
