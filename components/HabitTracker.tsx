import React, { useState } from 'react';
import { Habit } from '../types';
import { StreakIcon } from '../constants';

interface HabitTrackerProps {
  habits: Habit[];
  onAddHabit: (name: string) => void;
  onCompleteHabit: (id: string) => void;
  supportivePhrase: string;
}

const HabitItem: React.FC<{ habit: Habit; onComplete: (id: string) => void; }> = ({ habit, onComplete }) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const isCompletedToday = habit.lastCompleted === todayStr;

    return (
        <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-orange-400">
                    <StreakIcon />
                    <span className="font-bold text-lg">{habit.streak}</span>
                </div>
                <span className="text-gray-300">{habit.name}</span>
            </div>
            <button
                onClick={() => onComplete(habit.id)}
                disabled={isCompletedToday}
                className="px-3 py-1 text-sm font-semibold rounded-full transition-all duration-300 disabled:cursor-not-allowed
                enabled:bg-green-600 enabled:hover:bg-green-500
                disabled:bg-gray-600 disabled:text-gray-400"
            >
                {isCompletedToday ? '✓' : 'Feito'}
            </button>
        </div>
    );
};

const HabitTracker: React.FC<HabitTrackerProps> = ({ habits, onAddHabit, onCompleteHabit, supportivePhrase }) => {
    const [newHabitName, setNewHabitName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newHabitName.trim()) {
            onAddHabit(newHabitName.trim());
            setNewHabitName('');
        }
    };

    return (
        <div className="flex flex-col space-y-4">
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={newHabitName}
                    onChange={(e) => setNewHabitName(e.target.value)}
                    placeholder="Adicionar novo hábito..."
                    className="flex-grow bg-gray-700 text-gray-200 border border-gray-600 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-shadow"
                />
                <button
                    type="submit"
                    className="bg-teal-600 text-white font-semibold px-4 py-1.5 rounded-lg hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 transition-colors"
                >
                    +
                </button>
            </form>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {habits.length > 0 ? (
                    habits.map(habit => (
                        <HabitItem key={habit.id} habit={habit} onComplete={onCompleteHabit} />
                    ))
                ) : (
                    <p className="text-center text-gray-500 pt-4 text-sm">Crie seu primeiro hábito para começar!</p>
                )}
            </div>

            {supportivePhrase && (
                <div className="p-3 bg-teal-900/70 text-teal-200 rounded-lg text-sm transition-opacity duration-500 text-center">
                    <p>{supportivePhrase}</p>
                </div>
            )}
        </div>
    );
};

export default HabitTracker;