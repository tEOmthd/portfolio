import { useSyncExternalStore } from 'react';

// Couleur de la barre du navigateur, une par thème
export const THEME_COLORS = { dark: '#2A1A2E', light: '#F4F1F5' };

const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Le thème vit sur <html data-theme>, posé avant l'affichage par le script de index.html
function getTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // stockage indisponible (navigation privée) : le choix ne sera pas gardé
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  listeners.forEach(listener => listener());
}

// Le rendu serveur sort toujours en sombre, le thème par défaut
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => 'dark');
  const toggle = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  return [theme, toggle];
}
