import React, { useState, useMemo } from 'react';
import { transactions } from '../../data/bankData';
import styles from './Transactions.module.css';

const fmt = (n) =>
  new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(Math.abs(n));

const CATEGORIES = ['All', 'Income', 'Shopping', 'Food', 'Housing', 'Transport', 'Investment', 'Streaming', 'Transfer', 'Health'];

export default function Transactions() {
  const [search, setSearch]     = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort]         = useState('date-desc');

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (search) list = list.filter(t => t.merchant.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') list = list.filter(t => t.category === category);
    if (sort === 'date-desc')   list.sort((a, b) => b.date.localeCompare(a.date));
    if (sort === 'date-asc')    list.sort((a, b) => a.date.localeCompare(b.date));
    if (sort === 'amount-desc') list.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
    if (sort === 'amount-asc')  list.sort((a, b) => Math.abs(a.amount) - Math.abs(b.amount));
    return list;
  }, [search, category, sort]);

  const totalIn  = transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const totalOut = transactions.filter(t => t.amount < 0).reduce((s, t) => s + t.amount, 0);

  return (
    <div className={styles.page} style={{ animation: 'fadeUp 0.4s var(--ease) forwards' }}>

      {/* Summary bar */}
      <div className={styles.summaryBar}>
        <div className={styles.summaryItem}>
          <div className={styles.summaryLabel}>Total Income</div>
          <div className={`${styles.summaryValue} ${styles.green}`}>+{fmt(totalIn)}</div>
        </div>
        <div className={styles.divider} />
        <div className={styles.summaryItem}>
          <div className={styles.summaryLabel}>Total Expenses</div>
          <div className={`${styles.summaryValue} ${styles.red}`}>-{fmt(totalOut)}</div>
        </div>
        <div className={styles.divider} />
        <div className={styles.summaryItem}>
          <div className={styles.summaryLabel}>Net Cash Flow</div>
          <div className={`${styles.summaryValue} ${(totalIn + totalOut) > 0 ? styles.green : styles.red}`}>
            {(totalIn + totalOut) > 0 ? '+' : ''}{fmt(totalIn + totalOut)}
          </div>
        </div>
        <div className={styles.divider} />
        <div className={styles.summaryItem}>
          <div className={styles.summaryLabel}>Transactions</div>
          <div className={styles.summaryValue}>{transactions.length}</div>
        </div>
      </div>

      {/* Filters */}
      <div className={`card ${styles.filterCard}`}>
        <div className={styles.filterRow}>
          <div className={styles.searchBox}>
            <span>⌕</span>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search merchant or category..."
              className={styles.searchInput}
            />
            {search && <button onClick={() => setSearch('')} className={styles.clearBtn}>✕</button>}
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)} className={styles.select}>
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="amount-desc">Largest Amount</option>
            <option value="amount-asc">Smallest Amount</option>
          </select>
        </div>
        <div className={styles.catRow}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`${styles.catBtn} ${category === cat ? styles.catActive : ''}`}
              onClick={() => setCategory(cat)}
            >{cat}</button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className={`card ${styles.tableCard}`}>
        <div className={styles.tableHead}>
          <div>Merchant</div>
          <div>Category</div>
          <div>Date</div>
          <div>Status</div>
          <div style={{ textAlign: 'right' }}>Amount</div>
        </div>
        <div className={styles.tableBody}>
          {filtered.length === 0 ? (
            <div className={styles.empty}>No transactions found</div>
          ) : (
            filtered.map((txn, i) => (
              <div key={txn.id} className={styles.tableRow} style={{ animationDelay: `${i * 0.03}s` }}>
                <div className={styles.merchantCell}>
                  <span className={styles.txnIcon}>{txn.icon}</span>
                  <span className={styles.merchantName}>{txn.merchant}</span>
                </div>
                <div>
                  <span className={styles.catBadge}>{txn.category}</span>
                </div>
                <div className={styles.dateCell}>{txn.date}</div>
                <div>
                  <span className={styles.statusBadge}>{txn.status}</span>
                </div>
                <div className={`${styles.amountCell} ${txn.amount > 0 ? styles.green : ''}`}>
                  {txn.amount > 0 ? '+' : ''}{fmt(txn.amount)}
                </div>
              </div>
            ))
          )}
        </div>
        <div className={styles.tableFooter}>
          Showing {filtered.length} of {transactions.length} transactions
        </div>
      </div>
    </div>
  );
}
