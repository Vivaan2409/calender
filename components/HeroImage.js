'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './HeroImage.module.css';

// Dynamic image placeholders and colors per month (0 = Jan, 11 = Dec)
const MONTH_THEMES = [
  { emoji: '❄️', color: '#0ea5e9', image: 'https://images.unsplash.com/photo-1478265409131-1f65c88f965c?auto=format&fit=crop&q=80&w=800' }, // Jan (Snow)
  { emoji: '💝', color: '#ec4899', image: 'https://images.unsplash.com/photo-1549416878-b9ca95e26903?auto=format&fit=crop&q=80&w=800' }, // Feb (Valentines)
  { emoji: '🌱', color: '#10b981', image: 'https://images.unsplash.com/photo-1552086737-0100fe324424?auto=format&fit=crop&q=80&w=800' }, // Mar (Spring)
  { emoji: '🌧️', color: '#6366f1', image: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=800' }, // Apr (Rain)
  { emoji: '🌸', color: '#d946ef', image: 'https://images.unsplash.com/photo-1490750967868-88cb4ecb07fa?auto=format&fit=crop&q=80&w=800' }, // May (Flowers)
  { emoji: '☀️', color: '#eab308', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800' }, // Jun (Summer)
  { emoji: '🌊', color: '#3b82f6', image: 'https://images.unsplash.com/photo-1498623116890-37e912163d5d?auto=format&fit=crop&q=80&w=800' }, // Jul (Beach)
  { emoji: '🍉', color: '#ef4444', image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&q=80&w=800' }, // Aug (Watermelon)
  { emoji: '🍂', color: '#f59e0b', image: 'https://images.unsplash.com/photo-1507373318898-d7fffb9775f4?auto=format&fit=crop&q=80&w=800' }, // Sep (Autumn starts)
  { emoji: '🎃', color: '#f97316', image: 'https://images.unsplash.com/photo-1506485338023-6ce5f36692df?auto=format&fit=crop&q=80&w=800' }, // Oct (Halloween)
  { emoji: '🦃', color: '#84cc16', image: 'https://images.unsplash.com/photo-1505904838618-971c6ca160dc?auto=format&fit=crop&q=80&w=800' }, // Nov (Thanksgiving)
  { emoji: '🎄', color: '#14b8a6', image: 'https://images.unsplash.com/photo-1512341689857-198e7e2f3ca8?auto=format&fit=crop&q=80&w=800' }, // Dec (Holidays)
];

export default function HeroImage({ currentDate }) {
  const monthIndex = currentDate.getMonth();
  const theme = MONTH_THEMES[monthIndex];

  useEffect(() => {
    // Update global CSS variable for primary color smoothly
    document.documentElement.style.setProperty('--primary-color', theme.color);
  }, [theme]);

  // Framer-motion for smooth image transitions
  return (
    <div className={styles.heroSection}>
      <AnimatePresence mode="wait">
        <motion.div
          key={monthIndex}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.5 }}
          className={styles.imageContainer}
        >
          <img src={theme.image} alt="Month theme" className={styles.image} />
          
          <div className={styles.overlay}>
             <span className={styles.emoji}>{theme.emoji}</span>
          </div>
          
          <div className={styles.shapeCutout}></div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
