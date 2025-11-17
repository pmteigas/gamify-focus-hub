import React, { useState, useEffect, useCallback } from 'react';
import { Task, Priority, Habit, DailyContent, UserSettings, GamificationStats } from './types';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import PomodoroTimer from './components/PomodoroTimer';
import HabitTracker from './components/HabitTracker';
import DailyMotivation from './components/DailyMotivation';
import Gamification from './components/Gamification';
import Settings from './components/Settings';
import { fetchDailyContent, fetchSupportivePhrase } from './services/geminiService';
import { GAMIFICATION_POINTS, LEVEL_THRESHOLDS, THEME_OPTIONS } from './constants';

interface DailyStats {
  completedTasks: number;
  date: string;
}

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [dailyContent, setDailyContent] = useState<DailyContent | null>(null);
  const [supportivePhrase, setSupportivePhrase] = useState<string>('');
  const [gamification, setGamification] = useState<GamificationStats>({ points: 0, level: 1 });
  const [settings, setSettings] = useState<UserSettings>({ 
    theme: 'teal', 
    pomodoroSound: 'https://www.soundjay.com/buttons/sounds/button-16.mp3', 
    quoteCategory: 'Foco',
    workDuration: 25,
    breakDuration: 5,
  });
  
  const getTodayDateString = () => new Date().toISOString().split('T')[0];
  
  const [dailyStats, setDailyStats] = useState<DailyStats>({ completedTasks: 0, date: getTodayDateString() });

  const activeTheme = THEME_OPTIONS.find(t => t.id === settings.theme) || THEME_OPTIONS[0];

  const calculateLevel = (points: number) => {
    let level = 1;
    for (let i = 1; i < LEVEL_THRESHOLDS.length; i++) {
        if (points >= LEVEL_THRESHOLDS[i]) {
            level = i + 1;
        } else {
            break;
        }
    }
    return level;
  };

  const awardPoints = useCallback((amount: number) => {
    setGamification(prev => {
      const newPoints = prev.points + amount;
      const newLevel = calculateLevel(newPoints);
      return { points: newPoints, level: newLevel };
    });
  }, []);

  useEffect(() => {
    const todayStr = getTodayDateString();

    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) setTasks(JSON.parse(savedTasks));

    const savedSettings = localStorage.getItem('settings');
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      setSettings(currentSettings => ({
          ...currentSettings,
          ...parsed,
      }));
    }

    const savedGamification = localStorage.getItem('gamification');
    if(savedGamification) setGamification(JSON.parse(savedGamification));
    
    const savedDailyStats = localStorage.getItem('dailyStats');
    if (savedDailyStats) {
        const parsedStats: DailyStats = JSON.parse(savedDailyStats);
        if (parsedStats.date === todayStr) {
            setDailyStats(parsedStats);
        } else {
            setDailyStats({ completedTasks: 0, date: todayStr });
        }
    }
    
    const savedHabits = localStorage.getItem('habits');
    if (savedHabits) {
        const parsedHabits: Habit[] = JSON.parse(savedHabits);
        const today = new Date();
        const yesterday = new Date();
        yesterday.setDate(today.getDate() - 1);
        
        const updatedHabits = parsedHabits.map(habit => {
            if (habit.lastCompleted) {
                const lastCompletedDate = new Date(habit.lastCompleted);
                const isToday = lastCompletedDate.toISOString().split('T')[0] === today.toISOString().split('T')[0];
                const isYesterday = lastCompletedDate.toISOString().split('T')[0] === yesterday.toISOString().split('T')[0];
                
                if (!isToday && !isYesterday) {
                    return { ...habit, streak: 0 };
                }
            }
            return habit;
        });
        setHabits(updatedHabits);
    }
  }, []);

  useEffect(() => {
    const loadContent = async () => {
        const savedContent = localStorage.getItem('dailyContent');
        const savedDate = localStorage.getItem('dailyContentDate');
        const todayStr = getTodayDateString();

        if (savedContent && savedDate === todayStr) {
            setDailyContent(JSON.parse(savedContent));
        } else {
            const content = await fetchDailyContent(settings.quoteCategory);
            setDailyContent(content);
            localStorage.setItem('dailyContent', JSON.stringify(content));
            localStorage.setItem('dailyContentDate', todayStr);
        }
    };
    loadContent();
  }, [settings.quoteCategory]);


  useEffect(() => { localStorage.setItem('tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('habits', JSON.stringify(habits)); }, [habits]);
  useEffect(() => { localStorage.setItem('gamification', JSON.stringify(gamification)); }, [gamification]);
  useEffect(() => { localStorage.setItem('settings', JSON.stringify(settings)); }, [settings]);
  useEffect(() => { localStorage.setItem('dailyStats', JSON.stringify(dailyStats)); }, [dailyStats]);


  const addTask = (text: string, priority: Priority) => {
    const newTask: Task = { id: crypto.randomUUID(), text, priority, completed: false };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id: string) => {
    let pointsToAward = 0;
    const originalTask = tasks.find(task => task.id === id);
    if (!originalTask) return;

    const isCompleting = !originalTask.completed;

    const newTasks = tasks.map(task => {
        if (task.id === id) {
            if (isCompleting) {
                switch(task.priority) {
                    case Priority.Low: pointsToAward = GAMIFICATION_POINTS.TASK_LOW; break;
                    case Priority.Medium: pointsToAward = GAMIFICATION_POINTS.TASK_MEDIUM; break;
                    case Priority.High: pointsToAward = GAMIFICATION_POINTS.TASK_HIGH; break;
                }
            }
            return { ...task, completed: !task.completed };
        }
        return task;
    });

    setTasks(newTasks);

    if (isCompleting) {
        awardPoints(pointsToAward);
        setDailyStats(prev => ({ ...prev, completedTasks: prev.completedTasks + 1 }));
    } else {
        setDailyStats(prev => ({ ...prev, completedTasks: Math.max(0, prev.completedTasks - 1) }));
    }
  };

  const deleteTask = (id: string) => {
    const taskToDelete = tasks.find(task => task.id === id);
    if (taskToDelete && taskToDelete.completed) {
      setDailyStats(prev => ({ ...prev, completedTasks: Math.max(0, prev.completedTasks - 1) }));
    }
    setTasks(tasks.filter(task => task.id !== id));
  };
  
  const addHabit = (name: string) => {
    const newHabit: Habit = { id: crypto.randomUUID(), name, lastCompleted: null, streak: 0 };
    setHabits([...habits, newHabit]);
  };

  const handleCompleteHabit = useCallback(async (id: string) => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    const todayStr = today.toISOString().split('T')[0];
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    setHabits(habits.map(habit => {
        if (habit.id === id) {
            let newStreak = 1;
            if (habit.lastCompleted === yesterdayStr) {
                newStreak = habit.streak + 1;
            }
            if (newStreak > habit.streak) {
                awardPoints(GAMIFICATION_POINTS.HABIT_STREAK * newStreak);
            } else {
                awardPoints(GAMIFICATION_POINTS.HABIT_STREAK);
            }
            return { ...habit, lastCompleted: todayStr, streak: newStreak };
        }
        return habit;
    }));

    const phrase = await fetchSupportivePhrase();
    setSupportivePhrase(phrase);
    setTimeout(() => setSupportivePhrase(''), 5000);
  }, [habits, awardPoints]);

  const handleWorkCycleCompleted = useCallback(() => {
    awardPoints(GAMIFICATION_POINTS.POMODORO_CYCLE);
  }, [awardPoints]);

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className={`text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${activeTheme.classes.title}`}>
            Hyperfocus Hub
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Sua central de motivação e produtividade.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm">
              <div className="flex justify-between items-center mb-4">
                <h2 className={`text-2xl font-semibold ${activeTheme.classes.header}`}>Lista de Tarefas</h2>
                <div className="text-right">
                    <span className="text-sm text-gray-400">Concluídas Hoje</span>
                    <p className={`text-2xl font-bold ${activeTheme.classes.progress}`}>{dailyStats.completedTasks}</p>
                </div>
              </div>
              <TaskInput onAddTask={addTask} />
              <TaskList tasks={tasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm">
                <h2 className={`text-2xl font-semibold mb-4 ${activeTheme.classes.header}`}>Motivação Diária</h2>
                <DailyMotivation content={dailyContent} />
              </div>
              <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm">
                <h2 className={`text-2xl font-semibold mb-4 ${activeTheme.classes.header}`}>Configurações</h2>
                <Settings settings={settings} onUpdateSettings={updateSettings} />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm">
                <h2 className={`text-2xl font-semibold mb-4 ${activeTheme.classes.header}`}>Gamificação</h2>
                <Gamification stats={gamification} theme={settings.theme} />
            </div>
            <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm">
                <h2 className={`text-2xl font-semibold mb-4 ${activeTheme.classes.header}`}>Foco Total</h2>
                <PomodoroTimer 
                  onWorkCycleCompleted={handleWorkCycleCompleted} 
                  soundUrl={settings.pomodoroSound}
                  theme={settings.theme}
                  workDuration={settings.workDuration * 60}
                  breakDuration={settings.breakDuration * 60}
                />
            </div>
            <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700 backdrop-blur-sm">
              <h2 className={`text-2xl font-semibold mb-4 ${activeTheme.classes.header}`}>Rastreador de Hábitos</h2>
              <HabitTracker 
                habits={habits}
                onAddHabit={addHabit}
                onCompleteHabit={handleCompleteHabit} 
                supportivePhrase={supportivePhrase}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;