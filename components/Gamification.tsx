import React from 'react';
import { GamificationStats } from '../types';
import { LEVEL_THRESHOLDS, TrophyIcon, THEME_OPTIONS } from '../constants';

interface GamificationProps {
  stats: GamificationStats;
  theme: string;
}

const Gamification: React.FC<GamificationProps> = ({ stats, theme }) => {
  const activeTheme = THEME_OPTIONS.find(t => t.id === theme) || THEME_OPTIONS[0];

  const currentLevel = stats.level;
  const currentLevelPoints = LEVEL_THRESHOLDS[currentLevel - 1] || 0;
  const nextLevelPoints = LEVEL_THRESHOLDS[currentLevel] || (LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1] + 5000);
  
  const pointsInLevel = stats.points - currentLevelPoints;
  const pointsForNextLevel = nextLevelPoints - currentLevelPoints;
  const progress = pointsForNextLevel > 0 ? (pointsInLevel / pointsForNextLevel) * 100 : 100;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-full bg-yellow-900/50 ${activeTheme.classes.progress}`}>
          <TrophyIcon className="h-8 w-8 text-yellow-400" />
        </div>
        <div>
          <p className="font-bold text-2xl text-yellow-300">Nível {stats.level}</p>
          <p className="text-sm text-gray-400">{stats.points.toLocaleString('pt-BR')} Pontos</p>
        </div>
      </div>
      <div>
        <div className="flex justify-between text-xs text-gray-400 mb-1">
          <span>{pointsInLevel.toLocaleString('pt-BR')} XP</span>
          <span>{pointsForNextLevel.toLocaleString('pt-BR')} XP p/ Nível {stats.level + 1}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div 
            className={`h-2.5 rounded-full ${activeTheme.classes.button}`}
            style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Gamification;