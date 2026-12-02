// Rendu au build (scripts/prerender.js) : le HTML de chaque URL contient toute la page
import { renderToString } from 'react-dom/server';
import App from './components/App.jsx';
import NotFound from './components/NotFound.jsx';

export { CONTENT, LANGS } from './content';
export { SITE_URL, PERSON_ID, LINKS, IMAGES, KNOWS_ABOUT } from './content/shared';

export function render(lang) {
  return renderToString(<App lang={lang} />);
}

export function renderNotFound() {
  return renderToString(<NotFound />);
}
