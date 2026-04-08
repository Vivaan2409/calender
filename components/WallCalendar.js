'use client';

import React, { useState, useEffect } from 'react';
import styles from './WallCalendar.module.css';
import { addMonths, subMonths } from 'date-fns';

import MonthGrid from './MonthGrid';
import HeroImage from './HeroImage';
import MindmapPanel from './MindmapPanel';
import StickyNotesPanel from './StickyNotesPanel';
import RangeMarkerModal from './RangeMarkerModal';
import { format } from 'date-fns';

export default function WallCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // States for Range Selection
  const [selectedRange, setSelectedRange] = useState({ start: null, end: null });
  const [markers, setMarkers] = useState([]);
  
  // State for Mindmap panel
  const [activeDate, setActiveDate] = useState(null);

  // Load from local storage
  const [mounted, setMounted] = useState(false);
  useEffect(() => { 
    setMounted(true); 
    const savedMarkers = localStorage.getItem('range_markers');
    if (savedMarkers) {
      try { setMarkers(JSON.parse(savedMarkers)); } catch(e){}
    }
  }, []);

  const handleCreateMarker = (label) => {
    const newMarker = {
      id: Date.now().toString(),
      start: format(selectedRange.start, 'yyyy-MM-dd'),
      end: format(selectedRange.end, 'yyyy-MM-dd'),
      label
    };
    const updated = [...markers, newMarker];
    setMarkers(updated);
    localStorage.setItem('range_markers', JSON.stringify(updated));
    setSelectedRange({ start: null, end: null });
  };

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <div className={styles.container}>
      <StickyNotesPanel currentDate={currentDate} />
      <RangeMarkerModal 
        selectedRange={selectedRange} 
        onSave={handleCreateMarker}
        onClose={() => setSelectedRange({ start: null, end: null })}
      />
      <div className={styles.calendarPaper}>
        {/* Spiral Binding Header */}
        <div className={styles.spiralBinding}>
          {[...Array(15)].map((_, i) => (
            <div key={i} className={styles.spiralRing}></div>
          ))}
        </div>
        
        {/* Split Layout: Hero Image & Calendar Grid */}
        <div className={styles.splitLayout}>
          <HeroImage currentDate={currentDate} />
          
          <div className={styles.gridSection}>
            <div className={styles.monthHeader}>
              <button onClick={() => setCurrentDate(subMonths(currentDate, 1))}>Prev</button>
              <h2>{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
              <button onClick={() => setCurrentDate(addMonths(currentDate, 1))}>Next</button>
            </div>
            
            <MonthGrid 
              currentDate={currentDate}
              selectedRange={selectedRange}
              setSelectedRange={setSelectedRange}
              activeDate={activeDate}
              setActiveDate={setActiveDate}
              markers={markers}
            />
          </div>
        </div>
        
        {/* Mindmap & Diary Sidebar */}
        <MindmapPanel activeDate={activeDate} setActiveDate={setActiveDate} />
      </div>
    </div>
  );
}
