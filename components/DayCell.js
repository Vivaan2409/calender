'use client';

import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import styles from './DayCell.module.css';

export default function DayCell({ day, isCurrentMonth, isStart, isEnd, isBetween, hasEnd, isActive, markerLabel, onClick, onOpenDiary }) {
  const isWeekend = day.getDay() === 0 || day.getDay() === 6;
  const [notePreview, setNotePreview] = useState('');

  useEffect(() => {
    const key = `diary_${format(day, 'yyyy-MM-dd')}`;
    const handleStorage = () => {
      const text = localStorage.getItem(key);
      if (text && text.trim().length > 0) {
         const words = text.trim().split(/\s+/);
         setNotePreview(words.slice(0, 2).join(' ') + (words.length > 2 ? '...' : ''));
      } else {
         setNotePreview('');
      }
    };
    
    handleStorage();
    window.addEventListener('storage', handleStorage);
    window.addEventListener('diary_updated', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('diary_updated', handleStorage);
    };
  }, [day]);

  let selectionClass = '';
  if (isStart && !hasEnd) selectionClass = styles.selectedOnly;
  if (isStart && hasEnd) selectionClass = styles.selectedStart;
  if (isEnd) selectionClass = styles.selectedEnd;
  if (isBetween) selectionClass = styles.selectedBetween;

  return (
    <motion.div 
      className={`
        ${styles.dayCellContainer} 
        ${!isCurrentMonth ? styles.notCurrentMonth : ''} 
        ${isWeekend ? styles.weekend : ''} 
        ${isActive ? styles.activeMindmap : ''}
      `}
      onClick={onClick}
      whileHover={{ scale: isActive ? 1 : 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={`${styles.selectionBackground} ${selectionClass}`} />
      
      <span className={styles.dayNumber}>
        {format(day, 'd')}
      </span>

      <div className={styles.infoStack}>
        {markerLabel && (
          <div className={styles.rangeMarker}>
            {markerLabel}
          </div>
        )}

        {notePreview && (
          <div 
            className={styles.notePreview} 
            onClick={(e) => {
              e.stopPropagation();
              onOpenDiary();
            }}
            title="Click to view full note"
          >
            {notePreview}
          </div>
        )}
      </div>
      
      {/* Decorative button to open diary */}
      <button 
        className={styles.diaryToggleBtn}
        onClick={(e) => {
          e.stopPropagation();
          onOpenDiary();
        }}
        title="Open Daily Diary"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
      </button>
    </motion.div>
  );
}
