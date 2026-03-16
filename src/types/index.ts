// System Types

export type TaskCategory = 'Work' | 'Personal' | 'Urgent' | 'Long-Term';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  completed: boolean;
  timeSpent: number; // in seconds
  createdAt: number;
}

export type NoteCategory = 'General' | 'Completed Tasks' | 'Pending Tasks';

export interface Note {
  id: string;
  content: string;
  category: NoteCategory;
  createdAt: number;
}

export interface Goal {
  id: string;
  title: string;
  progress: number;
  target: number;
  deadline: number; // timestamp
  createdAt: number;
}

export type TimerMode = 'simple' | 'pomodoro' | 'focus';

export interface TimerState {
  mode: TimerMode;
  timeLeft: number; // in seconds
  isRunning: boolean;
  pomodoroSessionCount: number;
  isBreak: boolean;
}

export interface Stats {
  totalTimeSpent: number; // across all tasks
  pomodoroSessionsCompleted: number;
}

export type ViewType = 'Dashboard' | 'Tasks' | 'Performance' | 'Notes' | 'Pomodoro' | 'Goals' | 'Revision';
export type ThemeType = 'dark' | 'light';

export interface NotificationInfo {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface UIState {
  theme: ThemeType;
  currentView: ViewType;
  notifications: NotificationInfo[];
  focusModeActive: boolean;
  isSidebarCollapsed: boolean;
}

export interface GlobalState {
  tasks: Task[];
  notes: Note[];
  goals: Goal[];
  currentTaskId: string | null;
  timer: TimerState;
  stats: Stats;
  ui: UIState;
}
