# Creative Wall Calendar React Component

This is a highly interactive, aesthetically-focused wall calendar component built as part of a UI engineering assessment. It shifts away from boring date-pickers towards a playful, skeuomorphic, and premium user experience.

## ✨ Features

- **Skeuomorphic Wall Aesthetic**: A beautifully styled calendar featuring a spiral binder top edge, dynamically changing months with contextual hero images.
- **Draggable Sticky Notes**: Jot down quick memos on brightly colored sticky notes that you can drag anywhere across the calendar interface.
- **Mindmap Diary Entries**: Double-click any date to open the side panel diary editor.
- **Flawless Date Range Selection**: Smoothly select and view your start/end intervals.
- **Monthly Themes**: Every month brings its own hero image, emoji icon, and accent color.

## 🚀 Tech Stack

- **Framework**: `Next.js` (App Router)
- **Styling**: `Vanilla CSS Modules` (chosen for strict control over custom shapes, physical gradients, and shadows without the bulk of utility frameworks).
- **Animations**: `framer-motion` for fluid mindmap panel entrance and sticky note dragging dynamics.
- **Date Management**: `date-fns`.
- **Icons**: `lucide-react`.
- **Persistence**: Standard `localStorage` (No backend required!).

## 🛠️ How to run locally

Make sure you have Node.js installed, then execute:

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Navigate to `http://localhost:3000` in your browser.

## Architecture & Choices

Instead of relying on heavy pre-built component libraries, this calendar grid is mathematically rendered using `date-fns`. 
1. `MonthGrid` parses month start/end against Monday-Sunday alignment.
2. `DayCell` renders visually distinguished states (weekend colors, range backgrounds, active mindmap focus).
3. We used client-side data (`localStorage`) mapped intricately via standard hooks across custom component trees to emulate a rich user experience without an API.
