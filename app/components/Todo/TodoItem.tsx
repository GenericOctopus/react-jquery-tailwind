import React from 'react';
import $ from 'jquery';

export interface TodoItemProps {
  id: string;
  title: string;
  completed: boolean;
  date?: Date;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  id,
  title,
  completed,
  date,
  onToggleComplete,
  onDelete
}) => {
  const handleToggle = () => {
    // Using jQuery to animate the checkbox
    $(`#todo-item-${id}`).addClass('animate-pulse');
    setTimeout(() => {
      $(`#todo-item-${id}`).removeClass('animate-pulse');
      onToggleComplete(id);
    }, 300);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Using jQuery for a fade-out animation
    $(`#todo-item-${id}`).fadeOut(300, () => {
      onDelete(id);
    });
  };

  const formattedDate = date ? new Date(date).toLocaleDateString() : '';

  return (
    <div 
      id={`todo-item-${id}`}
      className={`todo-item flex items-center justify-between p-3 mb-2 rounded-lg transition-all duration-200 ${
        completed 
          ? 'bg-gray-100 dark:bg-gray-700' 
          : 'bg-white dark:bg-gray-800'
      } hover:shadow-md`}
    >
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={completed}
          onChange={handleToggle}
          className="form-checkbox h-5 w-5 text-blue-500 rounded border-gray-300 focus:ring-blue-500 dark:border-gray-600 dark:focus:ring-blue-600"
        />
        <div className="ml-3">
          <p className={`text-sm font-medium ${
            completed 
              ? 'text-gray-500 dark:text-gray-400 line-through' 
              : 'text-gray-800 dark:text-gray-200'
          }`}>
            {title}
          </p>
          {date && (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {formattedDate}
            </p>
          )}
        </div>
      </div>
      <button
        onClick={handleDelete}
        className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 focus:outline-none"
        aria-label="Delete todo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
};
