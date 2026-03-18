// ==============================================
// MAIN.JSX - Application Entry Point
// ==============================================

import React from 'react';
import ReactDOM from 'react-dom/client';

// Import main App component
import App from './App.jsx';

// Import global styles
import './styles/globals.css';

/**
 * React 18 Root Creation
 */
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// ==============================================
// COMPONENT HIERARCHY
// ==============================================
/*
  main.jsx
    └── App.jsx
        ├── StartScreen (when IDLE)
        │   └── Difficulty selection
        │   └── Stats preview
        │   └── How to play guide
        │
        └── GameBoard (when PLAYING/WON/LOST)
            ├── HintPanel (hints for the word)
            ├── Grid (letter cells)
            │   └── Cell (individual letter)
            ├── Keyboard (virtual keyboard)
            ├── Toast (notifications)
            └── GameOverModal (results)
*/
