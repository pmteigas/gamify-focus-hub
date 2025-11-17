
import React, { useState } from 'react';
import { Priority } from '../types';
import { PRIORITY_OPTIONS } from '../constants';

interface TaskInputProps {
  onAddTask: (text: string, priority: Priority) => void;
}

const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.Medium);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAddTask(text.trim(), priority);
      setText('');
      setPriority(Priority.Medium);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Adicionar nova tarefa..."
        className="flex-grow bg-gray-700 text-gray-200 border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-shadow"
      />
      <div className="flex items-center justify-center sm:justify-start gap-2">
        {PRIORITY_OPTIONS.map(option => (
          <button
            key={option.value}
            type="button"
            onClick={() => setPriority(option.value)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
              priority === option.value
                ? 'bg-teal-500 text-gray-900 ring-2 ring-offset-2 ring-offset-gray-800 ring-teal-500'
                : 'bg-gray-600 hover:bg-gray-500 text-gray-300'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <button
        type="submit"
        className="bg-teal-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 transition-colors"
      >
        Adicionar
      </button>
    </form>
  );
};

export default TaskInput;
