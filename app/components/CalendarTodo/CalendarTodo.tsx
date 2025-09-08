import React, { useState, useEffect } from 'react';
import $ from 'jquery';
import { Calendar } from '../Calendar/Calendar';
import { TodoList } from '../Todo/TodoList';
import type { Todo } from '../Todo/TodoList';
import { TodoForm } from '../Todo/TodoForm';

// Generate a unique ID for new todos
const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

export const CalendarTodo: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isLoading, setIsLoading] = useState<boolean>(true);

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
        // Simulate some initial todos
        const initialTodos: Todo[] = [
          {
            id: generateId(),
            title: 'Complete project proposal',
            completed: false,
            date: new Date()
          },
          {
            id: generateId(),
            title: 'Review pull requests',
            completed: true,
            date: new Date()
          },
          {
            id: generateId(),
            title: 'Plan team meeting',
            completed: false,
            date: new Date(Date.now() + 86400000) // Tomorrow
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

  // Handle adding a new todo
  const handleAddTodo = (title: string, date?: Date) => {
    const newTodo: Todo = {
      id: generateId(),
      title,
      completed: false,
      date
    };

    setTodos(prevTodos => [...prevTodos, newTodo]);

    // Use jQuery for a notification animation
    $('#notification')
      .text('Task added successfully!')
      .removeClass('hidden')
      .addClass('flex')
      .fadeIn(300);

    setTimeout(() => {
      $('#notification').fadeOut(300, function() {
        $(this).addClass('hidden').removeClass('flex');
      });
    }, 3000);
  };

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

  // Handle date selection from calendar
  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    
    // Use jQuery for a smooth transition when changing dates
    $('.todo-section').fadeOut(200, function() {
      $(this).fadeIn(200);
    });
  };

  // Get events for the calendar (todos with dates)
  const getCalendarEvents = () => {
    return todos
      .filter(todo => todo.date)
      .map(todo => ({
        id: todo.id,
        date: todo.date as Date,
        title: todo.title
      }));
  };

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Notification */}
      <div 
        id="notification" 
        className="hidden fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg items-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
        Task added successfully!
      </div>

      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
        Calendar
      </h1>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Section */}
          <div className="lg:col-span-2">
            <Calendar 
              onDateSelect={handleDateSelect} 
              selectedDate={selectedDate}
              events={getCalendarEvents()}
            />
          </div>

          {/* Todo Section */}
          <div className="todo-section space-y-6">
            <TodoForm 
              selectedDate={selectedDate}
              onAddTodo={handleAddTodo}
            />
            
            <TodoList 
              todos={todos}
              selectedDate={selectedDate}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDeleteTodo}
            />
          </div>
        </div>
      )}
    </div>
  );
};
