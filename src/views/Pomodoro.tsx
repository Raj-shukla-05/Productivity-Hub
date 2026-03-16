import React, { useState } from 'react';
import { useGlobalState } from '../context/GlobalStateContext';
import type { TimerMode } from '../types';

export const Pomodoro: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  const { timer, currentTaskId, tasks } = state;

  const currentTask = tasks.find(t => t.id === currentTaskId);

  // Local settings for Pomodoro mode
  const [pomoFocus, setPomoFocus] = useState(25);
  const [pomoBreak, setPomoBreak] = useState(5);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleModeChange = (mode: TimerMode) => {
    dispatch({ type: 'SET_TIMER_MODE', payload: mode });
    if (mode === 'simple' || mode === 'focus') {
      dispatch({ type: 'RESET_TIMER', payload: 25 * 60 });
      dispatch({ type: 'UPDATE_TIMER', payload: { timeLeft: 25 * 60, isBreak: false } });
    } else {
      dispatch({ type: 'RESET_TIMER', payload: pomoFocus * 60 });
      dispatch({ type: 'UPDATE_TIMER', payload: { timeLeft: pomoFocus * 60, isBreak: false } });
    }
  };

  const toggleTimer = () => {
    if (!currentTask) {
      dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Please select an Active Task first!', type: 'error' } });
      return;
    }
    dispatch({ type: 'TOGGLE_TIMER' });
  };

  const resetTimer = () => {
    if (timer.mode === 'pomodoro') {
      dispatch({ type: 'RESET_TIMER', payload: timer.isBreak ? pomoBreak * 60 : pomoFocus * 60 });
    } else {
      dispatch({ type: 'RESET_TIMER', payload: 25 * 60 });
    }
  };

  const enterFocusMode = () => {
    if (!currentTask) {
      dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Please select an Active Task first!', type: 'error' } });
      return;
    }
    handleModeChange('focus');
    dispatch({ type: 'TOGGLE_FOCUS_MODE', payload: true });
  };

  const totalDuration = timer.mode === 'pomodoro' 
    ? (timer.isBreak ? pomoBreak * 60 : pomoFocus * 60)
    : 25 * 60;
  
  const progressPercent = 100 - (timer.timeLeft / totalDuration) * 100;
  
  // Circular ring variables
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <div className="animate-fade-in" style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Time Engine</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Master your focus, master your galaxy.</p>
      </header>

      {/* Active Task Indicator */}
      <div className="glass" style={styles.activeTaskSection}>
        <h3 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>TARGET LOCKED</h3>
        {currentTask ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <i className="fas fa-crosshairs" style={{ color: 'var(--primary)', fontSize: '1.5rem', animation: timer.isRunning ? 'spin 4s linear infinite' : 'none' }}></i>
            <div>
              <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', margin: 0 }}>{currentTask.title}</h2>
              <span style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>{Math.floor(currentTask.timeSpent / 60)}m spent</span>
            </div>
          </div>
        ) : (
          <p style={{ color: 'var(--danger)', margin: 0, fontWeight: 500 }}>
            <i className="fas fa-exclamation-triangle"></i> No active task. Go to Tasks view to select one.
          </p>
        )}
      </div>

      {/* Mode Selector */}
      <div style={styles.modeSelector}>
        {(['simple', 'pomodoro'] as TimerMode[]).map(mode => (
          <button
            key={mode}
            onClick={() => handleModeChange(mode)}
            style={{
              ...styles.modeBtn,
              background: timer.mode === mode ? 'var(--primary)' : 'var(--bg-tertiary)',
              color: timer.mode === mode ? 'white' : 'var(--text-secondary)',
            }}
          >
            {mode === 'simple' ? 'Simple Timer' : 'Pomodoro'}
          </button>
        ))}
      </div>

      {/* Timer Display */}
      <div className="glass" style={styles.timerCard}>
        <div style={styles.circularTimerContainer}>
          <svg width="300" height="300" viewBox="0 0 300 300" style={styles.circularSvg}>
            <circle
              cx="150" cy="150" r={radius}
              stroke="var(--border-color)"
              strokeWidth="6"
              fill="none"
            />
            <circle
              cx="150" cy="150" r={radius}
              stroke={timer.isBreak ? 'var(--success)' : 'var(--primary)'}
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.5s', filter: 'drop-shadow(0 0 8px rgba(168,85,247,0.4))' }}
              transform="rotate(-90 150 150)"
            />
          </svg>
          <div style={styles.timerDisplayContainer}>
            <div style={styles.timerDisplay}>
              {formatTime(timer.timeLeft)}
            </div>
            {timer.mode === 'pomodoro' && (
              <div style={styles.pomoStatus}>
                <span style={{ color: timer.isBreak ? 'var(--success)' : 'var(--accent)', fontWeight: 600 }}>
                  {timer.isBreak ? 'REST PHASE' : 'FOCUS PHASE'}
                </span>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>Sessions: {timer.pomodoroSessionCount}</div>
              </div>
            )}
          </div>
        </div>

        <div style={styles.controls}>
          <button onClick={toggleTimer} style={styles.controlBtnMain}>
            <i className={timer.isRunning ? "fas fa-pause" : "fas fa-play"}></i>
            {timer.isRunning ? 'Pause' : 'Start'}
          </button>
          <button onClick={resetTimer} style={styles.controlBtnSecondary}>
            <i className="fas fa-undo"></i> Reset
          </button>
        </div>

        <button onClick={enterFocusMode} style={styles.focusModeBtn}>
          <i className="fas fa-expand"></i> Enter Immersive Focus Mode
        </button>
      </div>

      {/* Pomodoro Settings */}
      {timer.mode === 'pomodoro' && (
        <div className="glass" style={styles.settingsCard}>
          <h3 style={{ marginBottom: '16px', fontSize: '1.2rem' }}>Pomodoro Config</h3>
          <div style={{ display: 'flex', gap: '24px' }}>
            <div>
              <label style={styles.label}>Focus (min)</label>
              <input 
                type="number" 
                value={pomoFocus} 
                onChange={(e) => setPomoFocus(parseInt(e.target.value) || 25)}
                style={styles.input}
              />
            </div>
            <div>
              <label style={styles.label}>Break (min)</label>
              <input 
                type="number" 
                value={pomoBreak} 
                onChange={(e) => setPomoBreak(parseInt(e.target.value) || 5)}
                style={styles.input}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button 
                onClick={() => {
                  dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Settings applied', type: 'success' } });
                  resetTimer();
                }}
                style={styles.applyBtn}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    maxWidth: '800px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
  },
  header: {
    marginBottom: '40px',
    textAlign: 'center' as const,
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 700,
    marginBottom: '8px',
    background: 'linear-gradient(to right, var(--primary), var(--accent))',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  activeTaskSection: {
    width: '100%',
    padding: '20px',
    borderRadius: 'var(--radius-md)',
    marginBottom: '32px',
    borderLeft: '4px solid var(--primary)',
  },
  modeSelector: {
    display: 'flex',
    gap: '12px',
    marginBottom: '32px',
    background: 'var(--bg-tertiary)',
    padding: '6px',
    borderRadius: '30px',
  },
  modeBtn: {
    padding: '10px 24px',
    borderRadius: '24px',
    fontWeight: 600,
    fontSize: '1rem',
    transition: 'all 0.2s',
  },
  timerCard: {
    width: '100%',
    padding: '48px 24px',
    borderRadius: 'calc(var(--radius-xl) * 1.5)',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    boxShadow: 'var(--shadow-md)',
    position: 'relative' as const,
    overflow: 'hidden' as const,
  },
  circularTimerContainer: {
    position: 'relative' as const,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '300px',
    height: '300px',
    marginBottom: '40px',
  },
  circularSvg: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
  },
  timerDisplayContainer: {
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative' as const,
    zIndex: 1,
  },
  timerDisplay: {
    fontSize: '4.5rem',
    fontWeight: 800,
    letterSpacing: '2px',
    lineHeight: 1,
    fontVariantNumeric: 'tabular-nums',
    textShadow: '0 0 20px rgba(168, 85, 247, 0.4)',
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  pomoStatus: {
    textAlign: 'center' as const,
    fontSize: '1.1rem',
  },
  controls: {
    display: 'flex',
    gap: '20px',
    marginBottom: '40px',
  },
  controlBtnMain: {
    padding: '16px 48px',
    borderRadius: '30px',
    background: 'var(--text-primary)',
    color: 'var(--bg-color)',
    fontSize: '1.2rem',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    boxShadow: '0 10px 25px rgba(255,255,255,0.1)',
    transition: 'transform 0.2s',
  },
  controlBtnSecondary: {
    padding: '16px 32px',
    borderRadius: '30px',
    background: 'var(--bg-tertiary)',
    color: 'var(--text-primary)',
    fontSize: '1.2rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    border: '1px solid var(--border-color)',
    transition: 'background 0.2s',
  },
  focusModeBtn: {
    padding: '12px 24px',
    borderRadius: 'var(--radius-md)',
    background: 'linear-gradient(45deg, var(--secondary), var(--accent))',
    color: 'white',
    fontWeight: 600,
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 4px 15px rgba(236, 72, 153, 0.3)',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  settingsCard: {
    marginTop: '32px',
    width: '100%',
    padding: '24px',
    borderRadius: 'var(--radius-lg)',
  },
  label: {
    display: 'block',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '10px 16px',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--border-color)',
    background: 'var(--bg-secondary)',
    color: 'var(--text-primary)',
    fontSize: '1rem',
  },
  applyBtn: {
    padding: '10px 24px',
    borderRadius: 'var(--radius-md)',
    background: 'var(--primary-light)',
    color: 'var(--primary)',
    fontWeight: 600,
    border: '1px solid var(--primary)',
  }
};
