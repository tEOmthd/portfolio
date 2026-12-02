import { createContext, useContext } from 'react';
import { CONTENT } from './content';

// Textes de la langue de la page : / en français, /en/ en anglais
export const I18nContext = createContext(CONTENT.fr);

export function useT() {
  return useContext(I18nContext);
}
