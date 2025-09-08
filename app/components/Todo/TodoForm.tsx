import React, { useState, useRef, useEffect } from 'react';
import $ from 'jquery';

interface TodoFormProps {
  selectedDate?: Date;
  onAddTodo: (title: string, date?: Date) => void;
}

export const TodoForm: React.FC<TodoFormProps> = ({ selectedDate, onAddTodo }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState<Date | undefined>(selectedDate);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update the date when selectedDate prop changes
  useEffect(() => {
    setDate(selectedDate);
  }, [selectedDate]);

  // Focus the input field when the component mounts
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Use jQuery for form animations
  useEffect(() => {
    $('.todo-form')
      .hide()
      .slideDown(300);

    // Add a subtle highlight effect to the input when focused
    $('.todo-input')
      .on('focus', function() {
        $(this).parent().addClass('ring-2 ring-blue-300 dark:ring-blue-700');
      })
      .on('blur', function() {
        $(this).parent().removeClass('ring-2 ring-blue-300 dark:ring-blue-700');
      });

    return () => {
      $('.todo-input').off('focus blur');
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (title.trim()) {
      // Use jQuery for a success animation
      $('.todo-form').addClass('bg-green-50 dark:bg-green-900/20');
      setTimeout(() => {
        $('.todo-form').removeClass('bg-green-50 dark:bg-green-900/20');
        onAddTodo(title, date);
        setTitle('');
        
        // Focus the input again after submission
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 300);
    }
  };

  const formatDateForInput = (date?: Date): string => {
    if (!date) return '';
    
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return `${year}-${month}-${day}`;
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value;
    if (dateValue) {
      setDate(new Date(dateValue));
    } else {
      setDate(undefined);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="todo-form bg-white dark:bg-gray-800 rounded-lg shadow p-4 transition-all duration-300"
    >
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Add New Task
      </h2>
      
      <div className="space-y-4">
        <div className="relative rounded-md shadow-sm">
          <input
            ref={inputRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="todo-input block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white py-2 px-4 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 transition-all duration-200"
            required
          />
        </div>
        
        <div className="relative rounded-md shadow-sm">
          <input
            type="date"
            value={formatDateForInput(date)}
            onChange={handleDateChange}
            className="todo-input block w-full rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white py-2 px-4 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 transition-all duration-200"
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
        >
          Add Task
        </button>
      </div>
    </form>
  );
};
