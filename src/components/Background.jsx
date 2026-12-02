import '../style/Background.css';
import { useT } from '../i18n';
import { TECH, CRYPTO_ID } from '../content/shared';
import Split from './Split';

function Entry({ item, seeProject }) {
  return (
    <li className="entry" data-reveal>
      <p className="entry-date">
        {item.current && <span className="entry-dot" aria-hidden="true" />}
        <span className="entry-when">{item.date}</span>
        {item.type && <span className="secondary">{item.type}</span>}
      </p>
      <h4 className="entry-title">{item.title}</h4>
      {item.place && <p className="secondary entry-sub">{item.place}</p>}
      {item.text && (
        <p className={item.place ? 'entry-text' : 'secondary entry-sub'}>
          {item.text}
          {item.projectLink && (
            <>
              {' '}
              <a href={`#${CRYPTO_ID}`} className="entry-link">{seeProject}</a>
            </>
          )}
        </p>
      )}
      {item.list && (
        <ul className="entry-list secondary">
          {item.list.map(line => <li key={line}>{line}</li>)}
        </ul>
      )}
      {item.techKey && <p className="tech-line entry-tech">{TECH[item.techKey]}</p>}
    </li>
  );
}

function Background() {
  const t = useT();
  const b = t.background;

  return (
    <section id={t.nav[1].id} className="section" aria-labelledby="background-title">
      <div className="wrap">
        <h2 id="background-title" className="section-title" data-split><Split text={b.title} /></h2>
        <div className="background-columns">
          <div>
            <h3 className="column-title" data-reveal>{b.experienceTitle}</h3>
            <ol className="entries">
              {b.experience.map(item => <Entry key={item.id} item={item} seeProject={b.seeProject} />)}
            </ol>
          </div>
          <div>
            <h3 className="column-title" data-reveal>{b.educationTitle}</h3>
            <ol className="entries">
              {b.education.map(item => <Entry key={item.id} item={item} />)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Background;
