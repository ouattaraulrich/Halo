# Halo, l'île animée pour Windows

Site vitrine de **Halo** : React, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lenis et un shader WebGL natif.

```bash
npm install
npm run dev
npm test        # horloge de la section « Une journée »
npm run build
```

## Où modifier quoi

- `src/lib/release.js` : version, taille, empreinte et lien de l'installateur. À mettre à jour à chaque version.
- `src/lib/day.js` : textes et états de la section « Une journée ».
- `src/lib/sky.js` : couleurs du ciel, anneau et ton du texte.
- `src/lib/useScroll.js` : état du ciel et de l'île pour chaque section, descente en scène.
- `src/components/island/views.jsx` : contenu et dimensions de chaque état de l'île.
- `src/index.css` et `tailwind.config.js` : jetons du design system.

## Déploiement

Vercel détecte Vite (`npm run build`, dossier `dist`). Les installateurs sont publiés dans le dépôt public [halo-releases](https://github.com/ouattaraulrich/halo-releases).
