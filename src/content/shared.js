// Données communes aux deux langues : adresses, technos, images

export const SITE_URL = 'https://teomathiaud.fr';
export const PERSON_ID = `${SITE_URL}/#person`;

export const LINKS = {
  email: 'mathiaud.teo@gmail.com',
  linkedin: 'https://www.linkedin.com/in/teomthd',
  github: 'https://github.com/tEOmthd',
  cv: '/teo-mathiaud-cv.pdf',
  maquette: 'https://cryptoportique-viewer.vercel.app',
  nlm: 'https://nlmproduction.fr',
  sites: 'https://sites.teomathiaud.fr',
  devart: 'https://github.com/tEOmthd/DevArt20206',
  passwordManager: 'https://github.com/tEOmthd/GestionnaireDeMotDepasse',
};

export const TECH = {
  crypto: 'Unity 6, C#, XR Interaction Toolkit, Three.js, Node.js, Socket.IO',
  nlm: 'React, Strapi (TypeScript), PostgreSQL, Vercel',
  devart: 'Unity 6 (URP), C#, XR Interaction Toolkit, OpenXR, XR Hands, Animation Rigging',
  passwordManager: 'Java',
  harsco: 'Power Apps, Power Automate, Power BI, SharePoint',
};

// Chaque image : fichiers WebP dans public/images, largeur et hauteur du plus grand
export const IMAGES = {
  maquetteRomaine: {
    src: '/images/maquette-romaine-1200.webp',
    srcSet: '/images/maquette-romaine-760.webp 760w, /images/maquette-romaine-1200.webp 1200w',
    width: 1200,
    height: 750,
  },
  maquetteMedievale: {
    src: '/images/maquette-medievale-760.webp',
    srcSet: '/images/maquette-medievale-400.webp 400w, /images/maquette-medievale-760.webp 760w',
    width: 760,
    height: 475,
  },
  nlm: {
    src: '/images/nlm-production-1200.webp',
    srcSet: '/images/nlm-production-640.webp 640w, /images/nlm-production-1200.webp 1200w',
    width: 1200,
    height: 900,
  },
  passwordManager: {
    src: '/images/gestionnaire-mots-de-passe-400.webp',
    width: 400,
    height: 250,
  },
  // TODO : capture de DevArt, à fournir
  devart: null,
  // Photo de la Ville d'Arles, journée professionnelle du 2 juin 2026
  cryptoStage: {
    src: '/images/stage-cryptoportiques-800.webp',
    srcSet: '/images/stage-cryptoportiques-400.webp 400w, /images/stage-cryptoportiques-800.webp 800w',
    width: 800,
    height: 500,
  },
  photo: {
    src: '/images/teo-mathiaud-720.webp',
    srcSet: '/images/teo-mathiaud-400.webp 400w, /images/teo-mathiaud-720.webp 720w',
    width: 720,
    height: 900,
  },
};

// Pour le JSON-LD (knowsAbout)
export const KNOWS_ABOUT = [
  'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS',
  'Node.js', 'Express', 'Strapi', 'PHP', 'Laravel',
  'Unity', 'C#', 'XR Interaction Toolkit', 'Three.js',
  'C++', 'Java', 'Linux', 'Bash',
  'MySQL', 'PostgreSQL', 'Docker', 'Git', 'CI/CD',
  'Power Apps', 'Power Automate', 'Power BI', 'SharePoint',
];

// Identifiant de la carte du projet principal, visé par le lien « Voir le projet » du parcours
export const CRYPTO_ID = 'cryptoporticusvr';
