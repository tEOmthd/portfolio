// Pré-rendu : écrit dist/index.html (FR), dist/en/index.html (EN), dist/404.html et dist/sitemap.xml
// à partir du gabarit construit par Vite et de l'entrée serveur (dist-ssr).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist';
const SSR = 'dist-ssr';
const server = await import(pathToFileURL(join(SSR, 'entry-server.js')).href);
const { CONTENT, LANGS, SITE_URL, PERSON_ID, LINKS, IMAGES, KNOWS_ABOUT } = server;

const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const today = new Date().toISOString().slice(0, 10);

const escapeAttr = value =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeText = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// JSON dans une balise script : on neutralise « < » pour qu'aucun texte ne puisse fermer la balise
const jsonScript = data => JSON.stringify(data, null, 2).replace(/</g, '\\u003c');

const pageUrl = lang => SITE_URL + CONTENT[lang].path;

// Police du titre (h1) : la seule préchargée
const titleFont = readdirSync(join(DIST, 'assets')).find(f => /^funnel-display-latin-600-normal-.*\.woff2$/.test(f));
if (!titleFont) throw new Error('Police Funnel Display 600 introuvable dans dist/assets');
const fontPreload = `<link rel="preload" href="/assets/${titleFont}" as="font" type="font/woff2" crossorigin />`;

function structuredData(lang) {
  const t = CONTENT[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: pageUrl(lang),
    name: t.meta.title,
    inLanguage: lang,
    dateModified: today,
    mainEntity: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Téo Mathiaud',
      url: `${SITE_URL}/`,
      image: SITE_URL + IMAGES.photo.src,
      jobTitle: t.meta.jobTitle,
      sameAs: [LINKS.linkedin, LINKS.github],
      knowsAbout: KNOWS_ABOUT,
      knowsLanguage: ['fr', 'en'],
    },
  };
}

function head(lang) {
  const t = CONTENT[lang];
  const other = LANGS.find(l => l !== lang);
  const url = pageUrl(lang);
  const image = SITE_URL + t.meta.ogImage;
  const meta = (attr, key, content) => `<meta ${attr}="${key}" content="${escapeAttr(content)}" />`;

  return [
    `<title>${escapeText(t.meta.title)}</title>`,
    meta('name', 'description', t.meta.description),
    meta('name', 'author', 'Téo Mathiaud'),
    `<link rel="canonical" href="${url}" />`,
    ...LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${pageUrl(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl('fr')}" />`,
    fontPreload,
    meta('property', 'og:type', 'profile'),
    meta('property', 'og:site_name', 'Téo Mathiaud'),
    meta('property', 'og:title', t.meta.title),
    meta('property', 'og:description', t.meta.description),
    meta('property', 'og:url', url),
    meta('property', 'og:locale', t.meta.locale),
    meta('property', 'og:locale:alternate', CONTENT[other].meta.locale),
    meta('property', 'og:image', image),
    meta('property', 'og:image:type', 'image/png'),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', t.meta.ogImageAlt),
    meta('property', 'profile:first_name', 'Téo'),
    meta('property', 'profile:last_name', 'Mathiaud'),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', t.meta.title),
    meta('name', 'twitter:description', t.meta.description),
    meta('name', 'twitter:image', image),
    meta('name', 'twitter:image:alt', t.meta.ogImageAlt),
    `<script type="application/ld+json">\n${jsonScript(structuredData(lang))}\n</script>`,
  ].join('\n    ');
}

function page(lang, body, headHtml) {
  return template
    .replace('<html lang="fr"', `<html lang="${lang}"`)
    .replace('<!--head-->', headHtml)
    .replace('<!--app-->', body);
}

for (const lang of LANGS) {
  const html = page(lang, server.render(lang), head(lang));
  const dir = lang === 'fr' ? DIST : join(DIST, lang);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
  console.log(`✓ ${CONTENT[lang].path}`);
}

// 404 : pas de JavaScript (rien à hydrater), pas d'indexation
const notFound = page(
  'fr',
  server.renderNotFound(),
  [
    `<title>${escapeText(CONTENT.fr.notFound.metaTitle)}</title>`,
    '<meta name="robots" content="noindex" />',
    fontPreload,
  ].join('\n    ')
)
  .replace(/\s*<script type="module"[^>]*><\/script>/g, '')
  .replace(/\s*<link rel="modulepreload"[^>]*>/g, '');
writeFileSync(join(DIST, '404.html'), notFound);
console.log('✓ 404.html');

const alternates = LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${pageUrl(l)}" />`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl('fr')}" />`)
  .join('\n');
const urls = LANGS.map(lang => [
  '  <url>',
  `    <loc>${pageUrl(lang)}</loc>`,
  `    <lastmod>${today}</lastmod>`,
  alternates,
  '  </url>',
].join('\n')).join('\n');
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  urls,
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(DIST, 'sitemap.xml'), sitemap);
console.log('✓ sitemap.xml');

rmSync(SSR, { recursive: true, force: true });
