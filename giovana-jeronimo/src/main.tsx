import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { Raiz } from './Raiz';
import './index.css';

const el = document.getElementById('root')!;
const arvore = (
  <StrictMode>
    <Raiz />
  </StrictMode>
);
// Em produção o HTML vem pré-renderizado (scripts/prerender.mjs); em dev, renderiza do zero.
if (el.hasChildNodes()) hydrateRoot(el, arvore);
else createRoot(el).render(arvore);
