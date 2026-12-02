# Portfolio de Téo Mathiaud

Mon portfolio : mes projets, mes stages et ma formation. Je suis en Master Informatique ILSEN à Avignon Université et je cherche une alternance.

**En ligne : [teomathiaud.fr](https://teomathiaud.fr/)**

![Capture du portfolio](docs/capture.png)

## Stack

- React 19 et Vite, pages pré-rendues au build (`scripts/prerender.js`)
- CSS par composant, sans framework
- Une URL par langue : `/` en français, `/en/` en anglais
- Tests avec Vitest et React Testing Library
- Déployé sur Cloudflare Workers à chaque push sur `main`

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:5173/
npm run test:run   # tests
npm run build      # build de production dans dist/
```
