# NexBank — Financial Dashboard (React SPA)

A premium, production-grade financial dashboard built with **React 18** + **Recharts**.

---

## 📁 File Structure

```
nexbank/
├── public/
│   └── index.html
├── src/
│   ├── styles/
│   │   └── global.css              ← CSS variables, base styles
│   ├── data/
│   │   └── bankData.js             ← All mock financial data
│   ├── components/
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.jsx
│   │   │   └── Sidebar.module.css
│   │   ├── Header/
│   │   │   ├── Header.jsx          ← Market ticker + search bar
│   │   │   └── Header.module.css
│   │   ├── Dashboard/
│   │   │   ├── Dashboard.jsx       ← Overview with stats + charts
│   │   │   └── Dashboard.module.css
│   │   ├── Transactions/
│   │   │   ├── Transactions.jsx    ← Filterable + searchable table
│   │   │   └── Transactions.module.css
│   │   ├── Cards/
│   │   │   ├── Cards.jsx           ← Credit card UI + spending pie
│   │   │   └── Cards.module.css
│   │   ├── Analytics/
│   │   │   ├── Analytics.jsx       ← KPIs + multi-chart view
│   │   │   ├── Analytics.module.css
│   │   │   ├── Investments.jsx     ← Holdings table + portfolio chart
│   │   │   └── Investments.module.css
│   │   └── Settings/
│   │       ├── Settings.jsx        ← Toggles, preferences, danger zone
│   │       └── Settings.module.css
│   ├── App.js                      ← Page router
│   ├── App.module.css              ← Layout shell
│   └── index.js
├── vercel.json
└── package.json
```

---

## 🚀 Getting Started

```bash
npm install
npm start
# → http://localhost:3000
```

## 🌐 Deploy

```bash
npm run build
vercel --prod
```

---

## ✨ Features

- **6 fully functional pages**: Dashboard, Transactions, Cards, Analytics, Investments, Settings
- **Live market ticker** scrolling in the header
- **Interactive charts**: Area chart (portfolio), Bar chart (cash flow), Pie chart (spending) — all with Recharts
- **Credit card UI** with 3D-style visual, holographic shimmer, spend progress bar
- **Transaction table** with search, category filter, and sort
- **Investments table** with allocation bars and 24h change indicators
- **Settings** with animated toggles
- **Responsive** — mobile sidebar with overlay
- **CSS Modules** — zero class conflicts
- Built by Prathyush Prathipati for portfolio showcase
