import React, { useState } from 'react';
import { useGlobalState } from '../context/GlobalStateContext';
import type { Goal } from '../types';

export const Goals: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState<number>(10);
  const [newGoalDeadline, setNewGoalDeadline] = useState<string>('');

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim() || newGoalTarget <= 0 || !newGoalDeadline) return;

    const deadlineTimestamp = new Date(newGoalDeadline).getTime();

    const newGoal: Goal = {
      id: Date.now().toString(),
      title: newGoalTitle.trim(),
      target: newGoalTarget,
      progress: 0,
      deadline: deadlineTimestamp,
      createdAt: Date.now()
    };

    dispatch({ type: 'ADD_GOAL', payload: newGoal });
    dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Goal added!', type: 'success' } });
    
    setNewGoalTitle('');
  };

  const updateProgress = (id: string, amount: number) => {
    dispatch({ type: 'UPDATE_GOAL_PROGRESS', payload: { id, amount } });
  };

  const deleteGoal = (id: string) => {
    dispatch({ type: 'DELETE_GOAL', payload: id });
    dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Goal deleted', type: 'info' } });
  };

  // Motivational Logic
  const getMotivationalMessage = () => {
    if (state.goals.length === 0) {
      return "Every great galaxy starts with a single star. Add a goal to begin your journey!";
    }
    const allCompleted = state.goals.every(g => g.progress >= g.target);
    if (allCompleted) {
      return "Incredible! You have conquered all your current goals. Time to set new horizons!";
    }
    const totalProgress = state.goals.reduce((acc, g) => acc + (g.progress / g.target), 0) / state.goals.length;
    if (totalProgress > 0.5) {
      return "You're making stellar progress! Keep pushing forward.";
    }
    return "The universe rewards action. Take a small step towards your goals today.";
  };

  return (
    <div className="animate-fade-in" style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Goal Tracker</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Set targets and watch your progress unfold.</p>
      </header>
      
      <div style={styles.motivationCard} className="glass">
        <i className="fas fa-rocket" style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '12px' }}></i>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Command Center</h3>
        <p style={{ color: 'var(--text-secondary)' }}>{getMotivationalMessage()}</p>
      </div>

      <form onSubmit={handleAddGoal} style={styles.form} className="glass">
        <div style={styles.formRow}>
          <input
            type="text"
            placeholder="Goal Title"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
            style={{ ...styles.input, flex: 2 }}
            required
          />
          <input
            type="number"
            placeholder="Target"
            min="1"
            value={newGoalTarget}
            onChange={(e) => setNewGoalTarget(parseInt(e.target.value) || 0)}
            style={{ ...styles.input, flex: 1 }}
            required
            title="Target number to reach (e.g. 10 books, 5 projects)"
          />
          <input
            type="date"
            value={newGoalDeadline}
            onChange={(e) => setNewGoalDeadline(e.target.value)}
            style={{ ...styles.input, flex: 1 }}
            required
          />
          <button type="submit" style={styles.addBtn}>
            <i className="fas fa-flag-checkered"></i> Add
          </button>
        </div>
      </form>

      <div style={styles.goalsList}>
        {state.goals.map(goal => {
          const progressPercent = Math.min((goal.progress / goal.target) * 100, 100);
          const isCompleted = progressPercent === 100;
          const daysRemaining = Math.max(0, Math.ceil((goal.deadline - Date.now()) / (1000 * 60 * 60 * 24)));
          
          return (
            <div key={goal.id} className="glass" style={{
              ...styles.goalCard,
              borderLeft: isCompleted ? '4px solid var(--success)' : '1px solid var(--border-color)'
            }}>
              <div style={styles.goalHeader}>
                <h3 style={styles.goalTitle}>{goal.title}</h3>
                <span style={{ 
                  ...styles.badge, 
                  background: isCompleted ? 'var(--success-bg)' : daysRemaining < 3 ? 'var(--danger-bg)' : 'var(--primary-light)',
                  color: isCompleted ? 'var(--success)' : daysRemaining < 3 ? 'var(--danger)' : 'var(--primary)'
                }}>
                  {isCompleted ? 'Completed' : `${daysRemaining} days left`}
                </span>
              </div>

              <div style={styles.progressSection}>
                <div style={styles.progressBarBg}>
                  <div style={{
                    ...styles.progressBarFill,
                    width: `${progressPercent}%`,
                    background: isCompleted ? 'var(--success)' : 'linear-gradient(to right, var(--primary), var(--secondary))'
                  }}></div>
                </div>
                <div style={styles.progressText}>
                  <span>{goal.progress} / {goal.target}</span>
                  <span>{Math.round(progressPercent)}%</span>
                </div>
              </div>

              <div style={styles.goalActions}>
                {!isCompleted && (
                  <div style={styles.incrementors}>
                    <button onClick={() => updateProgress(goal.id, -1)} style={styles.iconBtn} disabled={goal.progress <= 0}>
                      <i className="fas fa-minus"></i>
                    </button>
                    <button onClick={() => updateProgress(goal.id, 1)} style={styles.iconBtn}>
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                )}
                <div style={{ flex: 1 }}></div>
                <button onClick={() => deleteGoal(goal.id)} style={{ ...styles.iconBtn, color: 'var(--danger)' }}>
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    maxWidth: '900px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '32px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 700,
    marginBottom: '8px',
    background: 'linear-gradient(to right, var(--success), var(--primary))',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  motivationCard: {
    padding: '24px',
    borderRadius: 'var(--radius-lg)',
    marginBottom: '32px',
    textAlign: 'center' as const,
    border: '1px solid var(--border-color)',
  },
  form: {
    padding: '24px',
    borderRadius: 'var(--radius-lg)',
    marginBottom: '32px',
    boxShadow: 'var(--shadow-sm)',
  },
  formRow: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap' as const,
  },
  input: {
    padding: '12px 16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontSize: '1rem',
    minWidth: '150px',
  },
  addBtn: {
    padding: '12px 24px',
    borderRadius: 'var(--radius-md)',
    background: 'var(--primary)',
    color: 'white',
    fontSize: '1rem',
    fontWeight: 600,
    boxShadow: 'var(--shadow-glow)',
    transition: 'background 0.2s',
  },
  goalsList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
  },
  goalCard: {
    padding: '24px',
    borderRadius: 'var(--radius-md)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  goalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '20px',
  },
  goalTitle: {
    fontSize: '1.3rem',
    fontWeight: 600,
  },
  badge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: 600,
  },
  progressSection: {
    marginBottom: '20px',
  },
  progressBarBg: {
    height: '12px',
    background: 'var(--bg-tertiary)',
    borderRadius: '6px',
    overflow: 'hidden',
    marginBottom: '8px',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: '6px',
    transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  progressText: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    fontWeight: 500,
  },
  goalActions: {
    display: 'flex',
    alignItems: 'center',
  },
  incrementors: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'var(--bg-tertiary)',
    padding: '4px',
    borderRadius: '20px',
  },
  iconBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    transition: 'all 0.2s',
  }
};
