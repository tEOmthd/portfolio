import { CONTENT } from '../content';
import * as shared from '../content/shared';

// Toutes les chaînes d'un objet, avec leur chemin
function strings(value, path = '') {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));
  }
  return [];
}

// Forme d'un objet : clés et longueurs des listes, sans les valeurs
function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(k => [k, shape(value[k])]));
  }
  return typeof value;
}

describe('contenu', () => {
  it('le français et l\'anglais ont exactement les mêmes champs', () => {
    expect(shape(CONTENT.en)).toEqual(shape(CONTENT.fr));
  });

  it('aucun tiret cadratin ni demi-cadratin', () => {
    const all = [...strings(CONTENT.fr), ...strings(CONTENT.en), ...strings({ ...shared })];
    // U+2013 (demi-cadratin) et U+2014 (cadratin), écrits en code pour ne pas en avoir dans le fichier
    const withDash = all.filter(([, text]) => new RegExp('[\\u2013\\u2014]').test(text));
    expect(withDash).toEqual([]);
  });

  it('aucun « à fournir » affiché', () => {
    const all = [...strings(CONTENT.fr), ...strings(CONTENT.en)];
    expect(all.filter(([, text]) => /à fournir|to be provided/i.test(text))).toEqual([]);
  });

  it('un même texte vide en FR l\'est aussi en EN (contenus à fournir)', () => {
    const fr = Object.fromEntries(strings(CONTENT.fr));
    const en = Object.fromEntries(strings(CONTENT.en));
    for (const [path, text] of Object.entries(fr)) {
      expect([path, text === '']).toEqual([path, en[path] === '']);
    }
  });
});
