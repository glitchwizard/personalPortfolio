import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App';

createRoot(document.getElementById('react-app-root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
