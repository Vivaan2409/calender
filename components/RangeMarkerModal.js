'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { X, Check } from 'lucide-react';
import styles from './RangeMarkerModal.module.css';

export default function RangeMarkerModal({ selectedRange, onSave, onClose }) {
  const [label, setLabel] = useState('');

  if (!selectedRange.start || !selectedRange.end) return null;

  return (
    <AnimatePresence>
      <motion.div 
        className={styles.modalOverlay}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div 
          className={styles.modalContent}
          initial={{ y: 20, scale: 0.95 }}
          animate={{ y: 0, scale: 1 }}
        >
          <div className={styles.header}>
            <h3>Add Range Marker</h3>
            <button onClick={onClose} className={styles.closeBtn}><X size={18} /></button>
          </div>
          
          <div className={styles.dateInfo}>
            <span>{format(selectedRange.start, 'MMM do')}</span>
            <span className={styles.arrow}>→</span>
            <span>{format(selectedRange.end, 'MMM do')}</span>
          </div>

          <input 
            type="text" 
            placeholder="E.g. Vacation, Exams, Project Sprint..." 
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className={styles.inputField}
            autoFocus
          />

          <div className={styles.actions}>
            <button onClick={onClose} className={styles.cancelBtn}>Cancel</button>
            <button 
              onClick={() => onSave(label)} 
              className={styles.saveBtn}
              disabled={!label.trim()}
            >
              <Check size={16} /> Save Marker
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
