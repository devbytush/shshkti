import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import './styles/tailwind.css';
import './styles/main.css';
import './styles/utilities.css';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);
root.render(
  <LanguageProvider>
    <App />
  </LanguageProvider>
);
