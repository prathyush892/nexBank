import React, { useState } from 'react';
import { marketTicker } from '../../data/bankData';
import styles from './Header.module.css';

export default function Header({ page, onMenuToggle }) {
  const [notifications] = useState(3);
  const doubled = [...marketTicker, ...marketTicker];

  const pageTitle = {
    dashboard:    'Overview',
    transactions: 'Transactions',
    cards:        'My Cards',
    analytics:    'Analytics',
    investments:  'Investments',
    settings:     'Settings',
  };

  return (
    <header className={styles.header}>
      {/* Market ticker */}
      <div className={styles.ticker}>
        <div className={styles.tickerInner}>
          {doubled.map((item, i) => (
            <div key={i} className={styles.tickerItem}>
              <span className={styles.tickerSymbol}>{item.symbol}</span>
              <span className={styles.tickerValue}>{item.value}</span>
              <span className={`${styles.tickerChange} ${item.up ? styles.up : styles.down}`}>
                {item.up ? '▲' : '▼'} {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main header bar */}
      <div className={styles.bar}>
        <div className={styles.left}>
          <button className={styles.menuBtn} onClick={onMenuToggle}>☰</button>
          <div>
            <h1 className={styles.pageTitle}>{pageTitle[page] || 'Overview'}</h1>
            <div className={styles.breadcrumb}>
              NexBank / <span>{pageTitle[page]}</span>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          {/* Search */}
          <div className={styles.search}>
            <span className={styles.searchIcon}>⌕</span>
            <input
              className={styles.searchInput}
              placeholder="Search transactions..."
              type="text"
            />
            <span className={styles.searchShortcut}>⌘K</span>
          </div>

          {/* Date */}
          <div className={styles.datePill}>
            <span>📅</span>
            Dec 2024
          </div>

          {/* Notifications */}
          <button className={styles.notifBtn}>
            <span className={styles.notifIcon}>🔔</span>
            {notifications > 0 && (
              <span className={styles.badge}>{notifications}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
