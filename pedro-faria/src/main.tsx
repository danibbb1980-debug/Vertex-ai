import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { LazyMotion, domAnimation } from 'motion/react'
import App from './App'
import './styles.css'

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <LazyMotion features={domAnimation} strict>
      <App />
    </LazyMotion>
  </StrictMode>,
)
