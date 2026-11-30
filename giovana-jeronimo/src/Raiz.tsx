import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import App from './App';

export function Raiz() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>
  );
}
