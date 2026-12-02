import '../style/Footer.css';
import { useT } from '../i18n';
import { LINKS } from '../content/shared';

function Footer() {
  const t = useT();
  const f = t.footer;

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <a href="#top" className="logo footer-logo" aria-label={t.a11y.logo}>
          TM<span className="logo-dot">.</span>
        </a>
        <p className="footer-sites">
          {f.sitesBefore}
          <a href={LINKS.sites} lang="fr">sites.teomathiaud.fr</a>
        </p>
        <p className="footer-copy secondary">{f.copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;
