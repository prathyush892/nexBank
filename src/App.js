import React, { useState } from 'react';
import './styles/global.css';
import styles from './App.module.css';

import Sidebar      from './components/Sidebar/Sidebar';
import Header       from './components/Header/Header';
import Dashboard    from './components/Dashboard/Dashboard';
import Transactions from './components/Transactions/Transactions';
import Cards        from './components/Cards/Cards';
import Analytics    from './components/Analytics/Analytics';
import Investments  from './components/Analytics/Investments';
import Settings     from './components/Settings/Settings';

export default function App() {
  const [page, setPage]       = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case 'dashboard':    return <Dashboard    onNav={setPage} />;
      case 'transactions': return <Transactions />;
      case 'cards':        return <Cards />;
      case 'analytics':    return <Analytics />;
      case 'investments':  return <Investments />;
      case 'settings':     return <Settings />;
      default:             return <Dashboard    onNav={setPage} />;
    }
  };

  return (
    <div className={styles.app}>
      <Sidebar
        active={page}
        onNav={setPage}
        mobileOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
      <div className={styles.main}>
        <Header
          page={page}
          onMenuToggle={() => setMenuOpen(o => !o)}
        />
        <main className={styles.content}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
