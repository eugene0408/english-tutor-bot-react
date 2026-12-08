import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initTelegramApp } from './utils/telegram';
import './index.css';
import App from './App.jsx';

initTelegramApp();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
