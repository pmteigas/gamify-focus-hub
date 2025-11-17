export enum Priority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
}

export interface Task {
  id: string;
  text: string;
  priority: Priority;
  completed: boolean;
}

export interface Habit {
  id: string;
  name: string;
  lastCompleted: string | null;
  streak: number;
}

export interface DailyContent {
  quote: string;
  link: {
    title: string;
    url: string;
  };
}

export interface UserSettings {
    theme: string;
    pomodoroSound: string;
    quoteCategory: string;
    workDuration: number;
    breakDuration: number;
}

export interface GamificationStats {
    points: number;
    level: number;
}