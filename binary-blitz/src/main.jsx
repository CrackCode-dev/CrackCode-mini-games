import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/globals.css';

// Get the root element from index.html
const rootElement = document.getElementById('root');

// Create a React root
const root = ReactDOM.createRoot(rootElement);

// StrictMode helps catch common bugs during development
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
