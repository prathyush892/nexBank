import React, { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import {
  summaryStats, portfolioHistory, cashFlow,
  transactions, accounts, investments
} from '../../data/bankData';
import styles from './Dashboard.module.css';

const fmt = (n) =>
  new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', minimumFractionDigits: 0 }).format(n);

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className={styles.tooltip}>
        <div className={styles.tooltipLabel}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} className={styles.tooltipRow} style={{ color: p.color }}>
            <span>{p.name}:</span><span>{fmt(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const iconMap = ['◈', '↑', '↓', '◉'];
const iconStyles = ['iconGold', 'iconGreen', 'iconRed', 'iconNavy'];

export default function Dashboard({ onNav }) {
  const [chartPeriod, setChartPeriod] = useState('1Y');
  const recentTxns = transactions.slice(0, 5);

  return (
    <div className={styles.dashboard}>

      {/* Summary Stats */}
      <div className={styles.statsGrid}>
        {summaryStats.map((stat, i) => (
          <div key={stat.label} className={styles.statCard} style={{ animationDelay: `${i * 0.08}s` }}>
            <div className={styles.statTop}>
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={`${styles.statIcon} ${styles[iconStyles[i]]}`}>{iconMap[i]}</div>
            </div>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={`${styles.statSub} ${stat.trend === 'up' ? styles.subGreen : styles.subRed}`}>
              {stat.trend === 'up' ? '▲' : '▼'} {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className={styles.chartsRow}>
        {/* Portfolio chart */}
        <div className={`card ${styles.portfolioCard}`}>
          <div className={styles.cardHeader}>
            <div>
              <div className={styles.cardTitle}>Portfolio Value</div>
              <div className={styles.cardValue}>$295,936 <span className={styles.cardUp}>+6.1%</span></div>
            </div>
            <div className={styles.periodTabs}>
              {['1M','3M','6M','1Y'].map(p => (
                <button key={p} className={`${styles.periodTab} ${chartPeriod === p ? styles.periodActive : ''}`}
                  onClick={() => setChartPeriod(p)}>{p}</button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={portfolioHistory} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c9963a" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#c9963a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(160,140,110,0.12)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#a89880', fontSize: 11, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#a89880', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="value" name="Portfolio" stroke="#c9963a" strokeWidth={2} fill="url(#portfolioGrad)" dot={false} activeDot={{ r: 4, fill: '#c9963a', stroke: '#fff', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cash flow */}
        <div className={`card ${styles.cashCard}`}>
          <div className={styles.cardHeader}>
            <div>
              <div className={styles.cardTitle}>Weekly Cash Flow</div>
              <div className={styles.cardValue}>Dec 9 – 15</div>
            </div>
            <div className={styles.legendRow}>
              <span className={styles.legend}><span style={{background:'#2a7d4f'}} />Income</span>
              <span className={styles.legend}><span style={{background:'#c0392b'}} />Expense</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={cashFlow} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={4}>
              <CartesianGrid stroke="rgba(160,140,110,0.12)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#a89880', fontSize: 11, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#a89880', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income"  name="Income"  fill="#2a7d4f" radius={[4,4,0,0]} maxBarSize={24} />
              <Bar dataKey="expense" name="Expense" fill="#c0392b" radius={[4,4,0,0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row */}
      <div className={styles.bottomRow}>
        {/* Accounts */}
        <div className={`card ${styles.accountsCard}`}>
          <div className={styles.sectionHeader}>
            <div className={styles.cardTitle}>Accounts</div>
            <button className={styles.viewAll} onClick={() => onNav('cards')}>View Cards →</button>
          </div>
          <div className={styles.accountsList}>
            {accounts.map((acc) => (
              <div key={acc.id} className={styles.accountItem}>
                <div className={styles.accountIcon} style={{ background: `linear-gradient(135deg, ${acc.color[0]}, ${acc.color[1]})` }}>
                  {acc.type[0]}
                </div>
                <div className={styles.accountInfo}>
                  <div className={styles.accountType}>{acc.type}</div>
                  <div className={styles.accountNum}>{acc.number}</div>
                </div>
                <div className={styles.accountRight}>
                  <div className={styles.accountBalance}>{fmt(acc.balance)}</div>
                  <div className={`${styles.accountChange} ${acc.change > 0 ? styles.subGreen : styles.subRed}`}>
                    {acc.change > 0 ? '▲' : '▼'} {Math.abs(acc.change)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className={`card ${styles.txnCard}`}>
          <div className={styles.sectionHeader}>
            <div className={styles.cardTitle}>Recent Transactions</div>
            <button className={styles.viewAll} onClick={() => onNav('transactions')}>View All →</button>
          </div>
          <div className={styles.txnList}>
            {recentTxns.map((txn) => (
              <div key={txn.id} className={styles.txnItem}>
                <div className={styles.txnIcon}>{txn.icon}</div>
                <div className={styles.txnInfo}>
                  <div className={styles.txnMerchant}>{txn.merchant}</div>
                  <div className={styles.txnCat}>{txn.category} · {txn.date}</div>
                </div>
                <div className={`${styles.txnAmount} ${txn.amount > 0 ? styles.subGreen : ''}`}>
                  {txn.amount > 0 ? '+' : ''}{fmt(txn.amount)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Investments */}
        <div className={`card ${styles.investCard}`}>
          <div className={styles.sectionHeader}>
            <div className={styles.cardTitle}>Top Holdings</div>
            <button className={styles.viewAll} onClick={() => onNav('investments')}>View All →</button>
          </div>
          <div className={styles.investList}>
            {investments.slice(0, 4).map((inv) => (
              <div key={inv.ticker} className={styles.investItem}>
                <div className={styles.investDot} style={{ background: inv.color }} />
                <div className={styles.investInfo}>
                  <div className={styles.investTicker}>{inv.ticker}</div>
                  <div className={styles.investName}>{inv.name}</div>
                </div>
                <div className={styles.investRight}>
                  <div className={styles.investValue}>{fmt(inv.value)}</div>
                  <div className={`${styles.investChange} ${inv.change > 0 ? styles.subGreen : styles.subRed}`}>
                    {inv.change > 0 ? '▲' : '▼'} {Math.abs(inv.change)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
