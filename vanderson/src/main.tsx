import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import '@fontsource/brygada-1918/latin-500.css';
import '@fontsource/hanken-grotesk/latin-400.css';
import '@fontsource/hanken-grotesk/latin-600.css';
import './styles.css';
import App from './App';

hydrateRoot(document.getElementById('root')!, <StrictMode><App /></StrictMode>);
