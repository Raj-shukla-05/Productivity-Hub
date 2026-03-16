import React, { useEffect, useRef } from 'react';
import { useGlobalState } from '../context/GlobalStateContext';

export const TimerController: React.FC = () => {
  const { state, dispatch } = useGlobalState();
  const { timer } = state;
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timer.isRunning) {
      if (!timerRef.current) {
        timerRef.current = setInterval(() => {
          if (timer.timeLeft > 0) {
            dispatch({ type: 'TICK_TIMER' });
          } else {
            // Timer ran out
            if (timer.mode === 'pomodoro') {
              if (timer.isBreak) {
                // Break ended, start new focus session
                dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Break is over. Back to work!', type: 'info' } });
                dispatch({ type: 'UPDATE_TIMER', payload: { timeLeft: 25 * 60, isBreak: false } }); // Fallback defaults, should read from Pomodoro component if possible, but 25 is safe fallback. In a pro app we'd keep pomo settings in global state. For now user will have to hit reset to use custom times. Let's make it 25.
                dispatch({ type: 'TOGGLE_TIMER' }); // Pause it for them to manually start next session
              } else {
                // Focus session ended, start break
                dispatch({ type: 'INCREMENT_POMODORO_SESSION' });
                dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Focus session complete! Take a break.', type: 'success' } });
                dispatch({ type: 'UPDATE_TIMER', payload: { timeLeft: 5 * 60, isBreak: true } });
                dispatch({ type: 'TOGGLE_TIMER' }); // Pause
              }
            } else {
              // Simple focus ended
              dispatch({ type: 'ADD_NOTIFICATION', payload: { id: Date.now().toString(), message: 'Time is up!', type: 'success' } });
              dispatch({ type: 'RESET_TIMER', payload: 25 * 60 });
            }
          }
        }, 1000);
      }
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [timer.isRunning, timer.timeLeft, timer.mode, timer.isBreak, dispatch]);

  return null; // This is a headless component orchestrating the intervals
};
