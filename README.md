# Ledger — Personal Finance Tracker

A clean, full-featured personal finance tracker built with **React** and **Vite**. Track transactions, set budgets, manage savings goals, and monitor live market data — all in one place.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-2-22B5BF?style=flat)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

---

## Features

- **Dashboard** — overview of balance, income, expenses, and net savings with live charts
- **Transactions** — add, edit, delete, search, filter, and sort all transactions
- **Budget Tracker** — set monthly spending limits per category with progress bars
- **Savings Goals** — create goals, deposit funds, and track progress visually
- **Live Markets** — real-time crypto prices, forex rates, and BTC 24h chart via free APIs
- **Multi-currency** — switch between USD, EUR, GBP, INR, JPY, CAD, AUD — all amounts convert instantly
- **Light / Dark mode** — toggle from the sidebar or Settings page
- **Auth flow** — register (empty slate) or sign in (loads demo data)
- **Fully component-based** — clean, modular React project structure

---

## Screenshots

> Dashboard (Light) · Transactions · Markets · Settings

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build tool | Vite |
| Charts | Recharts |
| Styling | CSS-in-JS (inline styles + CSS variables) |
| Fonts | Google Fonts — Lora + Outfit |
| APIs | CoinGecko, ExchangeRate-API, CoinCap |
| CORS Proxy | allorigins.win / corsproxy.io (fallback chain) |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/ledger.git
cd ledger

# 2. Install dependencies
npm install

# 3. Install Recharts
npm install recharts

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

Output is in the `dist/` folder — ready to deploy to Netlify, Vercel, or GitHub Pages.

---

## Project Structure

```
src/
├── App.jsx                          # Root — routing, auth gate, global state
├── main.jsx                         # Vite entry point
│
├── context/
│   ├── ThemeContext.js              # Light/dark theme variables
│   └── AuthContext.js               # Auth helpers
│
├── hooks/
│   ├── useFinance.js                # All transaction/budget/savings state + CRUD
│   ├── useMarkets.js                # Fetches and manages live market data
│   └── useCurrency.js               # Currency selection + live conversion rates
│
├── services/
│   └── marketApi.js                 # All 3 API calls with CORS proxy fallback chain
│
├── utils/
│   ├── formatters.js                # fmt(), fmtShort(), today(), CAT_ICONS
│   └── seedData.js                  # Demo data (only loaded on sign-in, not register)
│
└── components/
    ├── ui/
    │   └── index.jsx                # Reusable UI — Card, Button, Input, Modal, Toast…
    ├── layout/
    │   └── Sidebar.jsx              # Navigation sidebar
    ├── charts/
    │   ├── CashFlowChart.jsx        # Income vs expenses area chart
    │   ├── SpendingChart.jsx        # Spending by category donut chart
    │   └── BtcChart.jsx             # BTC 24h price area chart
    └── pages/
        ├── LoginPage.jsx
        ├── DashboardPage.jsx
        ├── TransactionsPage.jsx
        ├── BudgetPage.jsx
        ├── SavingsPage.jsx
        ├── MarketsPage.jsx
        └── SettingsPage.jsx
```

---

## Live APIs

All three APIs are **free** and require **no API key**.

| API | Provider | What it returns |
|---|---|---|
| Crypto prices | [CoinGecko](https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,cardano,dogecoin,ripple&order=market_cap_desc&sparkline=false) | Live prices, 24h change, market cap for BTC, ETH, SOL, ADA, DOGE, XRP |
| Forex rates | [ExchangeRate-API](https://api.exchangerate-api.com/v4/latest/USD) | Live USD exchange rates for all major currencies |
| BTC price history | [CoinCap](https://api.coincap.io/v2/assets/bitcoin) | Hourly BTC price data for the past 24 hours |

Requests are routed through a CORS proxy fallback chain:
1. `allorigins.win`
2. `corsproxy.io`
3. `proxy.cors.sh`

If one proxy is unavailable, the next is tried automatically.

---

## Usage Notes

- **Registering** creates a completely empty account — no pre-filled data
- **Signing in** with any existing email loads demo data so you can explore all features immediately
- All amounts are stored internally in **USD**. Changing the currency in Settings converts everything instantly using live rates
- If live rates fail to load, approximate fallback rates are used so the app never breaks

---

## Deployment

### Netlify

```bash
npm run build
# Drag and drop the dist/ folder at netlify.com/drop
```

### Vercel

```bash
npm install -g vercel
vercel
```

### GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://your-username.github.io/ledger",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

Then:
```bash
npm run deploy
```

---

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -m 'Add my feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Open a Pull Request

---

## License

[MIT](LICENSE)
