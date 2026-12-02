import '../style/About.css';
import { useT } from '../i18n';
import { IMAGES } from '../content/shared';
import Img from './Img';
import Split from './Split';

function About() {
  const t = useT();
  const a = t.about;

  return (
    <section id={t.nav[2].id} className="section" aria-labelledby="about-title">
      <div className="wrap about">
        <h2 id="about-title" className="section-title about-title" data-split><Split text={a.title} /></h2>
        <div className="about-photo" data-clip>
          <Img image={IMAGES.photo} alt={a.photoAlt} sizes="(min-width: 768px) 360px, 100vw" />
        </div>

        <div className="about-content">
          {a.intro.length > 0 && (
            <div className="about-intro" data-reveal>
              {a.intro.map(sentence => <p key={sentence}>{sentence}</p>)}
            </div>
          )}

          <div className="about-grid" data-reveal-group>
            <div className="about-stack">
              <h3 className="about-label">{a.stackTitle}</h3>
              <dl>
                {a.stack.map(row => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="about-side">
              <div>
                <h3 className="about-label">{a.languagesTitle}</h3>
                <ul>
                  {a.languages.map(language => <li key={language}>{language}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="about-label">{a.outsideTitle}</h3>
                <p>{a.outside}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
