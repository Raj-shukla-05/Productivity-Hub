import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { GlobalState, Task, Note, Goal, TimerMode, ViewType, NotificationInfo } from '../types';

// Initial state definition
const initialTimerState = {
  mode: 'simple' as TimerMode,
  timeLeft: 25 * 60,
  isRunning: false,
  pomodoroSessionCount: 0,
  isBreak: false,
};

const initialState: GlobalState = {
  tasks: [],
  notes: [],
  goals: [],
  currentTaskId: null,
  timer: initialTimerState,
  stats: { totalTimeSpent: 0, pomodoroSessionsCompleted: 0 },
  ui: {
    theme: 'dark',
    currentView: 'Dashboard',
    notifications: [],
    focusModeActive: false,
    isSidebarCollapsed: false,
  },
};

// Actions definition
export type Action =
  | { type: 'LOAD_STATE'; payload: GlobalState }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_CURRENT_TASK'; payload: string | null }
  | { type: 'TOGGLE_TASK_COMPLETION'; payload: string }
  | { type: 'ADD_TIME_TO_TASK'; payload: { taskId: string; time: number } }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: string }
  | { type: 'ADD_GOAL'; payload: Goal }
  | { type: 'UPDATE_GOAL_PROGRESS'; payload: { id: string; amount: number } }
  | { type: 'DELETE_GOAL'; payload: string }
  | { type: 'SET_TIMER_MODE'; payload: TimerMode }
  | { type: 'UPDATE_TIMER'; payload: { timeLeft: number; isBreak?: boolean } }
  | { type: 'TICK_TIMER' }
  | { type: 'TOGGLE_TIMER' }
  | { type: 'RESET_TIMER'; payload: number } // passing default time
  | { type: 'INCREMENT_POMODORO_SESSION' }
  | { type: 'SET_VIEW'; payload: ViewType }
  | { type: 'TOGGLE_THEME' }
  | { type: 'ADD_NOTIFICATION'; payload: NotificationInfo }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'TOGGLE_FOCUS_MODE'; payload: boolean }
  | { type: 'TOGGLE_SIDEBAR' };

