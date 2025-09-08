import React, { useState, useEffect } from 'react';
import $ from 'jquery';
import { TodoItem } from './TodoItem';
import type { TodoItemProps } from './TodoItem';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  date?: Date;
}

interface TodoListProps {
  todos: Todo[];
  selectedDate?: Date;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoList: React.FC<TodoListProps> = ({
  todos,
  selectedDate,
  onToggleComplete,
  onDelete
}) => {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [filteredTodos, setFilteredTodos] = useState<Todo[]>(todos);

  useEffect(() => {
    let filtered = todos;
    
    // Filter by completion status
    if (filter === 'active') {
      filtered = filtered.filter(todo => !todo.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(todo => todo.completed);
    }
    
    // Filter by selected date if provided
    if (selectedDate) {
      filtered = filtered.filter(todo => {
        if (!todo.date) return false;
        
        const todoDate = new Date(todo.date);
        return (
          todoDate.getDate() === selectedDate.getDate() &&
          todoDate.getMonth() === selectedDate.getMonth() &&
          todoDate.getFullYear() === selectedDate.getFullYear()
        );
      });
    }
    
    setFilteredTodos(filtered);
  }, [todos, filter, selectedDate]);

  // Use jQuery for animations when filter changes
  useEffect(() => {
    $('.todo-list-container').hide().fadeIn(300);
  }, [filter]);

  const handleFilterChange = (newFilter: 'all' | 'active' | 'completed') => {
    // Use jQuery for a smooth transition
    $('.todo-list-container').fadeOut(200, () => {
      setFilter(newFilter);
    });
  };

  return (
    <div className="todo-list bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
          {selectedDate 
            ? `Tasks for ${selectedDate.toLocaleDateString()}` 
            : 'All Tasks'}
        </h2>
        <div className="flex space-x-2">
          <button
            onClick={() => handleFilterChange('all')}
            className={`px-3 py-1 text-sm rounded-md ${
              filter === 'all'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            All
          </button>
          <button
            onClick={() => handleFilterChange('active')}
            className={`px-3 py-1 text-sm rounded-md ${
              filter === 'active'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => handleFilterChange('completed')}
            className={`px-3 py-1 text-sm rounded-md ${
              filter === 'completed'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Completed
          </button>
        </div>
      </div>
      
      <div className="todo-list-container mt-4">
        {filteredTodos.length > 0 ? (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              id={todo.id}
              title={todo.title}
              completed={todo.completed}
              date={todo.date}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
            />
          ))
        ) : (
          <div className="text-center py-6 text-gray-500 dark:text-gray-400">
            No tasks found. Add a new task to get started!
          </div>
        )}
      </div>
    </div>
  );
};
