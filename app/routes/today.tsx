import React, { useState, useEffect } from 'react';
import { TodoList } from '../components/Todo/TodoList';
import type { Todo } from '../components/Todo/TodoList';
import { Sidenav } from '../components/Sidenav/Sidenav';
import $ from 'jquery';

export function meta() {
  return [
    { title: "Today's Tasks" },
    { name: "description", content: "View and manage your tasks for today" },
  ];
}

export default function Today() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Generate a unique ID for new todos
  const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  };

  // Simulate loading data (in a real app, this would be an API call)
  useEffect(() => {
    // Use jQuery for AJAX-like functionality
    $.ajax({
      url: '#', // This is a mock URL
      dataType: 'json',
      beforeSend: () => {
        setIsLoading(true);
      },
      success: () => {
        // Simulate some initial todos for today
        const today = new Date();
        const initialTodos: Todo[] = [
          {
            id: generateId(),
            title: 'Complete project proposal',
            completed: false,
            date: today
          },
          {
            id: generateId(),
            title: 'Review pull requests',
            completed: true,
            date: today
          },
          {
            id: generateId(),
            title: 'Team standup meeting',
            completed: false,
            date: today
          }
        ];
        setTodos(initialTodos);
      },
      complete: () => {
        setTimeout(() => {
          setIsLoading(false);
        }, 500); // Add a small delay for a smoother loading experience
      }
    });
  }, []);

  // Handle toggling a todo's completed status
  const handleToggleComplete = (id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Handle deleting a todo
  const handleDeleteTodo = (id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidenav />
      
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto py-8 px-4">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
            Today's Tasks
          </h1>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto">
              {todos.length > 0 ? (
                <TodoList 
                  todos={todos}
                  selectedDate={new Date()} // Today
                  onToggleComplete={handleToggleComplete}
                  onDelete={handleDeleteTodo}
                />
              ) : (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 text-center">
                  <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                    No tasks for today
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    You don't have any tasks scheduled for today. Enjoy your free time!
                  </p>
                  <button
                    onClick={() => window.location.href = '/new-task'}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
                  >
                    Create a New Task
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
