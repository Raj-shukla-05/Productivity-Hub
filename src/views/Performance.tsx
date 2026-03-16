import React, { useEffect, useRef } from 'react';
import { useGlobalState } from '../context/GlobalStateContext';

export const Performance: React.FC = () => {
  const { state } = useGlobalState();
  const barChartRef = useRef<HTMLCanvasElement>(null);
  const trendChartRef = useRef<HTMLCanvasElement>(null);
  const chartInstances = useRef<{ bar?: any; trend?: any }>({});

  useEffect(() => {
    if (!window.Chart) return;

    if (chartInstances.current.bar) chartInstances.current.bar.destroy();
    if (chartInstances.current.trend) chartInstances.current.trend.destroy();

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    // Mock Weekly Bar Chart Data (Pomodoro sessions per day vs Target)
    const sessionsData = days.map((_, i) => Math.floor(Math.random() * 5) + (i % 3));
    
    if (barChartRef.current) {
      chartInstances.current.bar = new window.Chart(barChartRef.current, {
        type: 'bar',
        data: {
          labels: days,
          datasets: [{
            label: 'Pomodoro Sessions',
            data: sessionsData,
            backgroundColor: '#06b6d4',
            borderRadius: 6,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
          }
        }
      });
    }

    // Prepare Task Duration Trend Chart
    // This will plot tasks with their durations
    const completedTasksWithTime = state.tasks
      .filter(t => t.timeSpent > 0)
      .sort((a, b) => a.createdAt - b.createdAt)
      .slice(-10); // Last 10 tasks for readability

    const trendLabels = completedTasksWithTime.length 
      ? completedTasksWithTime.map(t => t.title.substring(0, 10) + '...')
      : ['No Tasks Yet'];
      
    const trendData = completedTasksWithTime.length
      ? completedTasksWithTime.map(t => Math.floor(t.timeSpent / 60))
      : [0];

    if (trendChartRef.current) {
      chartInstances.current.trend = new window.Chart(trendChartRef.current, {
        type: 'line',
        data: {
          labels: trendLabels,
          datasets: [{
            label: 'Minutes Spent',
            data: trendData,
            borderColor: '#f43f5e',
            backgroundColor: 'currentColor',
            borderWidth: 2,
            tension: 0.3,
            fill: false,
            pointBackgroundColor: '#f43f5e',
            pointRadius: 4,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { 
              beginAtZero: true, 
              title: { display: true, text: 'Minutes', color: '#64748b' },
              grid: { color: 'rgba(255,255,255,0.05)' }, 
              ticks: { color: '#94a3b8' } 
            },
            x: { 
              grid: { display: false }, 
              ticks: { color: '#94a3b8', maxRotation: 45, minRotation: 45 } 
            }
          }
        }
      });
    }

    return () => {
      if (chartInstances.current.bar) chartInstances.current.bar.destroy();
      if (chartInstances.current.trend) chartInstances.current.trend.destroy();
    };
  }, [state.tasks, state.stats]);

  return (
    <div className="animate-fade-in" style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Performance Analytics</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Deep dive into your productivity metrics.</p>
      </header>

      <div style={styles.chartsGrid}>
        <div style={styles.chartCard} className="glass">
          <div style={styles.chartHeader}>
            <div style={styles.iconBox}><i className="fas fa-chart-bar" style={{ color: 'var(--secondary)' }}></i></div>
            <h3 style={styles.chartTitle}>Weekly Sessions</h3>
          </div>
          <div style={styles.chartWrapper}>
            <canvas ref={barChartRef}></canvas>
          </div>
        </div>

        <div style={styles.chartCard} className="glass">
          <div style={styles.chartHeader}>
            <div style={styles.iconBox}><i className="fas fa-chart-area" style={{ color: 'var(--accent)' }}></i></div>
            <h3 style={styles.chartTitle}>Task Duration Trend</h3>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            Time invested in your most recent tasks.
          </p>
          <div style={styles.chartWrapper}>
            <canvas ref={trendChartRef}></canvas>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '40px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 700,
    marginBottom: '8px',
    background: 'linear-gradient(to right, var(--secondary), var(--accent))',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '32px',
  },
  chartCard: {
    padding: '32px',
    borderRadius: 'var(--radius-xl)',
    boxShadow: 'var(--shadow-md)',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  chartHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  },
  iconBox: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    background: 'var(--bg-secondary)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.2rem',
  },
  chartTitle: {
    fontSize: '1.4rem',
    fontWeight: 600,
    color: 'var(--text-primary)',
    margin: 0,
  },
  chartWrapper: {
    position: 'relative' as const,
    height: '350px',
    width: '100%',
  }
};
