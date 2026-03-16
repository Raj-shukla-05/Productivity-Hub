import React from 'react';
import { useGlobalState } from '../context/GlobalStateContext';
import type { ViewType } from '../types';

const navItems: { view: ViewType; icon: string; label: string }[] = [
  { view: 'Dashboard', icon: 'fas fa-home', label: 'Dashboard' },
  { view: 'Tasks', icon: 'fas fa-tasks', label: 'Tasks' },
  { view: 'Pomodoro', icon: 'fas fa-stopwatch', label: 'Pomodoro' },
  { view: 'Goals', icon: 'fas fa-bullseye', label: 'Goals' },
  { view: 'Notes', icon: 'fas fa-sticky-note', label: 'Notes' },
  { view: 'Performance', icon: 'fas fa-chart-pie', label: 'Performance' },
  { view: 'Revision', icon: 'fas fa-book-open', label: 'Revision' },
];

export const Sidebar: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  const { currentView, theme, isSidebarCollapsed } = state.ui;

  return (
    <aside style={{ ...styles.sidebar, width: isSidebarCollapsed ? '80px' : '240px', padding: isSidebarCollapsed ? '24px 8px' : '24px 16px' }}>
      <div 
        style={{ ...styles.header, justifyContent: isSidebarCollapsed ? 'center' : 'flex-start', cursor: 'pointer' }}
        onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
        title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        <div style={{ ...styles.logoIcon, marginRight: isSidebarCollapsed ? '0' : '12px' }}>
          <i className="fas fa-meteor" style={{ color: 'white' }}></i>
        </div>
        {!isSidebarCollapsed && <h2 style={styles.logoText}>ProGalaxy</h2>}
      </div>

      <nav style={styles.nav}>
        {navItems.map((item) => {
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => dispatch({ type: 'SET_VIEW', payload: item.view })}
              style={{
                ...styles.navItem,
                justifyContent: isSidebarCollapsed ? 'center' : 'flex-start',
                padding: isSidebarCollapsed ? '12px 0' : '12px 16px',
                ...(isActive ? styles.navItemActive : {}),
              }}
              title={item.label}
            >
              <i className={item.icon} style={{ ...styles.icon, color: isActive ? 'var(--text-primary)' : 'var(--text-muted)', marginRight: isSidebarCollapsed ? '0' : '16px' }}></i>
              {!isSidebarCollapsed && (
                <span style={{ ...styles.label, color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: isActive ? 600 : 400 }}>
                  {item.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div style={styles.footer}>
        <button
          onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          style={{ ...styles.themeToggle, padding: isSidebarCollapsed ? '12px 0' : '12px' }}
          title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        >
          <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'} style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}></i>
          {!isSidebarCollapsed && (
            <span style={{ marginLeft: '12px', color: 'var(--text-primary)', fontWeight: 500 }}>
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    height: '100vh',
    background: 'var(--glass-panel)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderRight: '1px solid var(--border-color)',
    borderRadius: '0 24px 24px 0',
    display: 'flex',
    flexDirection: 'column' as const,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '4px 0 24px rgba(0,0,0,0.2)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '40px',
    padding: '0 8px',
  },
  logoIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
    marginRight: '12px',
    boxShadow: 'var(--shadow-glow)',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: 700,
    background: 'linear-gradient(to right, var(--text-primary), var(--text-secondary))',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '0.5px',
  },
  nav: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    borderRadius: 'var(--radius-md)',
    transition: 'all 0.2s ease',
    width: '100%',
    textAlign: 'left' as const,
  },
  navItemActive: {
    background: 'var(--primary-light)',
    boxShadow: 'var(--shadow-glow)',
    borderRight: '3px solid var(--primary)',
  },
  icon: {
    fontSize: '1.2rem',
    width: '24px',
    textAlign: 'center' as const,
    marginRight: '16px',
    transition: 'color 0.2s ease',
  },
  label: {
    fontSize: '1rem',
    transition: 'color 0.2s ease, font-weight 0.2s ease',
  },
  footer: {
    marginTop: 'auto',
    paddingTop: '24px',
    borderTop: '1px solid var(--border-color)',
  },
  themeToggle: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    padding: '12px',
    borderRadius: 'var(--radius-md)',
    background: 'var(--glass-panel)',
    border: '1px solid var(--border-color)',
    transition: 'all 0.2s ease',
  },
};
