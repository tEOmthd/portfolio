// Tous les textes de la version française (https://teomathiaud.fr/)

const fr = {
  lang: 'fr',
  path: '/',

  meta: {
    title: 'Téo Mathiaud, développeur web et VR',
    description: 'Développeur web et VR en Master Informatique à Avignon. Je cherche une alternance en développement logiciel, à Avignon ou Nîmes, dès septembre 2027.',
    locale: 'fr_FR',
    ogImage: '/og-image-fr.png',
    ogImageAlt: 'Téo Mathiaud, développeur web et VR. Je cherche une alternance en développement logiciel, à Avignon ou Nîmes, dès septembre 2027.',
    jobTitle: 'Développeur web et VR',
  },

  a11y: {
    skip: 'Aller au contenu',
    logo: 'Téo Mathiaud, haut de page',
    mainNav: 'Navigation principale',
    language: 'Langue',
    otherLang: 'English version',
    themeToLight: 'Passer au thème clair',
    themeToDark: 'Passer au thème sombre',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    newTab: '(nouvel onglet)',
  },

  nav: [
    { id: 'projets', label: 'Projets' },
    { id: 'parcours', label: 'Parcours' },
    { id: 'a-propos', label: 'À propos' },
    { id: 'contact', label: 'Contact' },
  ],
  cv: 'CV',
  themeLight: 'Thème clair',
  themeDark: 'Thème sombre',

  hero: {
    name: 'Téo Mathiaud',
    lead: 'Je développe des applications web et des applications VR. Je suis en Master Informatique ILSEN à Avignon Université.',
    search: [
      { label: 'Je cherche', value: 'Une alternance en développement logiciel' },
      { label: 'Rythme', value: '2 semaines en entreprise, 2 semaines en cours' },
      { label: 'Secteur', value: 'Avignon, Nîmes' },
      { label: 'Début', value: 'Septembre 2027' },
    ],
    ctaProjects: 'Voir mes projets',
    ctaCv: 'Télécharger mon CV',
    ctaContact: 'Me contacter',
  },

  projects: {
    title: 'Projets',
    role: 'Mon rôle',
    built: "Ce que j'ai fait",
    outcome: 'Résultat',
    tech: 'Technos',
    details: 'Détails techniques',
    crypto: {
      context: "Stage, Service Patrimoine de la Ville d'Arles, mars à juin 2026",
      title: 'CryptoporticusVR',
      hook: "Une visite virtuelle des cryptoportiques d'Arles, un site UNESCO que les personnes à mobilité réduite ne peuvent pas visiter.",
      role: 'Seul développeur et Product Owner, pendant 3 mois de stage.',
      built: 'Une application Unity pour PC et casques Meta Quest 3 et 3S, et le serveur multijoueur qui permet de faire la visite à plusieurs sur le même Wi-Fi.',
      outcome: 'Présentée le 2 juin 2026 à une journée professionnelle à Arles, puis au public aux Journées européennes du patrimoine en septembre 2026.',
      cta: 'Ouvrir la maquette web',
      privateCode: "Code privé (Ville d'Arles)",
      maquetteButton: 'Manipuler la maquette 3D',
      maquetteTitle: "Maquette 3D des cryptoportiques d'Arles",
      romaineAlt: "Maquette 3D des cryptoportiques d'Arles, époque romaine : les galeries souterraines vues d'en haut.",
      medievaleAlt: "Maquette 3D des cryptoportiques d'Arles, époque médiévale : vue à l'intérieur d'une galerie voûtée.",
      stageAlt: "Présentation du stage le 2 juin 2026 à Arles, devant la diapositive « Scénariser la visite numérique des Cryptoportiques ».",
      details: [
        'La première version vient d\'un projet tutoré du BUT, fait en équipe. Pendant le stage, j\'étais le seul développeur et le Product Owner.',
        'Application Unity 6 en C# pour PC et Meta Quest 3 et 3S, avec XR Interaction Toolkit.',
        'Serveur multijoueur en Node.js et Socket.IO : les casques se connectent sur le même Wi-Fi et font la visite ensemble.',
        "Maquette web en Three.js : reconstitution par époques, points d'intérêt, ville actuelle générée à partir d'OpenStreetMap.",
        "Travail avec Laokess (scénarisation), l'école MoPA (reconstruction 3D par nuage de points) et des étudiants en patrimoine et en multimédia.",
        "J'ai rédigé la documentation de passation.",
      ],
    },
    nlm: {
      context: 'Projet client, en ligne',
      title: 'NLM Production',
      hook: "Le site d'une vidéaste et photographe d'Avignon, qui publie ses photos et ses vidéos sans passer par moi.",
      role: "Développeur full-stack. J'ai conçu le design avec la cliente, développé le site, mis en place l'hébergement et le déploiement automatique. Je le maintiens.",
      link: 'nlmproduction.fr',
      privateCode: 'Code privé (client)',
      imageAlt: "Haut de la page d'accueil de nlmproduction.fr : le titre NLM Production, Vidéaste et Photographe, sur une grande photo.",
      details: "Front en React. Back Strapi en TypeScript, où la cliente gère ses photos et ses vidéos. Base PostgreSQL. J'ai mis en place l'hébergement et le déploiement automatique.",
    },
    othersTitle: 'Autres projets',
    codeOnGithub: 'Code sur GitHub',
    others: [
      {
        id: 'devart',
        context: 'Projet BUT, en équipe de 4, en 48 h',
        title: 'DevArt, escape game en VR',
        text: 'Le joueur enregistre ses mouvements pendant 10 secondes, puis un clone les rejoue pendant qu\'il agit ailleurs.',
        role: "Développeur, comme les autres membres de l'équipe.",
        imageAlt: '',
      },
      {
        id: 'passwordManager',
        context: 'Projet scolaire',
        title: 'Gestionnaire de mots de passe',
        text: 'Une application de bureau en Java, avec chiffrement AES et mot de passe maître haché.',
        role: 'Développeur.',
        imageAlt: "Fenêtre du gestionnaire de mots de passe : un tableau des comptes enregistrés, avec leur date d'expiration.",
      },
    ],
  },

  background: {
    title: 'Parcours',
    experienceTitle: 'Expérience',
    educationTitle: 'Formation',
    seeProject: 'Voir le projet',
    experience: [
      {
        id: 'arles',
        date: 'Mars à juin 2026',
        type: 'Stage',
        title: "Service Patrimoine, Ville d'Arles",
        text: "J'ai développé CryptoporticusVR.",
        projectLink: true,
        techKey: 'crypto',
      },
      {
        id: 'harsco',
        date: 'Mars à juin 2025',
        type: 'Stage',
        title: 'Harsco Environmental',
        place: 'Site ArcelorMittal de Fos-sur-Mer',
        text: 'Une application Power Apps de saisie sur tablette, pour remplacer des rapports papier. Données dans des listes SharePoint, flux Power Automate, rapports Power BI hebdomadaires avec indicateurs. Contrainte principale : être utilisable sans formation par les équipes terrain.',
        techKey: 'harsco',
      },
    ],
    education: [
      {
        id: 'master',
        date: 'Depuis sept. 2026',
        current: true,
        title: 'Master Informatique ILSEN',
        text: 'Ingénierie du Logiciel de la Société Numérique, Avignon Université',
      },
      {
        id: 'but',
        date: '2023 à 2026',
        title: 'BUT Informatique',
        text: "IUT Aix-Marseille, site d'Arles",
      },
      {
        id: 'certifications',
        date: '2026',
        type: 'Certifications',
        title: 'Anthropic',
        list: ['Claude 101', 'Claude Code 101', 'Introduction to Claude'],
      },
    ],
  },

  about: {
    title: 'À propos',
    photoAlt: 'Portrait de Téo Mathiaud, en chemise blanche, sur un fond clair.',
    intro: [
      "J'ai fait mon BUT Informatique à l'IUT d'Aix-Marseille, sur le site d'Arles. Je suis maintenant en Master ILSEN à Avignon Université.",
      'Mes projets ont tous un utilisateur réel : une vidéaste qui met à jour son site seule, des équipes terrain qui saisissent leurs rapports sur tablette, le public qui a visité les cryptoportiques en VR aux Journées du patrimoine.',
      'Sur chaque projet, je vais de la conception à la mise en ligne.',
    ],
    stackTitle: 'Stack',
    stack: [
      { label: 'Web', value: 'React, TypeScript, JavaScript, HTML/CSS' },
      { label: 'Serveur', value: 'Node.js, Express, Strapi, PHP, Laravel' },
      { label: '3D et VR', value: 'Unity 6 / C#, XR Interaction Toolkit, Three.js' },
      { label: 'Langages et système', value: 'C++, Java, Linux / Bash' },
      { label: 'Données et outils', value: 'MySQL / PostgreSQL, Docker, Git / CI-CD' },
      { label: 'Outils Microsoft', value: 'Power Apps, Power Automate, Power BI, SharePoint' },
    ],
    languagesTitle: 'Langues',
    languages: ['Français, langue maternelle', 'Anglais, B2'],
    outsideTitle: 'À côté du code',
    outside: 'Mécanique, musculation et musique',
  },

  contact: {
    title: 'Contact',
    text: 'Pour une alternance ou une question sur un projet, écrivez-moi.',
    cv: 'Télécharger mon CV (PDF)',
  },

  footer: {
    sitesBefore: 'Je crée aussi des sites vitrines : ',
    copyright: '© 2026 Téo Mathiaud',
  },

  notFound: {
    title: 'Page introuvable',
    metaTitle: 'Page introuvable, Téo Mathiaud',
    text: "Cette page n'existe pas.",
    back: "Retour à l'accueil",
  },
};

export default fr;
