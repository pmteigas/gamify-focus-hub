import React from 'react';
import { UserSettings } from '../types';
import { THEME_OPTIONS, SOUND_OPTIONS, QUOTE_CATEGORIES } from '../constants';

interface SettingsProps {
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onUpdateSettings }) => {
  
  const selectStyle = "w-full bg-gray-700 text-gray-200 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-shadow";

  const handleNumericChange = (key: keyof UserSettings, value: string) => {
    const numericValue = parseInt(value, 10);
    if (!isNaN(numericValue) && numericValue > 0) {
      onUpdateSettings({ [key]: numericValue });
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="theme" className="block text-sm font-medium text-gray-400 mb-1">Tema</label>
        <select
          id="theme"
          value={settings.theme}
          onChange={(e) => onUpdateSettings({ theme: e.target.value })}
          className={selectStyle}
        >
          {THEME_OPTIONS.map(option => (
            <option key={option.id} value={option.id}>{option.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="sound" className="block text-sm font-medium text-gray-400 mb-1">Som do Pomodoro</label>
        <select
          id="sound"
          value={settings.pomodoroSound}
          onChange={(e) => onUpdateSettings({ pomodoroSound: e.target.value })}
          className={selectStyle}
        >
          {SOUND_OPTIONS.map(option => (
            <option key={option.id} value={option.url}>{option.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="quote" className="block text-sm font-medium text-gray-400 mb-1">Categoria da Citação</label>
        <select
          id="quote"
          value={settings.quoteCategory}
          onChange={(e) => onUpdateSettings({ quoteCategory: e.target.value })}
          className={selectStyle}
        >
          {QUOTE_CATEGORIES.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="workDuration" className="block text-sm font-medium text-gray-400 mb-1">Trabalho (min)</label>
          <input
            id="workDuration"
            type="number"
            min="1"
            value={settings.workDuration}
            onChange={(e) => handleNumericChange('workDuration', e.target.value)}
            className={selectStyle}
          />
        </div>
        <div>
          <label htmlFor="breakDuration" className="block text-sm font-medium text-gray-400 mb-1">Descanso (min)</label>
          <input
            id="breakDuration"
            type="number"
            min="1"
            value={settings.breakDuration}
            onChange={(e) => handleNumericChange('breakDuration', e.target.value)}
            className={selectStyle}
          />
        </div>
      </div>
    </div>
  );
};

export default Settings;