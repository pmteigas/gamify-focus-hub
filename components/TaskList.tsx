import React, { useState } from 'react';
import { Task } from '../types';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onToggleTask, onDeleteTask }) => {
  const [showCompleted, setShowCompleted] = useState(false);

  const incompleteTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  if (tasks.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-400">Nenhuma tarefa por aqui. Adicione uma para começar!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2">
      {incompleteTasks.length > 0 ? (
          incompleteTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleTask={onToggleTask}
                onDeleteTask={onDeleteTask}
              />
          ))
      ) : (
          <div className="text-center py-5">
              <p className="text-gray-400">Excelente! Nenhuma tarefa pendente.</p>
          </div>
      )}

      {completedTasks.length > 0 && (
          <div className="mt-4 border-t border-gray-700 pt-4">
              <button
                  onClick={() => setShowCompleted(!showCompleted)}
                  className="w-full flex items-center justify-between text-sm text-gray-400 hover:text-white py-2 px-3 rounded-lg bg-gray-800/50 hover:bg-gray-700/60 transition-colors"
              >
                  <span>{completedTasks.length} Tarefa(s) Concluída(s)</span>
                  <div className="flex items-center gap-2">
                    <span>{showCompleted ? 'Ocultar' : 'Mostrar'}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform ${showCompleted ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
              </button>
              {showCompleted && (
                  <div className="mt-3 space-y-3 animate-fade-in">
                      {completedTasks.map(task => (
                          <TaskItem
                          key={task.id}
                          task={task}
                          onToggleTask={onToggleTask}
                          onDeleteTask={onDeleteTask}
                          />
                      ))}
                  </div>
              )}
          </div>
      )}
    </div>
  );
};

export default TaskList;