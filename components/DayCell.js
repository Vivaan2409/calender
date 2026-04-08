'use client';

import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './DayCell.module.css';

export default function DayCell({ day, isCurrentMonth, isStart, isEnd, isBetween, hasEnd, isActive, markerLabel, holiday, onClick, onOpenDiary }) {
  const isWeekend = day.getDay() === 0 || day.getDay() === 6;
  const [hasNote, setHasNote] = useState(false);
  const [fullNote, setFullNote] = useState('');
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const key = `diary_${format(day, 'yyyy-MM-dd')}`;
    const handleStorage = () => {
      const text = localStorage.getItem(key);
      if (text && text.trim().length > 0) {
         setHasNote(true);
         setFullNote(text.trim());
      } else {
         setHasNote(false);
         setFullNote('');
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

  const handleDotClick = (e) => {
    e.stopPropagation();
    setShowTooltip(!showTooltip);
  };

  return (
    <motion.div 
      className={`
        ${styles.dayCellContainer} 
        ${!isCurrentMonth ? styles.notCurrentMonth : ''} 
        ${isWeekend ? styles.weekend : ''} 
        ${isActive ? styles.activeMindmap : ''}
      `}
      onClick={onClick}
      onMouseLeave={() => setShowTooltip(false)}
      whileHover={{ scale: isActive ? 1 : 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className={`${styles.selectionBackground} ${selectionClass}`} />
      
      <span className={styles.dayNumber}>
        {format(day, 'd')}
      </span>

      <div className={styles.dotContainer}>
        {holiday && <div className={styles.emojiMarker} onClick={handleDotClick} title={holiday.name}>{holiday.emoji}</div>}
        {markerLabel && <div className={`${styles.dot} ${styles.markerDot}`} onClick={handleDotClick} />}
        {hasNote && <div className={`${styles.dot} ${styles.noteDot}`} onClick={handleDotClick} />}
      </div>

      <AnimatePresence>
        {showTooltip && (holiday || markerLabel || hasNote) && (
          <motion.div 
            className={styles.clickTooltip}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.9 }}
            onClick={(e) => { e.stopPropagation(); onOpenDiary(); }}
          >
            {holiday && <div className={styles.tooltipLine}>{holiday.emoji} {holiday.name}</div>}
            {markerLabel && <div className={styles.tooltipLine}>🚩 {markerLabel}</div>}
            {hasNote && <div className={styles.tooltipLine}>📝 {fullNote.substring(0, 30)}{fullNote.length > 30 ? '...' : ''} <span className={styles.readMore}>(click to open)</span></div>}
          </motion.div>
        )}
      </AnimatePresence>
      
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
