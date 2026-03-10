import React from 'react';
import { investments, portfolioHistory } from '../../data/bankData';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import styles from './Investments.module.css';

const fmt = (n) => new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', minimumFractionDigits: 0 }).format(n);
const totalValue = investments.reduce((s, i) => s + i.value, 0);

export default function Investments() {
  return (
    <div className={styles.page} style={{ animation: 'fadeUp 0.4s var(--ease) forwards' }}>

      {/* Header stats */}
      <div className={styles.heroCard}>
        <div className={styles.heroLeft}>
          <div className={styles.heroLabel}>Total Portfolio Value</div>
          <div className={styles.heroValue}>{fmt(totalValue)}</div>
          <div className={styles.heroChange}>▲ +$16,936 this month &nbsp;·&nbsp; +6.1% YTD</div>
        </div>
        <div className={styles.heroChart}>
          <ResponsiveContainer width="100%" height={80}>
            <AreaChart data={portfolioHistory.slice(-6)} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="hGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="value" stroke="#34d399" strokeWidth={2} fill="url(#hGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Holdings table */}
      <div className={`card ${styles.holdingsCard}`}>
        <div className={styles.tableTitle}>Holdings</div>
        <div className={styles.tableHead}>
          <div>Asset</div>
          <div>Price</div>
          <div>Shares</div>
          <div>24h Change</div>
          <div style={{ textAlign: 'right' }}>Market Value</div>
          <div style={{ textAlign: 'right' }}>Allocation</div>
        </div>
        {investments.map((inv, i) => {
          const allocation = ((inv.value / totalValue) * 100).toFixed(1);
          return (
            <div key={inv.ticker} className={styles.holdingRow} style={{ animationDelay: `${i * 0.06}s` }}>
              <div className={styles.assetCell}>
                <div className={styles.assetDot} style={{ background: inv.color }} />
                <div>
                  <div className={styles.assetTicker}>{inv.ticker}</div>
                  <div className={styles.assetName}>{inv.name}</div>
                </div>
              </div>
              <div className={styles.priceCell}>${inv.price.toLocaleString()}</div>
              <div className={styles.sharesCell}>{inv.shares}</div>
              <div className={`${styles.changeCell} ${inv.change > 0 ? styles.green : styles.red}`}>
                {inv.change > 0 ? '▲' : '▼'} {Math.abs(inv.change)}%
              </div>
              <div className={styles.valueCell}>{fmt(inv.value)}</div>
              <div className={styles.allocCell}>
                <div className={styles.allocBar}>
                  <div className={styles.allocFill} style={{ width: allocation + '%', background: inv.color }} />
                </div>
                <span>{allocation}%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full portfolio chart */}
      <div className={`card ${styles.chartCard}`}>
        <div className={styles.tableTitle} style={{ marginBottom: 20 }}>12-Month Portfolio History</div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={portfolioHistory} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="invGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#4a5568', fontSize: 11, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#4a5568', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'JetBrains Mono', fontSize: 12 }} formatter={(v) => fmt(v)} />
            <Area type="monotone" dataKey="value" name="Portfolio" stroke="#34d399" strokeWidth={2} fill="url(#invGrad)" dot={false} activeDot={{ r: 4, fill: '#34d399' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
