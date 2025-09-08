import React, { useState, useEffect } from 'react';
import $ from 'jquery';

interface CalendarProps {
  onDateSelect?: (date: Date) => void;
  selectedDate?: Date;
  events?: Array<{
    id: string;
    date: Date;
    title: string;
  }>;
}

export const Calendar: React.FC<CalendarProps> = ({ 
  onDateSelect, 
  selectedDate = new Date(),
  events = [] 
}) => {
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date(selectedDate));
  const [calendarDays, setCalendarDays] = useState<Array<{
    date: Date;
    isCurrentMonth: boolean;
    isToday: boolean;
    hasEvents: boolean;
  }>>([]);

  useEffect(() => {
    generateCalendarDays(currentMonth);
  }, [currentMonth, events]);

  // Use jQuery for DOM manipulation after render
  useEffect(() => {
    $('.calendar-day').on('click', function() {
      $('.calendar-day').removeClass('selected');
      $(this).addClass('selected');
    });

    return () => {
      $('.calendar-day').off('click');
    };
  }, [calendarDays]);

  const generateCalendarDays = (month: Date) => {
    const firstDayOfMonth = new Date(month.getFullYear(), month.getMonth(), 1);
    const lastDayOfMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0);
    const startingDayOfWeek = firstDayOfMonth.getDay();
    
    const daysInMonth = lastDayOfMonth.getDate();
    const today = new Date();
    
    const days = [];
    
    // Add days from previous month
    const daysFromPrevMonth = startingDayOfWeek;
    const prevMonth = new Date(month.getFullYear(), month.getMonth() - 1, 1);
    const daysInPrevMonth = new Date(prevMonth.getFullYear(), prevMonth.getMonth() + 1, 0).getDate();
    
    for (let i = daysInPrevMonth - daysFromPrevMonth + 1; i <= daysInPrevMonth; i++) {
      const date = new Date(prevMonth.getFullYear(), prevMonth.getMonth(), i);
      days.push({
        date,
        isCurrentMonth: false,
        isToday: isSameDay(date, today),
        hasEvents: hasEventOnDate(date, events)
      });
    }
    
    // Add days from current month
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(month.getFullYear(), month.getMonth(), i);
      days.push({
        date,
        isCurrentMonth: true,
        isToday: isSameDay(date, today),
        hasEvents: hasEventOnDate(date, events)
      });
    }
    
    // Add days from next month
    const daysNeeded = 42 - days.length; // 6 rows of 7 days
    const nextMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1);
    
    for (let i = 1; i <= daysNeeded; i++) {
      const date = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), i);
      days.push({
        date,
        isCurrentMonth: false,
        isToday: isSameDay(date, today),
        hasEvents: hasEventOnDate(date, events)
      });
    }
    
    setCalendarDays(days);
  };

  const isSameDay = (date1: Date, date2: Date): boolean => {
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };

  const hasEventOnDate = (date: Date, events: CalendarProps['events'] = []): boolean => {
    return events.some(event => isSameDay(date, event.date));
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDateClick = (day: Date) => {
    if (onDateSelect) {
      onDateSelect(day);
    }
  };

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="calendar-container bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <div className="calendar-header flex justify-between items-center mb-4">
        <button 
          onClick={handlePrevMonth}
          className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"
        >
          &lt;
        </button>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h2>
        <button 
          onClick={handleNextMonth}
          className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white"
        >
          &gt;
        </button>
      </div>
      <div className="calendar-grid grid grid-cols-7 gap-1">
        {dayNames.map(day => (
          <div key={day} className="day-name text-center text-sm font-medium text-gray-500 dark:text-gray-400 py-2">
            {day}
          </div>
        ))}
        {calendarDays.map((day, index) => (
          <div
            key={index}
            onClick={() => handleDateClick(day.date)}
            className={`calendar-day relative p-2 text-center cursor-pointer transition-colors duration-200 ${
              day.isCurrentMonth 
                ? 'text-gray-800 dark:text-gray-200' 
                : 'text-gray-400 dark:text-gray-500'
            } ${
              day.isToday 
                ? 'bg-blue-100 dark:bg-blue-900 rounded-full' 
                : ''
            } ${
              isSameDay(day.date, selectedDate) 
                ? 'selected bg-blue-500 text-white rounded-full' 
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            <span className="day-number">{day.date.getDate()}</span>
            {day.hasEvents && (
              <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full"></span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