// Reducer function
function globalReducer(state: GlobalState, action: Action): GlobalState {
  switch (action.type) {
    case 'LOAD_STATE':
      // Merge loaded state with current initial state to ensure new properties exist
      return { 
        ...initialState, 
        ...action.payload,
        // Ensure UI state doesn't trap user in a weird view or running timer on reload
        timer: { ...action.payload.timer, isRunning: false },
        ui: { ...action.payload.ui, focusModeActive: false, notifications: [] } 
      };

    // TASK ACTIONS
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.payload.id ? action.payload : t)),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
        currentTaskId: state.currentTaskId === action.payload ? null : state.currentTaskId,
      };
    case 'SET_CURRENT_TASK':
      return { ...state, currentTaskId: action.payload };
    case 'TOGGLE_TASK_COMPLETION':
      return {
        ...state,
        tasks: state.tasks.map(t => 
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        )
      };
    case 'ADD_TIME_TO_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload.taskId ? { ...t, timeSpent: t.timeSpent + action.payload.time } : t
        ),
        stats: {
          ...state.stats,
          totalTimeSpent: state.stats.totalTimeSpent + action.payload.time
        }
      };

    // NOTE ACTIONS
    case 'ADD_NOTE':
      return { ...state, notes: [...state.notes, action.payload] };
    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter((n) => n.id !== action.payload) };

    // GOAL ACTIONS
    case 'ADD_GOAL':
      return { ...state, goals: [...state.goals, action.payload] };
    case 'UPDATE_GOAL_PROGRESS':
      return {
        ...state,
        goals: state.goals.map((g) => {
          if (g.id === action.payload.id) {
            const newProgress = Math.min(Math.max(0, g.progress + action.payload.amount), g.target);
            return { ...g, progress: newProgress };
          }
          return g;
        }),
      };
    case 'DELETE_GOAL':
      return { ...state, goals: state.goals.filter((g) => g.id !== action.payload) };

    // TIMER ACTIONS
    case 'SET_TIMER_MODE':
      return { ...state, timer: { ...state.timer, mode: action.payload, isRunning: false } };
    case 'UPDATE_TIMER':
      return { 
        ...state, 
        timer: { 
          ...state.timer, 
          timeLeft: action.payload.timeLeft,
          isBreak: action.payload.isBreak !== undefined ? action.payload.isBreak : state.timer.isBreak
        } 
      };
    case 'TICK_TIMER':
      if (state.timer.timeLeft <= 0) return state;
      const nextTimeLeft = state.timer.timeLeft - 1;
      
      // Update task time spent only if we are not in a Pomodoro break
      const isWorking = !(state.timer.mode === 'pomodoro' && state.timer.isBreak);
      
      const updatedTasks = isWorking && state.currentTaskId 
        ? state.tasks.map(t => t.id === state.currentTaskId ? { ...t, timeSpent: t.timeSpent + 1 } : t)
        : state.tasks;
        
      const updatedStats = isWorking && state.currentTaskId
        ? { ...state.stats, totalTimeSpent: state.stats.totalTimeSpent + 1 }
        : state.stats;

      return {
        ...state,
        timer: { ...state.timer, timeLeft: nextTimeLeft },
        tasks: updatedTasks,
        stats: updatedStats
      };
    case 'TOGGLE_TIMER':
      return { ...state, timer: { ...state.timer, isRunning: !state.timer.isRunning } };
    case 'RESET_TIMER':
      return { ...state, timer: { ...state.timer, isRunning: false, timeLeft: action.payload } };
    case 'INCREMENT_POMODORO_SESSION':
      return {
        ...state,
        timer: { ...state.timer, pomodoroSessionCount: state.timer.pomodoroSessionCount + 1 },
        stats: { ...state.stats, pomodoroSessionsCompleted: state.stats.pomodoroSessionsCompleted + 1 }
      };

    // UI ACTIONS
    case 'SET_VIEW':
      return { ...state, ui: { ...state.ui, currentView: action.payload } };
    case 'TOGGLE_THEME':
      return { ...state, ui: { ...state.ui, theme: state.ui.theme === 'dark' ? 'light' : 'dark' } };
    case 'ADD_NOTIFICATION':
      return { ...state, ui: { ...state.ui, notifications: [...state.ui.notifications, action.payload] } };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        ui: { ...state.ui, notifications: state.ui.notifications.filter((n) => n.id !== action.payload) },
      };
    case 'TOGGLE_FOCUS_MODE':
      return { ...state, ui: { ...state.ui, focusModeActive: action.payload } };
    case 'TOGGLE_SIDEBAR':
      return { ...state, ui: { ...state.ui, isSidebarCollapsed: !state.ui.isSidebarCollapsed } };

    default:
      return state;
  }
}

// Context creation
const GlobalStateContext = createContext<{
  state: GlobalState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

const STORAGE_KEY = 'productivity_galaxy_state';

export const GlobalStateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(globalReducer, initialState);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load state on mount
  useEffect(() => {
    try {
      const savedState = localStorage.getItem(STORAGE_KEY);
      if (savedState) {
        const parsed = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      }
    } catch (e) {
      console.error('Failed to load state from localStorage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save state on change
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      // Update data-theme on HTML element
      document.documentElement.setAttribute('data-theme', state.ui.theme);
    } catch (e) {
      console.error('Failed to save state to localStorage', e);
    }
  }, [state, isLoaded]);

  // Expose an imperative API if needed, but context is better.
  return (
    <GlobalStateContext.Provider value={{ state, dispatch }}>
      {children}
    </GlobalStateContext.Provider>
  );
};

export const useGlobalState = () => {
  const context = useContext(GlobalStateContext);
  if (!context) {
    throw new Error('useGlobalState must be used within a GlobalStateProvider');
  }
  return context;
};
