'use client';

import React from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isSameDay, isWithinInterval } from 'date-fns';
import DayCell from './DayCell';
import styles from './MonthGrid.module.css';

const INDIAN_HOLIDAYS = {
  '01-26': { name: 'Republic Day', emoji: '🇮🇳' },
  '02-14': { name: "Valentine's Day", emoji: '💝' },
  '03-08': { name: 'Maha Shivaratri', emoji: '🕉️' },
  '03-25': { name: 'Holi', emoji: '🎨' },
  '04-09': { name: 'Ugadi / Gudi Padwa', emoji: '🌸' },
  '04-14': { name: 'Ambedkar Jayanti', emoji: '🇮🇳' },
  '08-15': { name: 'Independence Day', emoji: '🇮🇳' },
  '08-26': { name: 'Janmashtami', emoji: '🌿' },
  '09-07': { name: 'Ganesh Chaturthi', emoji: '🐘' },
  '10-02': { name: 'Gandhi Jayanti', emoji: '🇮🇳' },
  '10-12': { name: 'Dussehra', emoji: '🏹' },
  '10-31': { name: 'Diwali', emoji: '🪔' },
  '12-25': { name: 'Christmas', emoji: '🎄' }
};

export default function MonthGrid({ currentDate, selectedRange, setSelectedRange, setActiveDate, activeDate, markers }) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  
  // To get a standard 6-week display, standard calendar starts Sun/Mon
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
  
  const daysInGrid = eachDayOfInterval({ start: startDate, end: endDate });
  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const handleDayClick = (day) => {
    if (!selectedRange.start || (selectedRange.start && selectedRange.end)) {
      setSelectedRange({ start: day, end: null });
      setActiveDate(null);
    } else {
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
          
          const dayMarker = markers?.find(m => isWithinInterval(day, { start: new Date(m.start), end: new Date(m.end) }));
          
          const monthDateKey = format(day, 'MM-dd');
          const holidayInfo = INDIAN_HOLIDAYS[monthDateKey];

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
              holiday={holidayInfo}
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
