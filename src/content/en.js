// All texts of the English version (https://teomathiaud.fr/en/)

const en = {
  lang: 'en',
  path: '/en/',

  meta: {
    title: 'Téo Mathiaud, web and VR developer',
    description: "Web and VR developer doing a Master's in Computer Science in Avignon. Looking for a software development work-study position from September 2027.",
    locale: 'en_GB',
    ogImage: '/og-image-en.png',
    ogImageAlt: 'Téo Mathiaud, web and VR developer. Looking for a software development work-study position in Avignon or Nîmes, from September 2027.',
    jobTitle: 'Web and VR developer',
  },

  a11y: {
    skip: 'Skip to content',
    logo: 'Téo Mathiaud, back to top',
    mainNav: 'Main navigation',
    language: 'Language',
    otherLang: 'Version française',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    openMenu: 'Open the menu',
    closeMenu: 'Close the menu',
    newTab: '(new tab)',
  },

  nav: [
    { id: 'projects', label: 'Projects' },
    { id: 'background', label: 'Background' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],
  cv: 'CV',
  themeLight: 'Light theme',
  themeDark: 'Dark theme',

  hero: {
    name: 'Téo Mathiaud',
    lead: "I build web apps and VR apps. I'm doing a Master's in Computer Science (ILSEN) at Avignon Université.",
    search: [
      { label: 'Looking for', value: 'A work-study position in software development' },
      { label: 'Schedule', value: '2 weeks at the company, 2 weeks at university' },
      { label: 'Area', value: 'Avignon, Nîmes' },
      { label: 'Start', value: 'September 2027' },
    ],
    ctaProjects: 'See my projects',
    ctaCv: 'Download my CV',
    ctaContact: 'Contact me',
  },

  projects: {
    title: 'Projects',
    role: 'My role',
    built: 'What I built',
    outcome: 'Outcome',
    tech: 'Tech stack',
    details: 'Technical details',
    crypto: {
      context: 'Internship, Heritage Department, City of Arles, March to June 2026',
      title: 'CryptoporticusVR',
      hook: 'A virtual tour of the Arles cryptoporticus, a UNESCO site that people with reduced mobility cannot visit.',
      role: 'Sole developer and Product Owner, during a 3-month internship.',
      built: 'A Unity app for PC and Meta Quest 3 and 3S headsets, and the multiplayer server that lets several headsets take the tour together on the same Wi-Fi.',
      outcome: 'Presented on 2 June 2026 at a professional day in Arles, then to the public at the European Heritage Days in September 2026.',
      cta: 'Open the web model',
      privateCode: 'Private code (City of Arles)',
      maquetteButton: 'Interact with the 3D model',
      maquetteTitle: '3D model of the Arles cryptoporticus',
      romaineAlt: '3D model of the Arles cryptoporticus, Roman period: the underground galleries seen from above.',
      medievaleAlt: '3D model of the Arles cryptoporticus, medieval period: view inside a vaulted gallery.',
      stageAlt: 'Internship presentation on 2 June 2026 in Arles, in front of the slide about the digital tour of the cryptoporticus.',
      details: [
        'The first version came from a team project during my BUT. During the internship, I was the sole developer and the Product Owner.',
        'Unity 6 app in C# for PC and Meta Quest 3 and 3S, with XR Interaction Toolkit.',
        'Multiplayer server in Node.js and Socket.IO: the headsets connect to the same Wi-Fi and take the tour together.',
        'Three.js web model: reconstruction by period, points of interest, present-day city generated from OpenStreetMap.',
        'Worked with Laokess (scriptwriting), the MoPA school (3D reconstruction from point clouds) and students in heritage and multimedia.',
        'I wrote the handover documentation.',
      ],
    },
    nlm: {
      context: 'Client project, live',
      title: 'NLM Production',
      hook: 'The website of a videographer and photographer from Avignon, who publishes her photos and videos without going through me.',
      role: 'Full-stack developer. I designed the site with the client, built it, and set up hosting and automatic deployment. I maintain it.',
      link: 'nlmproduction.fr',
      privateCode: 'Private code (client)',
      imageAlt: 'Top of the nlmproduction.fr home page: the title NLM Production, Vidéaste et Photographe, over a large photo.',
      details: 'React front end. Strapi back end in TypeScript, where the client manages her photos and videos. PostgreSQL database. I set up hosting and automatic deployment.',
    },
    othersTitle: 'Other projects',
    codeOnGithub: 'Code on GitHub',
    others: [
      {
        id: 'devart',
        context: 'BUT project, team of 4, 48 hours',
        title: 'DevArt, a VR escape game',
        text: 'The player records their movements for 10 seconds, then a clone replays them while the player acts elsewhere.',
        role: 'Developer, like the other team members.',
        imageAlt: '',
      },
      {
        id: 'passwordManager',
        context: 'School project',
        title: 'Password manager',
        text: 'A Java desktop app with AES encryption and a hashed master password.',
        role: 'Developer.',
        imageAlt: 'Window of the password manager: a table of saved accounts, with their expiry dates.',
      },
    ],
  },

  background: {
    title: 'Background',
    experienceTitle: 'Experience',
    educationTitle: 'Education',
    seeProject: 'See the project',
    experience: [
      {
        id: 'arles',
        date: 'March to June 2026',
        type: 'Internship',
        title: 'Heritage Department, City of Arles',
        text: 'I built CryptoporticusVR.',
        projectLink: true,
        techKey: 'crypto',
      },
      {
        id: 'harsco',
        date: 'March to June 2025',
        type: 'Internship',
        title: 'Harsco Environmental',
        place: 'ArcelorMittal site in Fos-sur-Mer',
        text: 'A Power Apps tablet app for data entry, replacing paper reports. Data in SharePoint lists, Power Automate flows, weekly Power BI reports with KPIs. Main constraint: field teams had to be able to use it without training.',
        techKey: 'harsco',
      },
    ],
    education: [
      {
        id: 'master',
        date: 'Since Sept. 2026',
        current: true,
        title: "Master's in Computer Science, ILSEN",
        text: 'Software Engineering for the Digital Society, Avignon Université',
      },
      {
        id: 'but',
        date: '2023 to 2026',
        title: "BUT in Computer Science (3-year bachelor's degree)",
        text: 'IUT Aix-Marseille, Arles campus',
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
    title: 'About',
    photoAlt: 'Portrait of Téo Mathiaud in a white shirt, against a light background.',
    intro: [
      'I did my BUT in Computer Science at IUT Aix-Marseille, Arles campus. I am now in the ILSEN Master at Avignon Université.',
      'Each of my projects has a real user: a videographer who updates her own site, field teams who fill in their reports on a tablet, visitors who toured the cryptoporticus in VR during European Heritage Days.',
      'On every project, I go from design to launch.',
    ],
    stackTitle: 'Stack',
    stack: [
      { label: 'Web', value: 'React, TypeScript, JavaScript, HTML/CSS' },
      { label: 'Server', value: 'Node.js, Express, Strapi, PHP, Laravel' },
      { label: '3D and VR', value: 'Unity 6 / C#, XR Interaction Toolkit, Three.js' },
      { label: 'Languages and systems', value: 'C++, Java, Linux / Bash' },
      { label: 'Data and tools', value: 'MySQL / PostgreSQL, Docker, Git / CI-CD' },
      { label: 'Microsoft tools', value: 'Power Apps, Power Automate, Power BI, SharePoint' },
    ],
    languagesTitle: 'Languages',
    languages: ['French, native', 'English, B2'],
    outsideTitle: 'Outside of code',
    outside: 'Mechanics, weight training and music',
  },

  contact: {
    title: 'Contact',
    text: 'For a work-study position or a question about a project, email me.',
    cv: 'Download my CV (PDF)',
  },

  footer: {
    sitesBefore: 'I also build websites for small businesses: ',
    copyright: '© 2026 Téo Mathiaud',
  },

  notFound: {
    title: 'Page not found',
    metaTitle: 'Page not found, Téo Mathiaud',
    text: 'This page does not exist.',
    back: 'Back to the home page',
  },
};

export default en;
