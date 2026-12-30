import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { injectStyles } from './styles.js';
import App from './App.jsx';

injectStyles();

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
