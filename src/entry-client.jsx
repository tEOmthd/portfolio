import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource/funnel-display/latin-600.css';
import '@fontsource/funnel-sans/latin-400.css';
import '@fontsource/funnel-sans/latin-500.css';
import '@fontsource/funnel-sans/latin-600.css';
import '@fontsource/syne/latin-800.css';

import App from './components/App.jsx';

const lang = window.location.pathname.startsWith('/en') ? 'en' : 'fr';
const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);

// En production la page est pré-rendue : React reprend le HTML existant
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  document.documentElement.lang = lang;
  createRoot(root).render(app);
}

// Animations chargées à part, après l'affichage : elles ne retardent pas la page
import('./motion.js').then(m => m.initMotion());
