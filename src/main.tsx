import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CV } from './components/CV';
import { cvEs } from './data/cv.es';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CV data={cvEs} />
  </StrictMode>,
);
