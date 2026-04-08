'use client';

import React from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isSameDay, isWithinInterval } from 'date-fns';
import DayCell from './DayCell';
import styles from './MonthGrid.module.css';

export default function MonthGrid({ currentDate, selectedRange, setSelectedRange, setActiveDate, activeDate, markers }) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  
  // To get a standard 6-week display, standard calendar starts Sun/Mon
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
  
  const daysInGrid = eachDayOfInterval({ start: startDate, end: endDate });
  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const handleDayClick = (day) => {
    // Handling selection range or active date mindmap logic
    if (!selectedRange.start || (selectedRange.start && selectedRange.end)) {
      setSelectedRange({ start: day, end: null });
      // Clear active doc mode if creating new selection
      setActiveDate(null);
    } else {
      // If clicked before start, swap them
      if (day < selectedRange.start) {
        setSelectedRange({ start: day, end: selectedRange.start });
      } else {
        setSelectedRange({ ...selectedRange, end: day });
      }
    }
  };

  const handleDayDoubleClick = (day) => {
    setActiveDate(isSameDay(activeDate, day) ? null : day);
    setSelectedRange({ start: null, end: null });
  };

  return (
    <div className={styles.monthGridContainer}>
      <div className={styles.weekDaysRow}>
        {weekDays.map(wd => (
          <div key={wd} className={`${styles.weekDayCell} ${wd === 'SAT' || wd === 'SUN' ? styles.weekend : ''}`}>{wd}</div>
        ))}
      </div>
      
      <div className={styles.daysGrid}>
        {daysInGrid.map((day, i) => {
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isStart = selectedRange.start && isSameDay(day, selectedRange.start);
          const isEnd = selectedRange.end && isSameDay(day, selectedRange.end);
          const isBetween = selectedRange.start && selectedRange.end && isWithinInterval(day, { start: selectedRange.start, end: selectedRange.end });
          const isActive = activeDate && isSameDay(day, activeDate);
          
          // Check if day is part of any saved marker
          const dayMarker = markers?.find(m => isWithinInterval(day, { start: new Date(m.start), end: new Date(m.end) }));

          return (
            <DayCell
              key={i}
              day={day}
              isCurrentMonth={isCurrentMonth}
              isStart={isStart}
              isEnd={isEnd}
              isBetween={isBetween && !isStart && !isEnd}
              hasEnd={!!selectedRange.end}
              isActive={isActive}
              markerLabel={dayMarker?.label}
              onClick={() => handleDayClick(day)}
              onOpenDiary={() => {
                setActiveDate(day);
                setSelectedRange({ start: null, end: null });
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
