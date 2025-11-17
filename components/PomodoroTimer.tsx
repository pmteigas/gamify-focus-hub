import React, { useState, useEffect, useRef, useCallback } from 'react';
import { THEME_OPTIONS } from '../constants';

type TimerMode = 'work' | 'break';

interface PomodoroTimerProps {
  onWorkCycleCompleted: () => void;
  soundUrl: string;
  theme: string;
  workDuration: number; // in seconds
  breakDuration: number; // in seconds
}

const PomodoroTimer: React.FC<PomodoroTimerProps> = ({ onWorkCycleCompleted, soundUrl, theme, workDuration, breakDuration }) => {
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeRemaining, setTimeRemaining] = useState(workDuration);
  const [isActive, setIsActive] = useState(false);
  const [completedCycles, setCompletedCycles] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const activeTheme = THEME_OPTIONS.find(t => t.id === theme) || THEME_OPTIONS[0];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const switchMode = useCallback((completed: boolean) => {
    setIsActive(false);
    if (mode === 'work') {
      if (completed) {
        onWorkCycleCompleted();
        setCompletedCycles(prev => prev + 1);
      }
      setMode('break');
      setTimeRemaining(breakDuration);
    } else {
      setMode('work');
      setTimeRemaining(workDuration);
    }
  }, [mode, onWorkCycleCompleted, workDuration, breakDuration]);

  useEffect(() => {
    if (!isActive) {
      setTimeRemaining(mode === 'work' ? workDuration : breakDuration);
    }
  }, [workDuration, breakDuration, mode, isActive]);

  useEffect(() => {
    if (isActive && timeRemaining > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (isActive && timeRemaining === 0) {
      new Audio(soundUrl).play();
      switchMode(true);
    }
     else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, timeRemaining, switchMode, soundUrl]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsActive(false);
    setMode('work');
    setTimeRemaining(workDuration);
    setCompletedCycles(0);
  };

  const progress = (mode === 'work' ? workDuration - timeRemaining : breakDuration - timeRemaining) / (mode === 'work' ? workDuration : breakDuration);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-48 w-48">
          <svg className="h-full w-full" viewBox="0 0 100 100">
              <circle
                  className="text-gray-700"
                  strokeWidth="7"
                  stroke="currentColor"
                  fill="transparent"
                  r="45"
                  cx="50"
                  cy="50"
              />
              <circle
                  className={`${mode === 'work' ? activeTheme.classes.progress : "text-orange-500"} ${isActive ? 'timer-pulse' : ''}`}
                  strokeWidth="7"
                  strokeDasharray={2 * Math.PI * 45}
                  strokeDashoffset={(2 * Math.PI * 45) * (1 - progress)}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="45"
                  cx="50"
                  cy="50"
                  transform="rotate(-90 50 50)"
                  style={{ transition: 'stroke-dashoffset 0.5s' }}
              />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold tracking-tighter">{formatTime(timeRemaining)}</span>
              <span className="text-sm text-gray-400 uppercase tracking-widest">{mode === 'work' ? 'Trabalho' : 'Descanso'}</span>
          </div>
      </div>
      
      <div className="flex space-x-4 mt-6">
        <button
          onClick={toggleTimer}
          className={`w-32 px-4 py-2 text-lg font-semibold rounded-lg transition-colors duration-300 ${
            isActive
              ? 'bg-yellow-600 hover:bg-yellow-500'
              : mode === 'work'
              ? activeTheme.classes.button
              : 'bg-orange-600 hover:bg-orange-500'
          }`}
        >
          {isActive ? 'Pausar' : 'Iniciar'}
        </button>
        <button onClick={resetTimer} className="px-4 py-2 font-semibold bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors">
          Resetar
        </button>
      </div>
      <div className="mt-4 text-center">
        <p className="text-gray-400 text-sm">
          Ciclos completos: <span className={`font-bold text-base ${activeTheme.classes.progress}`}>{completedCycles}</span>
        </p>
      </div>
    </div>
  );
};

export default PomodoroTimer;