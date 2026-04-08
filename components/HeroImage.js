'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, Check, X } from 'lucide-react';
import styles from './HeroImage.module.css';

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

  const [customImages, setCustomImages] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('custom_month_images');
    if (saved) {
      try { setCustomImages(JSON.parse(saved)); } catch(e){}
    }
    
    // Update global CSS variable for primary color smoothly
    document.documentElement.style.setProperty('--primary-color', theme.color);
  }, [theme]);

  const bgImage = customImages[monthIndex] || theme.image;

  const handleSaveImage = () => {
    if (urlInput.trim()) {
      const updated = { ...customImages, [monthIndex]: urlInput.trim() };
      setCustomImages(updated);
      localStorage.setItem('custom_month_images', JSON.stringify(updated));
    }
    setIsEditing(false);
  };

  const handleResetImage = () => {
    const updated = { ...customImages };
    delete updated[monthIndex];
    setCustomImages(updated);
    localStorage.setItem('custom_month_images', JSON.stringify(updated));
    setIsEditing(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
         const img = new Image();
         img.onload = () => {
            // Resize to prevent blowing up localStorage
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 1200;
            let scaleSize = 1;
            if (img.width > MAX_WIDTH) scaleSize = MAX_WIDTH / img.width;
            
            canvas.width = img.width * scaleSize;
            canvas.height = img.height * scaleSize;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            
            const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
            const updated = { ...customImages, [monthIndex]: dataUrl };
            setCustomImages(updated);
            try {
              localStorage.setItem('custom_month_images', JSON.stringify(updated));
            } catch (err) {
              alert('Image is still too large for local browser storage. Please try a smaller image or use a URL.');
            }
         };
         img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={styles.heroSection}>
      <AnimatePresence mode="wait">
        <motion.div
          key={monthIndex}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ duration: 0.5 }}
          className={`${styles.imageContainer} ${isDragging ? styles.dragging : ''}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <img src={bgImage} alt="Month theme" className={styles.image} />
          
          <div className={styles.overlay}>
             <span className={styles.emoji}>{theme.emoji}</span>
          </div>
          
          <button className={styles.editBtn} onClick={() => { setUrlInput(bgImage); setIsEditing(true); }}>
             <Edit2 size={16} /> Edit Image
          </button>

          <AnimatePresence>
            {isEditing && (
              <motion.div 
                 className={styles.editModal}
                 initial={{ opacity: 0, y: 10, scale: 0.95 }}
                 animate={{ opacity: 1, y: 0, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.95 }}
              >
                 <input 
                   type="text" 
                   value={urlInput} 
                   onChange={e => setUrlInput(e.target.value)} 
                   placeholder="Enter image URL..."
                   className={styles.urlInput}
                   autoFocus
                 />
                 <div className={styles.dragDropHint}>
                    Or drag & drop an image anywhere on this hero section
                 </div>
                 <div className={styles.actionRow}>
                   <button onClick={handleResetImage} className={styles.resetBtn}>Reset Default</button>
                   <div style={{display: 'flex', gap: '8px'}}>
                     <button onClick={() => setIsEditing(false)} className={styles.cancelBtn}><X size={16}/></button>
                     <button onClick={handleSaveImage} className={styles.saveBtn}><Check size={16}/></button>
                   </div>
                 </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className={styles.shapeCutout}></div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
