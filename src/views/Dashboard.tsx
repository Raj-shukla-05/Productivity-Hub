import React, { useEffect, useRef, useState } from 'react';
import { useGlobalState } from '../context/GlobalStateContext';

declare global {
  interface Window {
    Chart: any;
  }
}

export const Dashboard: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  const pieChartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<any>(null);
  const [greeting, setGreeting] = useState('');

  const completedTasksCount = state.tasks.filter(t => t.completed).length;
  const totalTimeHours = (state.stats.totalTimeSpent / 3600).toFixed(1);
  const upcomingTasks = state.tasks.filter(t => !t.completed).slice(0, 4); 

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  useEffect(() => {
    if (!window.Chart) return;

    if (chartInstance.current) chartInstance.current.destroy();

    const catCounts = { Work: 0, Personal: 0, Urgent: 0, 'Long-Term': 0 };
    state.tasks.forEach(t => { catCounts[t.category as keyof typeof catCounts]++; });

    if (pieChartRef.current) {
      chartInstance.current = new window.Chart(pieChartRef.current, {
        type: 'doughnut',
        data: {
          labels: Object.keys(catCounts),
          datasets: [{
            data: Object.values(catCounts),
            backgroundColor: ['#a855f7', '#3b82f6', '#ec4899', '#10b981'],
            borderWidth: 0,
            hoverOffset: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '75%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#e5e7eb', padding: 20, font: { family: 'Inter', size: 12 } }
            }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) chartInstance.current.destroy();
    };
  }, [state.tasks]);

  return (
    <div className="animate-fade-in" style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>{greeting}, <span style={{ color: 'var(--primary)', fontWeight: 400 }}>Commander</span>.</h1>
        <p style={styles.subtitle}>Stay focused. The universe is waiting.</p>
        <div style={styles.glowDivider}></div>
      </header>

      <div style={styles.statsGrid}>
        <div style={styles.statCard} className="glass">
          <div style={{ ...styles.statIconContainer, background: 'rgba(168, 85, 247, 0.1)', color: 'var(--primary)' }}>
            <i className="fas fa-check-double"></i>
          </div>
          <div style={styles.statContent}>
            <p style={styles.statLabel}>Tasks Completed</p>
            <h2 style={styles.statValue}>{completedTasksCount} <span style={styles.statTotal}>/ {state.tasks.length}</span></h2>
          </div>
        </div>
        
        <div style={styles.statCard} className="glass">
          <div style={{ ...styles.statIconContainer, background: 'rgba(59, 130, 246, 0.1)', color: 'var(--secondary)' }}>
            <i className="fas fa-hourglass-half"></i>
          </div>
          <div style={styles.statContent}>
            <p style={styles.statLabel}>Total Focus Time</p>
            <h2 style={styles.statValue}>{totalTimeHours} <span style={styles.statTotal}>hrs</span></h2>
          </div>
        </div>

        <div style={styles.statCard} className="glass">
          <div style={{ ...styles.statIconContainer, background: 'rgba(236, 72, 153, 0.1)', color: 'var(--accent)' }}>
            <i className="fas fa-brain"></i>
          </div>
          <div style={styles.statContent}>
            <p style={styles.statLabel}>Pomodoro Sessions</p>
            <h2 style={styles.statValue}>{state.stats.pomodoroSessionsCompleted}</h2>
          </div>
        </div>
      </div>

      <div style={styles.mainSplit}>
        {/* Upcoming Tasks Card */}
        <div style={styles.upcomingCard} className="glass">
          <div style={styles.cardHeader}>
            <div style={styles.cardHeaderLeft}>
              <i className="fas fa-dot-circle" style={{ color: 'var(--primary)', fontSize: '1rem', marginRight: '12px' }}></i>
              <h3 style={styles.cardTitle}>Upcoming Tasks</h3>
            </div>
            <span style={styles.cardHeaderRight}>Today</span>
          </div>
          
          <div style={styles.taskList}>
            {upcomingTasks.length > 0 ? upcomingTasks.map(task => (
              <div key={task.id} style={styles.taskItem}>
                <div style={styles.taskItemLeft}>
                  <div style={styles.taskRadio}></div>
                  <span style={styles.taskTitle}>{task.title}</span>
                </div>
                <span style={styles.taskTime}>{task.category}</span>
              </div>
            )) : (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', padding: '20px 0' }}>All tasks completed. Enjoy the silence.</p>
            )}
            
            <button style={styles.addTaskBtn} onClick={() => dispatch({ type: 'SET_VIEW', payload: 'Tasks' })}>
              <i className="fas fa-plus" style={{ marginRight: '8px' }}></i> Add Task
            </button>
          </div>
        </div>

        {/* Task Distribution (Smaller Card) */}
        <div style={styles.chartCard} className="glass">
          <div style={styles.cardHeader}>
            <div style={styles.cardHeaderLeft}>
              <i className="fas fa-chart-pie" style={{ color: 'var(--secondary)', fontSize: '1rem', marginRight: '12px' }}></i>
              <h3 style={styles.cardTitle}>Task Distribution</h3>
            </div>
          </div>
          <div style={styles.chartWrapper}>
            <canvas ref={pieChartRef}></canvas>
          </div>
        </div>
      </div>

      {/* Quote at the bottom */}
      <div style={styles.quoteContainer}>
        <div style={styles.quoteLine}></div>
        <p style={styles.quoteText}>“Progress is a journey, not a destination.”</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '60px 80px',
    maxWidth: '1400px',
    margin: '0 auto',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '30px',
  },
  header: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: '2.8rem',
    fontWeight: 600,
    marginBottom: '8px',
    color: 'var(--text-primary)',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    fontSize: '1.2rem',
    fontWeight: 400,
    color: 'var(--text-secondary)',
    marginBottom: '20px',
  },
  glowDivider: {
    width: '0px', 
    height: '0px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    width: '100%',
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '28px',
  },
  statIconContainer: {
    width: '56px',
    height: '56px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.6rem',
  },
  statContent: {
    display: 'flex',
    flexDirection: 'column' as const,
    justifyContent: 'center',
  },
  statLabel: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    marginBottom: '6px',
    fontWeight: 500,
  },
  statValue: {
    fontSize: '2.2rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    margin: 0,
    lineHeight: 1,
  },
  statTotal: {
    fontSize: '1.1rem',
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  mainSplit: {
    display: 'flex',
    gap: '24px',
    width: '100%',
    flex: 1,
  },
  upcomingCard: {
    flex: 2,
    padding: '32px',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  chartCard: {
    flex: 1,
    padding: '32px',
    display: 'flex',
    flexDirection: 'column' as const,
    minWidth: '320px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '28px',
  },
  cardHeaderLeft: {
    display: 'flex',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: '1.2rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  cardHeaderRight: {
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column' as const,
  },
  taskItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  },
  taskItemLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  taskRadio: {
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    border: '2px solid rgba(255, 255, 255, 0.3)',
  },
  taskTitle: {
    fontSize: '1.05rem',
    color: 'var(--text-primary)',
    fontWeight: 500,
  },
  taskTime: {
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
  },
  addTaskBtn: {
    alignSelf: 'flex-start',
    marginTop: '20px',
    padding: '10px 20px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '12px',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    fontSize: '0.95rem',
    transition: 'all 0.2s',
  },
  chartWrapper: {
    position: 'relative' as const,
    flex: 1,
    width: '100%',
    minHeight: '220px',
  },
  quoteContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    marginTop: 'auto',
    paddingTop: '30px',
  },
  quoteLine: {
    width: '32px',
    height: '2px',
    background: 'var(--primary-light)',
  },
  quoteText: {
    fontSize: '1.1rem',
    color: 'var(--text-secondary)',
    fontStyle: 'italic',
    letterSpacing: '0.5px',
    opacity: 0.8,
  }
};
