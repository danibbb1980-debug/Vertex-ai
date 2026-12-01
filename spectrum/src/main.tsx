import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/urbanist/latin-300.css'
import '@fontsource/urbanist/latin-600.css'
import '@fontsource/hanken-grotesk/latin-400.css'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
