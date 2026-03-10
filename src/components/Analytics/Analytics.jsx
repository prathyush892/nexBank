import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';
import { portfolioHistory, cashFlow, spendingData } from '../../data/bankData';
import styles from './Analytics.module.css';

const fmt = (n) => `$${Math.abs(n).toLocaleString()}`;

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontFamily: 'JetBrains Mono', fontSize: 12 }}>
        <div style={{ color: 'var(--text-muted)', marginBottom: 6 }}>{label}</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, display: 'flex', gap: 12, justifyContent: 'space-between' }}>
            <span>{p.name}:</span><span>{fmt(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const kpis = [
  { label: 'Avg Monthly Income',  value: '$10,258',  change: '+14%',  up: true },
  { label: 'Avg Monthly Spend',   value: '$4,820',   change: '-6%',   up: true },
  { label: 'Best Savings Month',  value: 'August',   change: '$7,240 saved', up: true },
  { label: 'Portfolio Growth',    value: '+40.9%',   change: 'vs Jan 2024',  up: true },
];

export default function Analytics() {
  return (
    <div className={styles.page} style={{ animation: 'fadeUp 0.4s var(--ease) forwards' }}>

      {/* KPI strip */}
      <div className={styles.kpiRow}>
        {kpis.map((k, i) => (
          <div key={i} className={`card ${styles.kpiCard}`}>
            <div className={styles.kpiLabel}>{k.label}</div>
            <div className={styles.kpiValue}>{k.value}</div>
            <div className={`${styles.kpiChange} ${k.up ? styles.green : styles.red}`}>
              {k.change}
            </div>
          </div>
        ))}
      </div>

      {/* Main chart */}
      <div className={`card ${styles.mainChart}`}>
        <div className={styles.chartHeader}>
          <div>
            <div className={styles.chartTitle}>Portfolio Performance — 2024</div>
            <div className={styles.chartSub}>Monthly portfolio value tracking</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={portfolioHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#4a5568', fontSize: 11, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#4a5568', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="value" name="Portfolio" stroke="#34d399" strokeWidth={2.5} fill="url(#grad1)" dot={false} activeDot={{ r: 5, fill: '#34d399', stroke: '#080b12', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Two charts side by side */}
      <div className={styles.twoCol}>
        {/* Cash flow */}
        <div className={`card ${styles.subChart}`}>
          <div className={styles.chartTitle} style={{ marginBottom: 20 }}>Income vs Expense — This Week</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={cashFlow} barGap={6} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#4a5568', fontSize: 11, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#4a5568', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#8896b0' }} />
              <Bar dataKey="income" name="Income" fill="#34d399" radius={[4,4,0,0]} maxBarSize={28} />
              <Bar dataKey="expense" name="Expense" fill="#f87171" radius={[4,4,0,0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Spending breakdown bars */}
        <div className={`card ${styles.subChart}`}>
          <div className={styles.chartTitle} style={{ marginBottom: 20 }}>Spending Breakdown</div>
          <div className={styles.spendList}>
            {spendingData.map((cat) => {
              const total = spendingData.reduce((s, d) => s + d.value, 0);
              const pct = ((cat.value / total) * 100).toFixed(1);
              return (
                <div key={cat.name} className={styles.spendItem}>
                  <div className={styles.spendRow}>
                    <span style={{ color: cat.color }} className={styles.spendName}>{cat.name}</span>
                    <span className={styles.spendAmt}>${cat.value.toLocaleString()}</span>
                    <span className={styles.spendPct}>{pct}%</span>
                  </div>
                  <div className={styles.spendTrack}>
                    <div className={styles.spendFill} style={{ width: pct + '%', background: cat.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
