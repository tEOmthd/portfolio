import '../style/Contact.css';
import { useT } from '../i18n';
import { LINKS } from '../content/shared';
import ExternalLink from './ExternalLink';
import Split from './Split';

function Contact() {
  const t = useT();
  const c = t.contact;

  return (
    <section id={t.nav[3].id} className="section" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="section-title" data-split><Split text={c.title} /></h2>
        <p className="contact-text" data-reveal>{c.text}</p>
        <a href={`mailto:${LINKS.email}`} className="contact-email" data-reveal>{LINKS.email}</a>
        <div className="contact-links" data-reveal-group>
          <a href={LINKS.cv} className="pill pill-solid" download>{c.cv}</a>
          <ExternalLink href={LINKS.linkedin} className="text-link">LinkedIn</ExternalLink>
          <ExternalLink href={LINKS.github} className="text-link">GitHub</ExternalLink>
        </div>
      </div>
    </section>
  );
}

export default Contact;
