import React, { useState } from 'react';
import { Task, Priority } from '../types';
import { PRIORITY_CLASSES } from '../constants';

interface TaskItemProps {
  task: Task;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const PriorityPill: React.FC<{ priority: Priority }> = ({ priority }) => {
    const { bg, text } = PRIORITY_CLASSES[priority];
    const label = {
        [Priority.High]: 'Alta',
        [Priority.Medium]: 'Média',
        [Priority.Low]: 'Baixa',
    }[priority];
    return (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${bg} ${text}`}>
            {label}
        </span>
    );
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleTask, onDeleteTask }) => {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const { border } = PRIORITY_CLASSES[task.priority];
  const isCompleted = task.completed;

  const handleDeleteClick = () => {
    setShowConfirmDelete(true);
  };

  const handleConfirmDelete = () => {
    onDeleteTask(task.id);
    setShowConfirmDelete(false);
  };

  const handleCancelDelete = () => {
    setShowConfirmDelete(false);
  };

  return (
    <>
      <div
        className={`flex items-center p-3 bg-gray-800 rounded-lg border-l-4 transition-all duration-300 group ${
          isCompleted 
          ? 'border-teal-500 bg-gray-800/50 opacity-70' 
          : `${border} hover:bg-gray-700/50`
        }`}
      >
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggleTask(task.id)}
          className="form-checkbox h-5 w-5 text-teal-500 bg-gray-700 border-gray-600 rounded focus:ring-teal-500 cursor-pointer"
        />
        <span
          className={`ml-4 flex-grow text-gray-300 ${isCompleted ? 'line-through text-gray-500' : ''}`}
        >
          {task.text}
        </span>
        <div className="flex items-center gap-3 ml-4">
          {!isCompleted && <PriorityPill priority={task.priority} />}
          <button
            onClick={handleDeleteClick}
            className="text-gray-500 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label={`Apagar tarefa: ${task.text}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {showConfirmDelete && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-dialog-title"
        >
          <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700 max-w-sm w-full m-4">
            <h3 id="delete-dialog-title" className="text-lg font-semibold text-white mb-3">Confirmar Exclusão</h3>
            <p className="text-gray-300 mb-6">Tem certeza que deseja apagar esta tarefa permanentemente?</p>
            <div className="flex justify-end gap-4">
              <button
                onClick={handleCancelDelete}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-gray-500"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500"
              >
                Apagar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TaskItem;
