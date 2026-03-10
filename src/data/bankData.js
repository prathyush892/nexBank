// ============================================
// NEXBANK — Mock Financial Data
// ============================================

export const user = {
  name: 'Prathyush Prathipati',
  firstName: 'Prathyush',
  email: 'prathyush@nexbank.io',
  avatar: 'PP',
  tier: 'Platinum',
  memberSince: '2021',
};

export const accounts = [
  {
    id: 'chk001',
    type: 'Checking',
    number: '**** 4821',
    balance: 24835.62,
    currency: 'CAD',
    color: ['#34d399', '#059669'],
    change: +2.4,
  },
  {
    id: 'sav001',
    type: 'Savings',
    number: '**** 7293',
    balance: 68420.00,
    currency: 'CAD',
    color: ['#60a5fa', '#2563eb'],
    change: +5.1,
  },
  {
    id: 'inv001',
    type: 'Investment',
    number: '**** 1047',
    balance: 142680.90,
    currency: 'CAD',
    color: ['#fbbf24', '#d97706'],
    change: -1.2,
  },
];

export const cards = [
  {
    id: 'c1',
    name: 'NexBank Platinum',
    number: '4821 **** **** 9034',
    expiry: '09/27',
    cvv: '***',
    limit: 25000,
    used: 8430.50,
    color: 'linear-gradient(135deg, #1a2235 0%, #0e1420 50%, #1a2235 100%)',
    accent: '#34d399',
    type: 'VISA',
  },
  {
    id: 'c2',
    name: 'NexBank Blue',
    number: '5293 **** **** 1872',
    expiry: '03/26',
    cvv: '***',
    limit: 15000,
    used: 3210.25,
    color: 'linear-gradient(135deg, #0d1b35 0%, #0a1628 50%, #0d1b35 100%)',
    accent: '#60a5fa',
    type: 'Mastercard',
  },
];

// Portfolio chart data (12 months)
export const portfolioHistory = [
  { month: 'Jan', value: 210000, profit: 4200 },
  { month: 'Feb', value: 198000, profit: -12000 },
  { month: 'Mar', value: 225000, profit: 27000 },
  { month: 'Apr', value: 218000, profit: -7000 },
  { month: 'May', value: 242000, profit: 24000 },
  { month: 'Jun', value: 235000, profit: -7000 },
  { month: 'Jul', value: 258000, profit: 23000 },
  { month: 'Aug', value: 271000, profit: 13000 },
  { month: 'Sep', value: 263000, profit: -8000 },
  { month: 'Oct', value: 285000, profit: 22000 },
  { month: 'Nov', value: 279000, profit: -6000 },
  { month: 'Dec', value: 295936, profit: 16936 },
];

// Spending by category
export const spendingData = [
  { name: 'Housing',     value: 2200, color: '#34d399' },
  { name: 'Food',        value: 840,  color: '#60a5fa' },
  { name: 'Transport',   value: 380,  color: '#fbbf24' },
  { name: 'Shopping',    value: 620,  color: '#f87171' },
  { name: 'Health',      value: 290,  color: '#a78bfa' },
  { name: 'Other',       value: 410,  color: '#fb923c' },
];

// Weekly cash flow
export const cashFlow = [
  { day: 'Mon', income: 0,    expense: 420 },
  { day: 'Tue', income: 3200, expense: 180 },
  { day: 'Wed', income: 0,    expense: 640 },
  { day: 'Thu', income: 0,    expense: 290 },
  { day: 'Fri', income: 1800, expense: 890 },
  { day: 'Sat', income: 0,    expense: 1240 },
  { day: 'Sun', income: 0,    expense: 380 },
];

