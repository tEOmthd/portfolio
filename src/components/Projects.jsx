import '../style/Projects.css';
import { useT } from '../i18n';
import { IMAGES, LINKS, TECH, CRYPTO_ID } from '../content/shared';
import Img from './Img';
import ExternalLink from './ExternalLink';
import Maquette3D from './Maquette3D';
import Split from './Split';

function Facts({ items }) {
  return (
    <dl className="project-facts">
      {items.map(item => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function MainProject() {
  const t = useT();
  const p = t.projects;
  const c = p.crypto;

  return (
    <article id={CRYPTO_ID} className="project-main" aria-labelledby="crypto-title">
      <div className="project-main-visual">
        <Maquette3D />
        <div className="project-thumbs" data-reveal>
          <Img
            image={IMAGES.maquetteMedievale}
            alt={c.medievaleAlt}
            sizes="(min-width: 1440px) 372px, (min-width: 1024px) 27vw, 50vw"
            className="project-thumb"
          />
          {IMAGES.cryptoStage && c.stageAlt && (
            <Img image={IMAGES.cryptoStage} alt={c.stageAlt} sizes="(min-width: 1024px) 27vw, 50vw" className="project-thumb" />
          )}
        </div>
      </div>

      <div className="project-main-text" data-reveal-group>
        <p className="secondary small">{c.context}</p>
        <h3 id="crypto-title" className="project-title-xl">{c.title}</h3>
        <p className="project-hook">{c.hook}</p>
        <Facts
          items={[
            { label: p.role, value: c.role },
            { label: p.built, value: c.built },
            { label: p.outcome, value: c.outcome },
            { label: p.tech, value: TECH.crypto },
          ]}
        />
        <div className="project-links">
          <ExternalLink href={LINKS.maquette} className="pill pill-solid">{c.cta}</ExternalLink>
          <span className="secondary small">{c.privateCode}</span>
        </div>
        <details className="project-details">
          <summary>{p.details}</summary>
          <ul>
            {c.details.map(item => <li key={item}>{item}</li>)}
          </ul>
        </details>
      </div>
    </article>
  );
}

function SecondaryProject() {
  const t = useT();
  const p = t.projects;
  const n = p.nlm;

  return (
    <article className="project-secondary" aria-labelledby="nlm-title">
      <div className="project-secondary-visual" data-clip>
        <Img image={IMAGES.nlm} alt={n.imageAlt} sizes="(min-width: 1440px) 616px, (min-width: 1024px) 45vw, 100vw" />
      </div>
      <div className="project-secondary-text" data-reveal-group>
        <p className="secondary small">{n.context}</p>
        <h3 id="nlm-title" className="project-title-l">{n.title}</h3>
        <p className="project-hook project-hook-s">{n.hook}</p>
        <Facts
          items={[
            { label: p.role, value: n.role },
            { label: p.tech, value: TECH.nlm },
          ]}
        />
        <div className="project-links">
          <ExternalLink href={LINKS.nlm} className="text-link">{n.link}</ExternalLink>
          <span className="secondary small">{n.privateCode}</span>
        </div>
        <details className="project-details">
          <summary>{p.details}</summary>
          <p>{n.details}</p>
        </details>
      </div>
    </article>
  );
}

function OtherProjects() {
  const t = useT();
  const p = t.projects;

  return (
    <div className="others">
      <h3 className="others-title" data-reveal>{p.othersTitle}</h3>
      <ul className="others-list">
        {p.others.map(project => {
          const image = IMAGES[project.id];
          const hasThumb = Boolean(image && project.imageAlt);
          return (
            <li key={project.id} className={hasThumb ? 'other' : 'other other-no-thumb'} data-reveal>
              {hasThumb && (
                <Img image={image} alt={project.imageAlt} sizes="200px" className="other-thumb" />
              )}
              <div className="other-text">
                {project.context && <p className="secondary small">{project.context}</p>}
                <h4 className="other-title">{project.title}</h4>
                <p>{project.text}</p>
                <p className="tech-line">{TECH[project.id]}</p>
              </div>
              <div className="other-side">
                {project.role && <p className="small">{project.role}</p>}
                <ExternalLink href={LINKS[project.id]} className="text-link">{p.codeOnGithub}</ExternalLink>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Projects() {
  const t = useT();

  return (
    <section id={t.nav[0].id} className="section projects" aria-labelledby="projects-title">
      <div className="wrap">
        <h2 id="projects-title" className="section-title" data-split><Split text={t.projects.title} /></h2>
        <MainProject />
        <SecondaryProject />
        <OtherProjects />
      </div>
    </section>
  );
}

export default Projects;
