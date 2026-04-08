'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { X, Save, Edit3 } from 'lucide-react';
import styles from './MindmapPanel.module.css';

export default function MindmapPanel({ activeDate, setActiveDate }) {
  const [diaryEntry, setDiaryEntry] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Load from localstorage when activeDate changes
  useEffect(() => {
    if (activeDate) {
      const key = `diary_${format(activeDate, 'yyyy-MM-dd')}`;
      const saved = localStorage.getItem(key);
      setDiaryEntry(saved || '');
      // Automatically enter edit mode if string is empty
      setIsEditing(!saved || saved.length === 0);
    }
  }, [activeDate]);

  const handleTextChange = (e) => {
    const text = e.target.value;
    setDiaryEntry(text);
    if (activeDate) {
      const key = `diary_${format(activeDate, 'yyyy-MM-dd')}`;
      localStorage.setItem(key, text);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
  };


  return (
    <AnimatePresence>
      {activeDate && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDate(null)}
          />
          <motion.div
            className={styles.mindmapPanel}
            initial={{ opacity: 0, x: 300, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 300, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Mindmap connection line pseudo-element happens via css relative to parent if we had exact coordinates, but for a web panel a smooth slider works best with visual "nodes" */}
            
            <div className={styles.header}>
              <div className={styles.dateLabel}>
                <span className={styles.dayNum}>{format(activeDate, 'dd')}</span>
                <span className={styles.monthLabel}>{format(activeDate, 'MMMM yyyy')}</span>
              </div>
              <button className={styles.closeBtn} onClick={() => setActiveDate(null)}>
                <X size={24} />
              </button>
            </div>

            <div className={styles.mindmapContent}>
              <h3 className={styles.sectionTitle}>Daily Diary</h3>
              
              {isEditing ? (
                <div className={styles.editorArea}>
                  <textarea
                    className={styles.textArea}
                    placeholder="What's thoughtfully on your mind today?"
                    value={diaryEntry}
                    onChange={handleTextChange}
                    autoFocus
                  />
                  <button className={styles.saveBtn} onClick={handleSave}>
                    <Save size={18} /> Save Entry
                  </button>
                </div>
              ) : (
                <div className={styles.viewArea}>
                  {diaryEntry ? (
                    <div className={styles.diaryText}>{diaryEntry}</div>
                  ) : (
                    <div className={styles.emptyState}>No entry written for this day.</div>
                  )}
                  <button className={styles.editBtn} onClick={() => setIsEditing(true)}>
                    <Edit3 size={18} /> Edit
                  </button>
                </div>
              )}
            </div>

            {/* Decorative mindmap nodes radiating out */}
            <div className={styles.radiatingNodes}>
               <div className={`${styles.node} ${styles.n1}`}>Mood: 🌟</div>
               <div className={`${styles.node} ${styles.n2}`}>Tasks: 📝</div>
               <div className={`${styles.node} ${styles.n3}`}>Weather: ☀️</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
