import { render, screen, within, fireEvent } from '@testing-library/react';
import App from '../components/App';
import { CONTENT } from '../content';
import { LINKS } from '../content/shared';

beforeEach(() => {
  document.documentElement.dataset.theme = 'dark';
  localStorage.clear();
});

describe.each(['fr', 'en'])('page %s', lang => {
  const t = CONTENT[lang];

  it('a un seul h1, le nom', () => {
    render(<App lang={lang} />);
    const h1 = screen.getAllByRole('heading', { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent('Téo Mathiaud');
  });

  it('a une seule navigation visible par écran, avec les quatre ancres', () => {
    const { container } = render(<App lang={lang} />);
    const desktop = container.querySelector('.nav-desktop');
    const links = within(desktop).getAllByRole('link');
    expect(links.map(a => a.getAttribute('href'))).toEqual(t.nav.map(item => `#${item.id}`));
    t.nav.forEach(item => expect(container.querySelector(`section#${item.id}`)).not.toBeNull());
  });

  it('affiche chaque projet une seule fois dans la section Projets', () => {
    render(<App lang={lang} />);
    const section = screen.getByRole('region', { name: t.projects.title });
    const titles = [t.projects.crypto.title, t.projects.nlm.title, ...t.projects.others.map(p => p.title)];
    titles.forEach(title => {
      expect(within(section).getAllByRole('heading', { name: title })).toHaveLength(1);
    });
  });

  it('ne charge la maquette 3D qu\'au clic', () => {
    const { container } = render(<App lang={lang} />);
    expect(container.querySelector('iframe')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: t.projects.crypto.maquetteButton }));
    const iframe = container.querySelector('iframe');
    expect(iframe).not.toBeNull();
    expect(iframe.getAttribute('src')).toContain(LINKS.maquette);
    expect(iframe).toHaveAttribute('title', t.projects.crypto.maquetteTitle);
  });

  it('le lien de langue mène à l\'autre version', () => {
    render(<App lang={lang} />);
    const other = screen.getAllByRole('link', { name: t.a11y.otherLang })[0];
    expect(other).toHaveAttribute('href', lang === 'fr' ? '/en/' : '/');
  });

  it('n\'affiche pas les contenus encore vides', () => {
    render(<App lang={lang} />);
    expect(screen.queryByText(/à fournir|to be provided/i)).toBeNull();
  });
});

describe('thème', () => {
  it('passe en clair, garde le choix et met à jour le libellé', () => {
    const t = CONTENT.fr;
    render(<App lang="fr" />);
    const button = screen.getByRole('button', { name: t.a11y.themeToLight });
    fireEvent.click(button);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('theme')).toBe('light');
    expect(screen.getByRole('button', { name: t.a11y.themeToDark })).toBeInTheDocument();
  });
});

describe('menu mobile', () => {
  it('s\'ouvre, se ferme au clic sur un lien et avec Échap', () => {
    const t = CONTENT.fr;
    const { container } = render(<App lang="fr" />);
    const toggle = screen.getByRole('button', { name: t.a11y.openMenu });
    const menu = container.querySelector('#menu-mobile');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(menu).not.toBeVisible();

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(toggle).toHaveAccessibleName(t.a11y.closeMenu);
    fireEvent.click(within(menu).getByRole('link', { name: t.nav[1].label }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggle);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
