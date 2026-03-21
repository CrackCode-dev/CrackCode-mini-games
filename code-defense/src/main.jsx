// MAIN.JSX - Application Entry Point
// This file bootstraps our React application

import React from 'react';
import ReactDOM from 'react-dom/client';

// Import main App component
import App from './App.jsx';

// Import global styles
import './styles/globals.css';

/**
 * React 18 Root Creation
 * 
 * Creates a React root and renders our app
 */
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

