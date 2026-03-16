import React from 'react';
import { useGlobalState } from '../context/GlobalStateContext';

export const Revision: React.FC = () => {
  const { state } = useGlobalState();
  const completedTasks = state.tasks.filter(t => t.completed);

  return (
    <div className="animate-fade-in" style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Galaxy Revision</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Review your past accomplishments.</p>
      </header>

      <div style={styles.content}>
        <div className="glass" style={styles.card}>
          <h3 style={styles.cardTitle}><i className="fas fa-history" style={{ color: 'var(--primary)', marginRight: '8px' }}></i>Recent Victories</h3>
          {completedTasks.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No completed tasks yet. Keep pushing!</p>
          ) : (
            <ul style={styles.list}>
              {completedTasks.slice(0, 10).map(t => (
                <li key={t.id} style={styles.listItem}>
                  <span style={{ textDecoration: 'line-through', color: 'var(--text-secondary)' }}>{t.title}</span>
                  <span style={styles.badge}>{t.category}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '40px', maxWidth: '800px', margin: '0 auto' },
  header: { marginBottom: '40px' },
  title: {
    fontSize: '2.5rem', fontWeight: 700, marginBottom: '8px',
    background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
    WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
  },
  content: { display: 'flex', flexDirection: 'column' as const, gap: '24px' },
  card: { padding: '24px', borderRadius: 'var(--radius-lg)' },
  cardTitle: { fontSize: '1.2rem', marginBottom: '16px', color: 'var(--text-primary)' },
  list: { listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column' as const, gap: '12px' },
  listItem: { display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' },
  badge: { fontSize: '0.8rem', padding: '4px 8px', borderRadius: '12px', background: 'var(--bg-secondary)', color: 'var(--text-muted)' }
};