// Recent transactions
export const transactions = [
  { id: 't1',  date: '2024-12-15', merchant: 'Apple Store',        category: 'Shopping',   amount: -1299.00, icon: '🍎', status: 'completed' },
  { id: 't2',  date: '2024-12-15', merchant: 'Salary Deposit',     category: 'Income',     amount: +8500.00, icon: '💼', status: 'completed' },
  { id: 't3',  date: '2024-12-14', merchant: 'Whole Foods Market', category: 'Food',       amount: -187.43,  icon: '🛒', status: 'completed' },
  { id: 't4',  date: '2024-12-14', merchant: 'Netflix',            category: 'Streaming',  amount: -22.99,   icon: '🎬', status: 'completed' },
  { id: 't5',  date: '2024-12-13', merchant: 'TD Mortgage',        category: 'Housing',    amount: -2200.00, icon: '🏠', status: 'completed' },
  { id: 't6',  date: '2024-12-13', merchant: 'Freelance Project',  category: 'Income',     amount: +3200.00, icon: '💻', status: 'completed' },
  { id: 't7',  date: '2024-12-12', merchant: 'Uber',               category: 'Transport',  amount: -24.80,   icon: '🚗', status: 'completed' },
  { id: 't8',  date: '2024-12-12', merchant: 'Shopify Dividends',  category: 'Investment', amount: +410.50,  icon: '📈', status: 'completed' },
  { id: 't9',  date: '2024-12-11', merchant: 'Starbucks',          category: 'Food',       amount: -8.75,    icon: '☕', status: 'completed' },
  { id: 't10', date: '2024-12-11', merchant: 'Amazon',             category: 'Shopping',   amount: -156.32,  icon: '📦', status: 'completed' },
  { id: 't11', date: '2024-12-10', merchant: 'CIBC Transfer',      category: 'Transfer',   amount: -500.00,  icon: '🔄', status: 'completed' },
  { id: 't12', date: '2024-12-10', merchant: 'Goodlife Fitness',   category: 'Health',     amount: -55.00,   icon: '💪', status: 'completed' },
];

// Investments
export const investments = [
  { ticker: 'SHOP', name: 'Shopify Inc.',    shares: 42,   price: 892.40, change: +3.2,  value: 37480.80,  color: '#34d399' },
  { ticker: 'RY',   name: 'Royal Bank',      shares: 180,  price: 134.20, change: +0.8,  value: 24156.00,  color: '#60a5fa' },
  { ticker: 'AAPL', name: 'Apple Inc.',       shares: 65,   price: 228.60, change: -0.4,  value: 14859.00,  color: '#a78bfa' },
  { ticker: 'CNR',  name: 'CN Rail',          shares: 210,  price: 162.80, change: +1.1,  value: 34188.00,  color: '#fbbf24' },
  { ticker: 'BTC',  name: 'Bitcoin',          shares: 0.82, price: 89200,  change: -2.1,  value: 73144.00,  color: '#fb923c' },
];

// Market ticker
export const marketTicker = [
  { symbol: 'S&P 500', value: '5,893.62', change: '+0.42%', up: true },
  { symbol: 'TSX',     value: '25,132.40', change: '+0.18%', up: true },
  { symbol: 'BTC',     value: '$89,204',  change: '-2.14%', up: false },
  { symbol: 'CAD/USD', value: '0.7312',   change: '+0.05%', up: true },
  { symbol: 'GOLD',    value: '$2,648',   change: '+0.31%', up: true },
  { symbol: 'OIL WTI', value: '$71.82',   change: '-0.87%', up: false },
  { symbol: 'SHOP',    value: '$892.40',  change: '+3.21%', up: true },
  { symbol: 'AAPL',    value: '$228.60',  change: '-0.43%', up: false },
];

export const summaryStats = [
  { label: 'Total Balance',   value: '$295,936',  sub: '+$16,936 this month',   trend: 'up',   icon: '◈' },
  { label: 'Monthly Income',  value: '$12,110',   sub: '+18% vs last month',    trend: 'up',   icon: '↑' },
  { label: 'Monthly Spend',   value: '$5,740',    sub: '-8% vs last month',     trend: 'down', icon: '↓' },
  { label: 'Savings Rate',    value: '52.6%',     sub: 'Excellent',             trend: 'up',   icon: '◉' },
];
