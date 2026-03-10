import React, { useState } from 'react';
import { cards, spendingData } from '../../data/bankData';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './Cards.module.css';

const fmt = (n) =>
  new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD', minimumFractionDigits: 0 }).format(n);

function CreditCard({ card, active, onClick }) {
  return (
    <div
      className={`${styles.cardVisual} ${active ? styles.cardActive : ''}`}
      onClick={onClick}
      style={{ background: card.color }}
    >
      {/* Holographic shimmer */}
      <div className={styles.shimmer} />
      {/* Chip */}
      <div className={styles.chip}>
        <div className={styles.chipLines} />
      </div>
      <div className={styles.cardTop}>
        <div className={styles.cardBankName}>NexBank</div>
        <div className={styles.cardType}>{card.type}</div>
      </div>
      <div className={styles.cardNumber}>{card.number}</div>
      <div className={styles.cardBottom}>
        <div>
          <div className={styles.cardFieldLabel}>Card Holder</div>
          <div className={styles.cardFieldValue}>Prathyush Prathipati</div>
        </div>
        <div>
          <div className={styles.cardFieldLabel}>Expires</div>
          <div className={styles.cardFieldValue}>{card.expiry}</div>
        </div>
        <div>
          <div className={styles.cardFieldLabel}>CVV</div>
          <div className={styles.cardFieldValue}>{card.cvv}</div>
        </div>
      </div>
      {/* Accent glow */}
      <div className={styles.cardGlow} style={{ background: card.accent }} />
    </div>
  );
}

export default function Cards() {
  const [activeCard, setActiveCard] = useState(0);
  const card = cards[activeCard];
  const usedPct = ((card.used / card.limit) * 100).toFixed(1);

  return (
    <div className={styles.page} style={{ animation: 'fadeUp 0.4s var(--ease) forwards' }}>
      <div className={styles.grid}>

        {/* Left — Card visuals */}
        <div className={styles.leftCol}>
          <div className={styles.cardsStack}>
            {cards.map((c, i) => (
              <CreditCard key={c.id} card={c} active={activeCard === i} onClick={() => setActiveCard(i)} />
            ))}
          </div>

          {/* Card selector dots */}
          <div className={styles.dots}>
            {cards.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${activeCard === i ? styles.dotActive : ''}`}
                onClick={() => setActiveCard(i)}
              />
            ))}
          </div>

          {/* Spending ring */}
          <div className={`card ${styles.spendCard}`}>
            <div className={styles.spendHeader}>
              <div>
                <div className={styles.cardTitle}>Credit Used</div>
                <div className={styles.spendValue}>{fmt(card.used)} <span>of {fmt(card.limit)}</span></div>
              </div>
              <div className={styles.spendPct} style={{ color: parseFloat(usedPct) > 70 ? 'var(--red)' : 'var(--green)' }}>
                {usedPct}%
              </div>
            </div>
            <div className={styles.progressTrack}>
              <div
                className={styles.progressFill}
                style={{
                  width: usedPct + '%',
                  background: parseFloat(usedPct) > 70
                    ? 'linear-gradient(90deg, #f87171, #ef4444)'
                    : 'linear-gradient(90deg, #34d399, #059669)'
                }}
              />
            </div>
            <div className={styles.spendMeta}>
              <span>Available: {fmt(card.limit - card.used)}</span>
              <span>Limit: {fmt(card.limit)}</span>
            </div>
          </div>
        </div>

        {/* Right — Spending breakdown */}
        <div className={styles.rightCol}>
          <div className={`card ${styles.breakdownCard}`}>
            <div className={styles.cardTitle} style={{ marginBottom: 20 }}>Spending by Category</div>
            <div className={styles.pieRow}>
              <ResponsiveContainer width={180} height={180}>
                <PieChart>
                  <Pie data={spendingData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                    {spendingData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => fmt(v)} contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 8, fontFamily: 'JetBrains Mono', fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className={styles.pieCenter}>
                <div className={styles.pieTotalLabel}>Total Spend</div>
                <div className={styles.pieTotalValue}>{fmt(spendingData.reduce((s, d) => s + d.value, 0))}</div>
              </div>
            </div>
            <div className={styles.categoryList}>
              {spendingData.map((cat) => (
                <div key={cat.name} className={styles.catItem}>
                  <div className={styles.catDot} style={{ background: cat.color }} />
                  <div className={styles.catName}>{cat.name}</div>
                  <div className={styles.catBar}>
                    <div className={styles.catBarFill} style={{ width: `${(cat.value / 4740) * 100}%`, background: cat.color }} />
                  </div>
                  <div className={styles.catValue}>{fmt(cat.value)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className={`card ${styles.actionsCard}`}>
            <div className={styles.cardTitle} style={{ marginBottom: 16 }}>Quick Actions</div>
            <div className={styles.actionsGrid}>
              {[
                { icon: '↑', label: 'Send Money',   color: '#34d399' },
                { icon: '↓', label: 'Add Money',    color: '#60a5fa' },
                { icon: '⇄', label: 'Transfer',     color: '#fbbf24' },
                { icon: '◎', label: 'Pay Bill',     color: '#f87171' },
                { icon: '⬡', label: 'Freeze Card',  color: '#a78bfa' },
                { icon: '+', label: 'New Card',     color: '#fb923c' },
              ].map((action) => (
                <button key={action.label} className={styles.actionBtn}>
                  <div className={styles.actionIcon} style={{ background: `${action.color}1a`, color: action.color }}>
                    {action.icon}
                  </div>
                  <div className={styles.actionLabel}>{action.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
