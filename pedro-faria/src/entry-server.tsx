import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { LazyMotion, domAnimation } from 'motion/react'
import App from './App'

export function render() {
  return renderToString(
    <StrictMode>
      <LazyMotion features={domAnimation} strict>
        <App />
      </LazyMotion>
    </StrictMode>,
  )
}
