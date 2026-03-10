import React from 'react';
import styles from './Sidebar.module.css';

const navItems = [
  { id: 'dashboard',     label: 'Dashboard',     icon: '⬡' },
  { id: 'transactions',  label: 'Transactions',  icon: '↕' },
  { id: 'cards',         label: 'Cards',         icon: '▣' },
  { id: 'analytics',     label: 'Analytics',     icon: '◎' },
  { id: 'investments',   label: 'Investments',   icon: '◈' },
  { id: 'settings',      label: 'Settings',      icon: '◌' },
];

export default function Sidebar({ active, onNav, mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && <div className={styles.overlay} onClick={onClose} />}
      <aside className={`${styles.sidebar} ${mobileOpen ? styles.open : ''}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <div className={styles.logoMark}>N</div>
          <div>
            <div className={styles.logoName}>NexBank</div>
            <div className={styles.logoSub}>Personal Finance</div>
          </div>
        </div>

        {/* Nav */}
        <nav className={styles.nav}>
          <div className={styles.navGroup}>
            <div className={styles.navLabel}>Main Menu</div>
            {navItems.slice(0, 4).map((item) => (
              <button
                key={item.id}
                className={`${styles.navItem} ${active === item.id ? styles.active : ''}`}
                onClick={() => { onNav(item.id); onClose(); }}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navText}>{item.label}</span>
                {active === item.id && <div className={styles.activeBar} />}
              </button>
            ))}
          </div>

          <div className={styles.navGroup}>
            <div className={styles.navLabel}>Portfolio</div>
            {navItems.slice(4).map((item) => (
              <button
                key={item.id}
                className={`${styles.navItem} ${active === item.id ? styles.active : ''}`}
                onClick={() => { onNav(item.id); onClose(); }}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navText}>{item.label}</span>
                {active === item.id && <div className={styles.activeBar} />}
              </button>
            ))}
          </div>
        </nav>

        {/* Bottom user card */}
        <div className={styles.userCard}>
          <div className={styles.userAvatar}>PP</div>
          <div className={styles.userInfo}>
            <div className={styles.userName}>Prathyush P.</div>
            <div className={styles.userTier}>⬡ Platinum</div>
          </div>
          <button className={styles.logoutBtn} title="Logout">→</button>
        </div>
      </aside>
    </>
  );
}
