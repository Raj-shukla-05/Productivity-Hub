import React, { useState } from 'react';
import { useGlobalState } from '../context/GlobalStateContext';
import type { Task, TaskCategory } from '../types';

export const Tasks: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<TaskCategory>('Work');
  const [filter, setFilter] = useState<TaskCategory | 'All'>('All');

  const categories: TaskCategory[] = ['Work', 'Personal', 'Urgent', 'Long-Term'];

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      completed: false,
      timeSpent: 0,
      createdAt: Date.now(),
    };

    dispatch({ type: 'ADD_TASK', payload: newTask });
    dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Task added successfully', type: 'success' } });
    setNewTaskTitle('');
  };

  const toggleCompletion = (id: string) => {
    dispatch({ type: 'TOGGLE_TASK_COMPLETION', payload: id });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
    dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Task deleted', type: 'info' } });
  };

  const setAsCurrentTask = (id: string) => {
    dispatch({ type: 'SET_CURRENT_TASK', payload: id });
    dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Task set as active', type: 'success' } });
  };

  const filteredTasks = state.tasks
    .filter(t => filter === 'All' || t.category === filter)
    .sort((a, b) => Number(a.completed) - Number(b.completed) || b.createdAt - a.createdAt);

  const getCategoryColor = (cat: TaskCategory) => {
    switch(cat) {
      case 'Urgent': return 'var(--danger)';
      case 'Work': return 'var(--primary)';
      case 'Personal': return 'var(--secondary)';
      case 'Long-Term': return 'var(--success)';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <div className="animate-fade-in" style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Tasks Master</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Manage your goals and focus.</p>
      </header>

      <form onSubmit={handleAddTask} style={styles.form} className="glass">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          style={styles.input}
        />
        <select 
          value={newTaskCategory} 
          onChange={(e) => setNewTaskCategory(e.target.value as TaskCategory)}
          style={styles.select}
        >
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <button type="submit" style={styles.addBtn}>
          <i className="fas fa-plus"></i> Add
        </button>
      </form>

      <div style={styles.filterSection}>
        <button 
          onClick={() => setFilter('All')}
          style={{ ...styles.filterBtn, ...(filter === 'All' ? styles.filterBtnActive : {}) }}
        >
          All
        </button>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            style={{ ...styles.filterBtn, ...(filter === cat ? styles.filterBtnActive : {}) }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={styles.taskList}>
        {filteredTasks.length === 0 ? (
          <div style={styles.emptyState}>No tasks found in this category. Navigate your galaxy!</div>
        ) : (
          filteredTasks.map(task => {
            const isCurrent = state.currentTaskId === task.id;
            return (
              <div key={task.id} className="glass" style={{
                ...styles.taskCard,
                opacity: task.completed ? 0.6 : 1,
                borderLeft: isCurrent ? '4px solid var(--primary)' : '1px solid var(--border-color)'
              }}>
                <div style={styles.taskMain}>
                  <button onClick={() => toggleCompletion(task.id)} style={styles.checkBtn}>
                    <i className={task.completed ? "fas fa-check-circle" : "far fa-circle"} 
                       style={{ color: task.completed ? 'var(--success)' : 'var(--text-muted)', fontSize: '1.4rem' }}></i>
                  </button>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ ...styles.taskTitle, textDecoration: task.completed ? 'line-through' : 'none' }}>
                      {task.title}
                    </h3>
                    <div style={styles.taskMeta}>
                      <span style={{ ...styles.badge, backgroundColor: getCategoryColor(task.category) + '22', color: getCategoryColor(task.category) }}>
                        {task.category}
                      </span>
                      <span style={styles.timeSpent}>
                        <i className="fas fa-stopwatch"></i> {Math.floor(task.timeSpent / 60)}m spent
                      </span>
                      {isCurrent && (
                        <span style={{ ...styles.badge, backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                          <i className="fas fa-star" style={{ marginRight: '4px' }}></i> Active Target
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div style={styles.taskActions}>
                  {!task.completed && !isCurrent && (
                    <button onClick={() => setAsCurrentTask(task.id)} style={styles.actionBtn} title="Set as Active">
                      <i className="fas fa-crosshairs"></i>
                    </button>
                  )}
                  <button onClick={() => deleteTask(task.id)} style={{ ...styles.actionBtn, color: 'var(--danger)' }} title="Delete">
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '32px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 700,
    marginBottom: '8px',
    background: 'linear-gradient(to right, var(--text-primary), var(--text-secondary))',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  form: {
    display: 'flex',
    gap: '12px',
    padding: '20px',
    borderRadius: 'var(--radius-lg)',
    marginBottom: '32px',
    boxShadow: 'var(--shadow-sm)',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontSize: '1rem',
  },
  select: {
    padding: '12px 16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontSize: '1rem',
    cursor: 'pointer',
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
  filterSection: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
    overflowX: 'auto' as const,
    paddingBottom: '8px',
  },
  filterBtn: {
    padding: '8px 16px',
    borderRadius: '20px',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    fontWeight: 500,
    border: '1px solid var(--border-color)',
    whiteSpace: 'nowrap' as const,
  },
  filterBtnActive: {
    background: 'var(--primary-light)',
    color: 'var(--primary)',
    borderColor: 'var(--primary)',
  },
  taskList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '16px',
  },
  taskCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px',
    borderRadius: 'var(--radius-md)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  taskMain: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    flex: 1,
  },
  checkBtn: {
    marginTop: '2px',
  },
  taskTitle: {
    fontSize: '1.2rem',
    fontWeight: 500,
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  taskMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap' as const,
  },
  badge: {
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase' as const,
  },
  timeSpent: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  taskActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  actionBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    transition: 'background 0.2s, color 0.2s',
  },
  emptyState: {
    textAlign: 'center' as const,
    padding: '40px',
    color: 'var(--text-muted)',
    fontSize: '1.1rem',
    background: 'var(--bg-secondary)',
    borderRadius: 'var(--radius-lg)',
    border: '1px dashed var(--border-color)',
  }
};
