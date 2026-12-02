import { useEffect, useRef, useState } from 'react';
import '../style/Maquette3D.css';
import { useT } from '../i18n';
import { IMAGES, LINKS } from '../content/shared';
import Img from './Img';
import ExternalLink from './ExternalLink';

// mode intégré de la maquette (sans son propre menu)
const EMBED_URL = `${LINKS.maquette}/?embed=1`;

/*
 * Capture de l'époque romaine tant qu'on n'a pas cliqué : l'iframe 3D ne se charge jamais seule.
 * Sur mobile, le bouton ouvre la maquette dans un nouvel onglet : une iframe 3D dans une page
 * qui défile capte le doigt.
 */
function Maquette3D() {
  const t = useT();
  const c = t.projects.crypto;
  const [active, setActive] = useState(false);
  const frameRef = useRef(null);

  useEffect(() => {
    if (active) frameRef.current?.focus();
  }, [active]);

  return (
    <div className="maquette" data-clip>
      {active ? (
        <iframe
          ref={frameRef}
          src={EMBED_URL}
          title={c.maquetteTitle}
          allow="fullscreen; xr-spatial-tracking"
          allowFullScreen
        />
      ) : (
        <>
          <Img
            image={IMAGES.maquetteRomaine}
            alt={c.romaineAlt}
            sizes="(min-width: 1440px) 760px, (min-width: 1024px) 54vw, 100vw"
            lazy={false}
          />
          <button type="button" className="pill maquette-button desktop-only" onClick={() => setActive(true)}>
            {c.maquetteButton}
          </button>
          <ExternalLink href={LINKS.maquette} className="pill maquette-button mobile-only">
            {c.maquetteButton}
          </ExternalLink>
        </>
      )}
    </div>
  );
}

export default Maquette3D;
