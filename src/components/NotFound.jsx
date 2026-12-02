import '../style/App.css';
import '../style/NotFound.css';
import { CONTENT } from '../content';

// Page 404, en français puis en anglais : on ne sait pas de quelle version vient le visiteur
function NotFound() {
  const { fr, en } = CONTENT;
  return (
    <main className="wrap not-found">
      <a href="/" className="not-found-logo" aria-label={fr.a11y.logo}>
        TM<span className="logo-dot">.</span>
      </a>
      <h1 className="not-found-title">{fr.notFound.title}</h1>
      <p className="not-found-text">{fr.notFound.text}</p>
      <a href="/" className="pill pill-solid">{fr.notFound.back}</a>
      <div lang="en" className="not-found-en">
        <p className="secondary">{en.notFound.title}. {en.notFound.text}</p>
        <a href="/en/" className="text-link">{en.notFound.back}</a>
      </div>
    </main>
  );
}

export default NotFound;
