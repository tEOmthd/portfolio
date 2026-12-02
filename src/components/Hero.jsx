import '../style/Hero.css';
import { useT } from '../i18n';
import { LINKS } from '../content/shared';
import Split from './Split';

function Hero() {
  const t = useT();
  const { hero } = t;
  const projectsId = t.nav[0].id;
  const contactId = t.nav[3].id;

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <h1 id="hero-title" className="hero-name"><Split text={hero.name} /></h1>
        <p className="hero-lead">{hero.lead}</p>

        <dl className="hero-search">
          {hero.search.map((item, i) => (
            <div key={item.label} className={`hero-search-item hero-search-${i}`}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="hero-cta">
          <a href={`#${projectsId}`} className="pill pill-solid">{hero.ctaProjects}</a>
          <a href={LINKS.cv} className="pill pill-outline" download>{hero.ctaCv}</a>
          <a href={`#${contactId}`} className="text-link">{hero.ctaContact}</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
