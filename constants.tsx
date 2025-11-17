import { Priority } from './types';

export const PRIORITY_CLASSES: Record<Priority, { bg: string; text: string; border: string }> = {
  [Priority.High]: { bg: 'bg-red-900/50', text: 'text-red-300', border: 'border-red-500' },
  [Priority.Medium]: { bg: 'bg-yellow-900/50', text: 'text-yellow-300', border: 'border-yellow-500' },
  [Priority.Low]: { bg: 'bg-green-900/50', text: 'text-green-300', border: 'border-green-500' },
};

export const PRIORITY_OPTIONS = [
  { value: Priority.High, label: 'Alta' },
  { value: Priority.Medium, label: 'Média' },
  { value: Priority.Low, label: 'Baixa' },
];

export const GAMIFICATION_POINTS = {
  TASK_LOW: 5,
  TASK_MEDIUM: 10,
  TASK_HIGH: 15,
  POMODORO_CYCLE: 20,
  HABIT_STREAK: 50,
};

export const LEVEL_THRESHOLDS = [0, 100, 250, 500, 1000, 2000, 4000, 8000, 16000, 32000];

export const THEME_OPTIONS = [
    { id: 'teal', name: 'Padrão (Teal)', classes: { title: 'from-teal-400 to-blue-500', header: 'text-teal-300', button: 'bg-teal-600 hover:bg-teal-500', ring: 'ring-teal-500', progress: 'text-teal-500' } },
    { id: 'orange', name: 'Pôr do Sol (Laranja)', classes: { title: 'from-orange-400 to-red-500', header: 'text-orange-300', button: 'bg-orange-600 hover:bg-orange-500', ring: 'ring-orange-500', progress: 'text-orange-500' } },
    { id: 'green', name: 'Floresta (Verde)', classes: { title: 'from-green-400 to-emerald-500', header: 'text-green-300', button: 'bg-green-600 hover:bg-green-500', ring: 'ring-green-500', progress: 'text-green-500' } },
];

export const SOUND_OPTIONS = [
    { id: 'sound1', name: 'Padrão', url: 'https://www.soundjay.com/buttons/sounds/button-16.mp3' },
    { id: 'sound2', name: 'Clique', url: 'https://www.soundjay.com/buttons/sounds/button-20.mp3' },
    { id: 'sound3', name: 'Notificação', url: 'https://www.soundjay.com/notification/sounds/notification-2.mp3' },
];

export const QUOTE_CATEGORIES = ['Foco', 'Perseverança', 'Criatividade', 'Superação'];


// ICONS
export const QuoteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
    </svg>
);

export const LinkIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
);

export const StreakIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.014A8.003 8.003 0 0112 3c2.396 0 4.643.91 6.343 2.563M12 12V3m0 9c-2.036 0-4-.5-4-3s1.964-3 4-3 4 .5 4 3-1.964 3-4 3z" />
    </svg>
);

export const TrophyIcon = ({ className = "h-6 w-6" }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 00-14 0m14 0a7 7 0 01-14 0" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 21h6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 11v10" />
    </svg>
);


export const SettingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);