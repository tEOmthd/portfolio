import { useEffect, useState } from 'react';
import '../style/Navbar.css';
import { useT } from '../i18n';
import { useTheme } from '../hooks/useTheme';
import { LINKS } from '../content/shared';

// Cercle à moitié plein
function ThemeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="7.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false">
      {open ? (
        <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      ) : (
        <path d="M3 7h16M3 15h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      )}
    </svg>
  );
}

// FR / EN : la langue affichée en texte, l'autre est un lien vers la même page dans cette langue
function LangSwitch({ className = '' }) {
  const t = useT();
  const items = [
    { lang: 'fr', label: 'FR', href: '/' },
    { lang: 'en', label: 'EN', href: '/en/' },
  ];

  return (
    <p className={`lang-switch ${className}`}>
      {items.map((item, i) => (
        <span key={item.lang} className="lang-item">
          {i > 0 && <span className="lang-sep" aria-hidden="true">/</span>}
          {item.lang === t.lang ? (
            <span className="lang-current" lang={item.lang}>{item.label}</span>
          ) : (
            <a href={item.href} hrefLang={item.lang} lang={item.lang} aria-label={t.a11y.otherLang}>
              {item.label}
            </a>
          )}
        </span>
      ))}
    </p>
  );
}

function Navbar() {
  const t = useT();
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const themeLabel = theme === 'dark' ? t.a11y.themeToLight : t.a11y.themeToDark;

  // Échap ferme le menu mobile
  useEffect(() => {
    if (!open) return;
    const onKey = event => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap nav-bar">
        <a href="#top" className="logo" aria-label={t.a11y.logo} onClick={close}>
          TM<span className="logo-dot">.</span>
        </a>

        <nav className="nav-desktop" aria-label={t.a11y.mainNav}>
          <ul>
            {t.nav.map(item => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <LangSwitch className="desktop-only" />
          <button type="button" className="icon-button desktop-only" onClick={toggleTheme} aria-label={themeLabel}>
            <ThemeIcon />
          </button>
          <a href={LINKS.cv} className="pill pill-solid nav-cv" target="_blank" rel="noopener">
            {t.cv}
          </a>
          <button
            type="button"
            className="icon-button menu-button mobile-only"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setOpen(o => !o)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <div id="menu-mobile" className="mobile-menu mobile-only" hidden={!open}>
        <nav className="wrap" aria-label={t.a11y.mainNav}>
          <ul>
            {t.nav.map(item => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={close}>{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-actions">
            <LangSwitch />
            <button type="button" className="pill pill-outline" onClick={toggleTheme}>
              <ThemeIcon />
              <span>{theme === 'dark' ? t.themeLight : t.themeDark}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
