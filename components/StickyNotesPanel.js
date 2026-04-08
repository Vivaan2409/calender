'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import styles from './StickyNotesPanel.module.css';

const NOTE_COLORS = ['#fef3c7', '#dcfce7', '#dbeafe', '#fce7f3', '#f3e8ff'];

export default function StickyNotesPanel({ currentDate }) {
  const [notes, setNotes] = useState([]);

  const getStorageKey = () => `sticky_notes_${currentDate.getFullYear()}_${currentDate.getMonth()}`;

  useEffect(() => {
    const saved = localStorage.getItem(getStorageKey());
    if (saved) {
      try { setNotes(JSON.parse(saved)); } catch (e) { setNotes([]); }
    } else {
      setNotes([]);
    }
  }, [currentDate]);

  const saveNotes = (newNotes) => {
    setNotes(newNotes);
    localStorage.setItem(getStorageKey(), JSON.stringify(newNotes));
  };

  const addNote = () => {
    const newNote = {
      id: Date.now().toString(),
      text: '',
      color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
      x: Math.random() * 50 + 20, // Random initial scatter
      y: Math.random() * 50 + 20,
    };
    saveNotes([...notes, newNote]);
  };

  const updateNote = (id, newText) => {
    saveNotes(notes.map(n => n.id === id ? { ...n, text: newText } : n));
  };

  const deleteNote = (id) => {
    saveNotes(notes.filter(n => n.id !== id));
  };

  const updatePosition = (id, _, info) => {
    saveNotes(notes.map(n => {
      if (n.id === id) {
        return { ...n, x: n.x + info.offset.x, y: n.y + info.offset.y };
      }
      return n;
    }));
  };

  return (
    <div className={styles.notesContainer}>
      <button className={styles.addNoteBtn} onClick={addNote} title="Add Sticky Note">
        <Plus size={24} color="#fff" />
      </button>

      {notes.map(note => (
        <motion.div
          key={note.id}
          className={styles.stickyNote}
          style={{ backgroundColor: note.color }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          drag
          dragMomentum={false}
          onDragEnd={(e, info) => updatePosition(note.id, e, info)}
          whileDrag={{ scale: 1.05, boxShadow: '0 15px 30px rgba(0,0,0,0.15)' }}
          // Set initial visual pos layout natively so Framer Motion doesn't snap back entirely on reload (it uses transform under the hood)
          // For true persistent drag in Framer Motion without complex state binding on `style`, we let users drag from local coordinate frame.
        >
          <div className={styles.dragHandle}></div>
          <button className={styles.deleteBtn} onClick={() => deleteNote(note.id)}>
             <X size={14} />
          </button>
          <textarea
            className={styles.noteInput}
            value={note.text}
            onChange={(e) => updateNote(note.id, e.target.value)}
            placeholder="Write a note..."
          />
        </motion.div>
      ))}
    </div>
  );
}
