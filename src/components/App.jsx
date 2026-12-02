import '../style/App.css';
import { I18nContext, useT } from '../i18n';
import { CONTENT } from '../content';
import Navbar from './Navbar';
import Hero from './Hero';
import Projects from './Projects';
import Background from './Background';
import About from './About';
import Contact from './Contact';
import Footer from './Footer';

function Page() {
  const t = useT();
  return (
    <>
      <a className="skip-link" href="#contenu">{t.a11y.skip}</a>
      <Navbar />
      <main id="contenu" tabIndex={-1}>
        <Hero />
        <Projects />
        <Background />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App({ lang = 'fr' }) {
  return (
    <I18nContext.Provider value={CONTENT[lang]}>
      <Page />
    </I18nContext.Provider>
  );
}

export default App;
