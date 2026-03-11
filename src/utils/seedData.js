// src/utils/seedData.js
// This data is ONLY loaded when a user signs in (not registers).
// New accounts always start with empty arrays.

export const SEED_TRANSACTIONS = [
  { id: 1,  name: "Salary Deposit",    category: "Income",       amount: 5200,   date: "2026-03-01", type: "income",  icon: "💼" },
  { id: 2,  name: "Whole Foods",       category: "Food & Dining",amount: 127.40, date: "2026-03-03", type: "expense", icon: "🍔" },
  { id: 3,  name: "Spotify Premium",   category: "Entertainment",amount: 9.99,   date: "2026-03-04", type: "expense", icon: "🎬" },
  { id: 4,  name: "Shell Gas Station", category: "Transport",    amount: 62.00,  date: "2026-03-05", type: "expense", icon: "🚗" },
  { id: 5,  name: "Freelance Payment", category: "Income",       amount: 850,    date: "2026-03-07", type: "income",  icon: "💻" },
  { id: 6,  name: "Amazon Order",      category: "Shopping",     amount: 89.99,  date: "2026-03-08", type: "expense", icon: "🛍" },
  { id: 7,  name: "Gym Membership",    category: "Health",       amount: 45.00,  date: "2026-03-09", type: "expense", icon: "💪" },
  { id: 8,  name: "Netflix",           category: "Entertainment",amount: 15.99,  date: "2026-03-10", type: "expense", icon: "🎬" },
  { id: 9,  name: "Restaurant Dinner", category: "Food & Dining",amount: 78.50,  date: "2026-03-10", type: "expense", icon: "🍔" },
  { id: 10, name: "Electricity Bill",  category: "Housing",      amount: 112.00, date: "2026-03-11", type: "expense", icon: "🏠" },
];

export const SEED_BUDGETS = [
  { id: 1, name: "Food & Dining", spent: 205.90, total: 500,  color: "#C8956C" },
  { id: 2, name: "Transport",     spent: 62.00,  total: 200,  color: "#4A8C6A" },
  { id: 3, name: "Entertainment", spent: 25.98,  total: 150,  color: "#4A6C8C" },
  { id: 4, name: "Shopping",      spent: 89.99,  total: 300,  color: "#8C6A9E" },
  { id: 5, name: "Health",        spent: 45.00,  total: 150,  color: "#C05A7A" },
  { id: 6, name: "Housing",       spent: 112.00, total: 1200, color: "#6A8C7A" },
];

export const SEED_SAVINGS_GOALS = [
  { id: 1, name: "Emergency Fund",  target: 10000, saved: 6200, color: "#4A8C6A", icon: "🛡" },
  { id: 2, name: "Vacation to Bali",target: 3000,  saved: 1400, color: "#4A6C8C", icon: "✈" },
  { id: 3, name: "New Laptop",      target: 2000,  saved: 750,  color: "#8C6A9E", icon: "💻" },
];

export const CASHFLOW_6M = [
  { month: "Oct", income: 5400, expenses: 3200 },
  { month: "Nov", income: 5700, expenses: 3600 },
  { month: "Dec", income: 6100, expenses: 4100 },
  { month: "Jan", income: 5900, expenses: 3500 },
  { month: "Feb", income: 6000, expenses: 3640 },
  { month: "Mar", income: 6050, expenses: 540  },
];

export const CASHFLOW_1Y = [
  { month: "Apr'25", income: 5000, expenses: 3000 },
  { month: "May",    income: 5200, expenses: 3100 },
  { month: "Jun",    income: 5300, expenses: 3200 },
  { month: "Jul",    income: 5500, expenses: 3300 },
  { month: "Aug",    income: 5600, expenses: 3200 },
  { month: "Sep",    income: 5400, expenses: 3100 },
  { month: "Oct",    income: 5400, expenses: 3200 },
  { month: "Nov",    income: 5700, expenses: 3600 },
  { month: "Dec",    income: 6100, expenses: 4100 },
  { month: "Jan'26", income: 5900, expenses: 3500 },
  { month: "Feb",    income: 6000, expenses: 3640 },
  { month: "Mar",    income: 6050, expenses: 540  },
];
