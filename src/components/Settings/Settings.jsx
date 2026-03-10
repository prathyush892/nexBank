import React, { useState } from 'react';
import styles from './Settings.module.css';

function Toggle({ checked, onChange }) {
  return (
    <button className={`${styles.toggle} ${checked ? styles.toggleOn : ''}`} onClick={() => onChange(!checked)}>
      <div className={styles.toggleThumb} />
    </button>
  );
}

export default function Settings() {
  const [notifications, setNotifications] = useState({ email: true, push: true, sms: false, marketing: false });
  const [security, setSecurity]           = useState({ twofa: true, biometric: false, alerts: true });
  const [privacy, setPrivacy]             = useState({ analytics: true, personalization: false });

  return (
    <div className={styles.page} style={{ animation: 'fadeUp 0.4s var(--ease) forwards' }}>

      {/* Profile */}
      <div className={`card ${styles.profileCard}`}>
        <div className={styles.avatar}>PP</div>
        <div className={styles.profileInfo}>
          <div className={styles.profileName}>Prathyush Prathipati</div>
          <div className={styles.profileEmail}>prathyush@nexbank.io</div>
          <div className={styles.profileTier}>⬡ Platinum Member since 2021</div>
        </div>
        <button className={styles.editBtn}>Edit Profile</button>
      </div>

      <div className={styles.grid}>
        {/* Notifications */}
        <div className={`card ${styles.section}`}>
          <div className={styles.sectionTitle}>🔔 Notifications</div>
          {[
            { key: 'email', label: 'Email Notifications', sub: 'Receive updates via email' },
            { key: 'push',  label: 'Push Notifications',  sub: 'Browser and mobile alerts' },
            { key: 'sms',   label: 'SMS Alerts',          sub: 'Text message alerts' },
            { key: 'marketing', label: 'Marketing Emails', sub: 'Promotional content' },
          ].map(item => (
            <div key={item.key} className={styles.settingRow}>
              <div>
                <div className={styles.settingLabel}>{item.label}</div>
                <div className={styles.settingSub}>{item.sub}</div>
              </div>
              <Toggle
                checked={notifications[item.key]}
                onChange={v => setNotifications(p => ({ ...p, [item.key]: v }))}
              />
            </div>
          ))}
        </div>

        {/* Security */}
        <div className={`card ${styles.section}`}>
          <div className={styles.sectionTitle}>🔐 Security</div>
          {[
            { key: 'twofa',     label: 'Two-Factor Auth',    sub: 'Extra login security' },
            { key: 'biometric', label: 'Biometric Login',    sub: 'Face ID / fingerprint' },
            { key: 'alerts',    label: 'Suspicious Activity', sub: 'Alert me on unusual activity' },
          ].map(item => (
            <div key={item.key} className={styles.settingRow}>
              <div>
                <div className={styles.settingLabel}>{item.label}</div>
                <div className={styles.settingSub}>{item.sub}</div>
              </div>
              <Toggle
                checked={security[item.key]}
                onChange={v => setSecurity(p => ({ ...p, [item.key]: v }))}
              />
            </div>
          ))}
          <button className={styles.dangerBtn}>Change Password</button>
        </div>

        {/* Privacy */}
        <div className={`card ${styles.section}`}>
          <div className={styles.sectionTitle}>🛡️ Privacy</div>
          {[
            { key: 'analytics',       label: 'Usage Analytics',    sub: 'Help improve NexBank' },
            { key: 'personalization', label: 'Personalization',    sub: 'Tailored recommendations' },
          ].map(item => (
            <div key={item.key} className={styles.settingRow}>
              <div>
                <div className={styles.settingLabel}>{item.label}</div>
                <div className={styles.settingSub}>{item.sub}</div>
              </div>
              <Toggle
                checked={privacy[item.key]}
                onChange={v => setPrivacy(p => ({ ...p, [item.key]: v }))}
              />
            </div>
          ))}
        </div>

        {/* Preferences */}
        <div className={`card ${styles.section}`}>
          <div className={styles.sectionTitle}>⚙️ Preferences</div>
          {[
            { label: 'Currency', value: 'CAD — Canadian Dollar' },
            { label: 'Language', value: 'English (Canada)' },
            { label: 'Timezone', value: 'EST — Eastern Standard' },
            { label: 'Theme',    value: 'Dark Mode' },
          ].map(item => (
            <div key={item.label} className={styles.prefRow}>
              <div className={styles.settingLabel}>{item.label}</div>
              <button className={styles.prefValue}>{item.value} ›</button>
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div className={`card ${styles.dangerZone}`}>
        <div className={styles.sectionTitle} style={{ color: 'var(--red)' }}>⚠️ Danger Zone</div>
        <div className={styles.dangerRow}>
          <div>
            <div className={styles.settingLabel}>Close Account</div>
            <div className={styles.settingSub}>Permanently delete your account and all data</div>
          </div>
          <button className={`${styles.dangerBtn} ${styles.dangerBtnRed}`}>Close Account</button>
        </div>
      </div>
    </div>
  );
}
