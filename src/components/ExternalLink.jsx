import { useT } from '../i18n';

// Lien vers un autre site, ouvert dans un nouvel onglet (annoncé aux lecteurs d'écran)
function ExternalLink({ href, className, children }) {
  const t = useT();
  return (
    <a href={href} className={className} target="_blank" rel="noopener">
      {children}
      <span className="visually-hidden"> {t.a11y.newTab}</span>
    </a>
  );
}

export default ExternalLink;
