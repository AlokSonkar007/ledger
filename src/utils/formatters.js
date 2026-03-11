// src/utils/formatters.js

export const fmt = (n) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

export const fmtShort = (n) => {
  if (Math.abs(n) >= 1000) return "$" + (n / 1000).toFixed(1) + "k";
  return "$" + Math.abs(n).toFixed(0);
};

export const today = () => new Date().toISOString().split("T")[0];

export const CAT_ICONS = {
  "Food & Dining": "🍔",
  Transport:       "🚗",
  Housing:         "🏠",
  Entertainment:   "🎬",
  Shopping:        "🛍",
  Health:          "💊",
  Income:          "💼",
  Other:           "📦",
};

export const CATEGORIES = Object.keys(CAT_ICONS);

export const BUDGET_COLORS = [
  "#C8956C","#4A8C6A","#4A6C8C","#8C6A9E",
  "#C05A7A","#6A8C7A","#8C7A4A","#4A8C8C",
];
