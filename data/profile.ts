export type ProjectType = 'perso' | 'academique' | 'pro';
export type ProjectCategory = 'Web' | 'Data' | 'IA';
/** Parcours de lecture proposés au visiteur dans la section Lancements. */
export type Parcours = 'data' | 'dev';

export interface Project {
  /** Identifiant dans l'adresse de la page projet : /projets/[slug]. */
  slug: string;
  title: string;
  description: string;
  type: ProjectType;
  categories: ProjectCategory[];
  /** Technologies principales, affichées sur la carte du projet. */
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
  /** 'cover' pour une capture d'écran (défaut), 'contain' pour un graphique à montrer en entier. */
  imageFit?: 'cover' | 'contain';
  /** Parcours où le projet est vedette : étoile plus grosse et en tête de la liste mobile. */
  parcours?: Parcours[];
  /** Statut particulier, affiché sur la carte à la place de l'indicateur « En ligne ». */
  status?: 'amelioration';
  /** Page /projets, feuille ouverte : ligne de repères (équipe, durée, stack). */
  reperes?: string;
  /** Page /projets : bloc « Le problème ». */
  probleme?: string;
  /** Page /projets : bloc « Ce que j'ai fait ». */
  fait?: string;
  /** Page /projets : bloc « La suite ». Vide : le bloc n'est pas affiché. */
  suite?: string;
  /** Liens en plus de Démo et GitHub (ex. l'agent Hermes qui alimente JobBot). */
  liens?: { label: string; url: string }[];
}

export interface TimelineItem {
  period: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  place: string;
  description: string;
}

export interface ToolCategory {
  categorie: string;
  items: string[];
}

export interface PhotoItem {
  src: string;
  alt: string;
  /** Dimensions réelles, pour afficher la photo entière sans la recadrer. */
  width: number;
  height: number;
}

export interface PhotoGroup {
  /** Petit libellé au-dessus du titre, ex. « Moi ». */
  kicker: string;
  /** Titre de la catégorie, sur le thème de l'espace. */
  title: string;
  photos: PhotoItem[];
}

export interface HobbyItem {
  title: string;
  /** Ce que l'activité t'apporte ; facultatif. */
  description?: string;
}

export interface MusicItem {
  title: string;
  artist: string;
  album: string;
  cover: string;
  spotify?: string;
  youtube?: string;
}

export interface ReadingItem {
  title: string;
  author: string;
  /** Photo du livre ; laisser 'COVER_ICI' tant qu'elle n'est pas prise. */
  cover: string;
  /** Une ligne sur ce que le livre te fait ; facultatif. */
  note?: string;
}

export const profile = {
  name: 'Fanel Balemo',
  tagline: 'A student who codes, analyzes, and refuses to stay in one box.',
  roles: ['Développeur Full Stack', 'Data Analyst', 'Étudiant en MIAGE'],
  cvUrl: '/cv/fanel-balemo-cv.pdf' as string | undefined,
  portrait: '/static/images/fanel-portrait.jpg',
  availability: 'Disponible pour une alternance ou un stage',
  location: 'Toulouse, France',
  mobility: 'Toulouse · mobile à Paris / Île-de-France',
  formation: 'L3 MIAGE · Université de Toulouse',
  languages: 'Français (langue maternelle) · Anglais (professionnel)',
  search: 'Alternance dès que possible, ou stage de 4 à 5 mois à partir du 29 mars 2027',
  contact: {
    github: 'https://github.com/Fanel-B',
    linkedin: 'https://www.linkedin.com/in/fanel-balemo-4479372aa',
    /** Adresse principale : celle du bouton « copier » et des métadonnées du site. */
    email: 'fanel.balemo@gmail.com',
    /** Adresse universitaire, proposée en second dans le pied de page. */
    emailAcademique: 'fanel.balemoyangbanda@toulouse.miage.fr',
  },
  bio: [
    "Bienvenue sur mon coin d'internet.",
    "Je suis Fanel Balemo, étudiant en L3 MIAGE à l'Université de Toulouse, une formation qui allie compréhension des besoins métier et développement de solutions techniques. J'aime autant comprendre les données que construire les outils qui les exploitent : plusieurs de mes projets (API, bases de données, tableaux de bord) sont déployés en ligne.",
    'En ce moment, je recherche une alternance dès que possible comme Développeur Full Stack ou Data Analyst, à Toulouse ou en Île-de-France. À défaut, un stage de 4 à 5 mois à partir du 29 mars 2027.',
  ],
  timeline: [
    {
      period: '2026 — 2027',
      title: 'L3 MIAGE · Université de Toulouse',
      description:
        'Cahiers des charges et adéquation solution / besoin métier, bases de données, architecture logicielle, gestion de projet.',
    },
    {
      period: '2023 — 2026',
      title: 'L1 — L2 MIASHS · Réseau MIAGE',
      description:
        "Université de Toulouse. Développement d'applications (POO : Python, JavaScript, C), bases de données, data science, méthodes Agile.",
    },
  ] as TimelineItem[],
  experiences: [
    {
      period: 'Étés 2025 & 2026',
      role: 'Employé polyvalent réception',
      place: 'Résidence Montempô · Paris',
      description:
        '15 à 20 arrivées et départs par jour, facturation et caisse, 25 à 30 appels et e-mails clients par jour, en autonomie complète sur le desk.',
    },
    {
      period: '2023 — 2025',
      role: 'Agent logistique',
      place: 'Chronopost · Iziship · Geodis · Toulouse',
      description:
        'Traitement de flux importants et adaptation rapide à des environnements et des équipes variés, en parallèle des études.',
    },
  ] as ExperienceItem[],
  outils: [
    {
      categorie: 'Langages',
      items: ['Python', 'JavaScript', 'Java', 'PHP', 'HTML', 'CSS'],
    },
    {
      categorie: 'Frameworks & Librairies',
      items: ['React', 'Next.js', 'Node.js / Express', 'Pandas', 'Matplotlib'],
    },
    {
      categorie: 'Bases de données',
      items: ['SQL', 'PostgreSQL', 'MySQL'],
    },
    {
      categorie: 'Data & Visualisation',
      items: ['Power BI', 'Excel'],
    },
    {
      categorie: 'Outils & Méthodes',
      items: ['Git / GitHub', 'VS Code', 'JIRA', 'Google Suite', 'Tailwind CSS', 'Agile / Scrum'],
    },
  ] as ToolCategory[],
  // Affiche en bas de l'Arsenal : ce qui n'est pas encore un acquis.
  apprentissages: ['Kotlin', 'Android Studio', 'Figma'] as string[],
  projects: [
    {
      slug: 'biblio-tech',
      title: 'Biblio-Tech : Smart Library Platform',
      description:
        "Plateforme de bibliothèque complète, développée à partir d'un cahier des charges fonctionnel : catalogue, emprunts, réservations de salles, recommandations et tableaux de bord analytiques en SQL natif. API REST Express et base PostgreSQL en architecture en couches, authentification JWT / bcrypt avec gestion des rôles, et une couche IoT simulée (capteurs, alertes, automatisations SI → ALORS) pilotable en temps réel.",
      type: 'academique',
      categories: ['Web'],
      stack: ['Next.js', 'Node.js / Express', 'PostgreSQL', 'JWT', 'Vercel / Render'],
      githubUrl: 'https://github.com/Fanel-B/bibliotheque1',
      demoUrl: 'https://bibliotheque1.vercel.app',
      image: '/static/images/projects/biblio-tech.jpg',
      parcours: ['dev'],
      reperes:
        "Projet d'équipe (2025), reconstruit seul en sept. 2026 · Next.js, Express, PostgreSQL, JWT",
      probleme:
        "Un projet d'école de bibliothèque connectée, fait en équipe, que j'ai repris seul pour le reconstruire avec une stack moderne et un vrai déploiement.",
      fait: 'Catalogue, emprunts et réservations avec une authentification JWT, une API Express sur PostgreSQL, une couche IoT simulée (capteurs), et un déploiement en ligne.',
      suite: '',
    },
    {
      slug: 'miage-insertion-pro',
      title: 'Insertion professionnelle des diplômés MIAGE',
      description:
        "Analyse de l'insertion professionnelle des diplômés MIAGE en France à partir des données officielles du ministère (~1 million de lignes, data.esr.gouv.fr) : nettoyage, structuration, puis statistiques et visualisations comparatives. Résultat : la ville de formation influence surtout le salaire, et la filière performe mieux que la moyenne des diplômes en informatique.",
      type: 'perso',
      categories: ['Data'],
      stack: ['Python', 'Pandas', 'SQL', 'Matplotlib'],
      githubUrl: 'https://github.com/Fanel-B/miage-insertion-pro',
      demoUrl: undefined,
      image: '/static/images/projects/miage-insertion-pro.png',
      imageFit: 'contain',
      parcours: ['data'],
      reperes: 'Solo · sept. 2026 · Python, Pandas, SQL',
      probleme:
        "Je voulais savoir si les diplômés MIAGE de Toulouse s'insèrent aussi bien qu'ailleurs, et comment la MIAGE se situe face aux autres filières.",
      fait: "J'ai nettoyé et croisé les données officielles d'insertion du ministère (data.esr.gouv.fr), puis comparé les villes et les filières dans une analyse illustrée.",
      suite:
        "Pondérer les moyennes par l'effectif de chaque diplôme, pour fiabiliser les villes à petit échantillon comme Lyon.",
    },
    {
      slug: 'sources-alternance',
      title: "Qualité des sources d'offres d'alternance IT",
      description:
        "Analyse de 276 offres collectées par un pipeline de veille que j'exploite sur un VPS (alertes mail LinkedIn, API France Travail, API La Bonne Alternance). Le sujet n'est pas le marché mais la qualité des sources : couverture, complétude, fiabilité. L'analyse s'ouvre sur cinq contrôles de cohérence, dont deux échouent et corrigent la lecture de la suite. 97 % des offres toulousaines dépendent d'une source unique, et 115 des 120 rejets étiquetés « inéligible » sont en fait un type de contrat jamais fourni par la source.",
      type: 'perso',
      categories: ['Data'],
      stack: ['Python', 'Pandas', 'SciPy', 'Jupyter', 'Matplotlib'],
      githubUrl: 'https://github.com/Fanel-B/eda-alternance-france-2026',
      demoUrl: undefined,
      image: '/static/images/projects/eda-sources-alternance.png',
      imageFit: 'contain',
    },
    {
      slug: 'techscope',
      title: "TechScope : pilotage et qualité d'un parc IT",
      description:
        'Pipeline qui part de quatre sources de formats différents (JSON, SQLite, deux CSV), leur applique six contrôles qualité, puis alimente un dashboard Power BI. Chaque ligne rejetée est tracée avec sa source et la règle violée, et les indicateurs ne sont calculés que sur les données validées : sur le jeu de démonstration, 12 anomalies sont détectées et 10 lignes écartées sur 113. Le tableau de bord fait ressortir deux services sans redondance et près de 340 licences payées mais inutilisées.',
      type: 'perso',
      categories: ['Data'],
      stack: ['Python', 'Pandas', 'SQL', 'SQLite', 'Power BI'],
      githubUrl: 'https://github.com/Fanel-B/techscope',
      demoUrl: undefined,
      image: '/static/images/projects/techscope.png',
      imageFit: 'contain',
      parcours: ['data'],
      reperes: 'Solo · environ 2 semaines (oct. 2026) · Python, Pandas, SQL, Power BI',
      probleme:
        "Les données d'un parc informatique arrivent de quatre sources aux formats différents, avec des erreurs. Calculer des indicateurs directement dessus donne des chiffres faux.",
      fait: 'Un pipeline Python et SQL qui applique six contrôles qualité, trace chaque ligne rejetée avec sa source et la règle violée, puis alimente un dashboard Power BI calculé seulement sur les données validées.',
      suite:
        'Rendre le seuil de faible usage réglable directement dans le dashboard, et retoucher sa première page.',
    },
    {
      slug: 'jobbot',
      title: 'JobBot Alternance',
      description:
        'Site de recherche de stages : un collecteur Python récupère de vraies offres, stockées dans PostgreSQL et servies par un site Next.js en ligne. Le score personnalisé selon le profil est en cours.',
      type: 'perso',
      categories: ['Web', 'IA'],
      stack: ['Next.js', 'Tailwind CSS', 'PostgreSQL', 'Python'],
      githubUrl: 'https://github.com/Fanel-B/jobbot',
      demoUrl: 'https://jobbot-orcin.vercel.app',
      image: '/static/images/projects/jobbot-v2.jpg',
      status: 'amelioration',
      parcours: ['dev'],
      reperes: 'Solo · V1 en avril 2026, V2 depuis mi-octobre 2026 · Next.js, PostgreSQL, Python',
      probleme:
        'Trier les offres de stage à la main prend un temps fou. Ma première version affichait en plus des offres générées par IA, pas de vraies offres.',
      fait: "J'ai tout reconstruit : un collecteur Python récupère de vraies offres de stage, elles sont stockées dans PostgreSQL et servies par un site Next.js en ligne. Le score personnalisé selon le profil est en cours.",
      suite: "Finir le score personnalisé selon le profil, puis rouvrir les offres d'alternance.",
      liens: [
        {
          label: "Hermes, l'agent qui collecte les offres",
          url: 'https://github.com/Fanel-B/hermes-agent-ops/blob/main/cases/jobbot.md',
        },
      ],
    },
  ] as Project[],
  // Côté humain : les valeurs « …_ICI » s'affichent comme « à venir »
  personality: {
    avatar: '/static/images/perso/avatar.jpg',
    photoGroups: [
      {
        kicker: 'Moi',
        title: "L'astre principal",
        photos: [
          {
            src: '/static/images/perso/moi-01.jpg',
            alt: 'Fanel de nuit à Paris, sur un pont au-dessus de la Seine',
            width: 750,
            height: 1000,
          },
          {
            src: '/static/images/perso/moi-02.jpg',
            alt: 'Fanel sur une promenade en bord de mer, en Espagne',
            width: 750,
            height: 1000,
          },
        ],
      },
      {
        kicker: 'Mes amis',
        title: 'Mes satellites',
        photos: [
          {
            src: '/static/images/perso/amis-01.jpg',
            alt: 'Un repas entre amis',
            width: 1000,
            height: 563,
          },
          {
            src: '/static/images/perso/amis-02.jpg',
            alt: 'Fanel et un ami en costume, à Bangui',
            width: 750,
            height: 1000,
          },
        ],
      },
      {
        kicker: 'Bangui, mon chez moi',
        title: 'La planète mère',
        photos: [
          {
            src: '/static/images/perso/bangui.jpg',
            alt: 'Bangui : le fleuve Oubangui, des pirogues et les collines',
            width: 1000,
            height: 750,
          },
        ],
      },
    ] as PhotoGroup[],
    // Ce que chaque activité t'apporte : description à ajouter plus tard
    hobbies: [
      { title: 'Lecture' },
      { title: 'Voyages' },
      { title: 'Football' },
      { title: 'Gaming' },
    ] as HobbyItem[],
    music: [
      {
        title: 'Δ. Dieu ne ment jamais',
        artist: 'Damso',
        album: 'Ipséité',
        cover: '/static/images/music/damso-ipseite.jpg',
        spotify: 'https://open.spotify.com/track/6YWjskKykdPsBuiTBOg1VK',
        youtube: 'https://www.youtube.com/watch?v=-WXpT4Ej2No',
      },
      {
        title: 'Through the Wire',
        artist: 'Kanye West',
        album: 'The College Dropout',
        cover: '/static/images/music/kanye-college-dropout.jpg',
        spotify: 'https://open.spotify.com/track/4mmkhcEm1Ljy1U9nwtsxUo',
        youtube: 'https://www.youtube.com/watch?v=AE8y25CcE6s',
      },
      {
        title: 'Devil in a New Dress',
        artist: 'Kanye West',
        album: 'My Beautiful Dark Twisted Fantasy',
        cover: '/static/images/music/kanye-mbdtf.jpg',
        spotify: 'https://open.spotify.com/track/1UGD3lW3tDmgZfAVDh6w7r',
        youtube: 'https://www.youtube.com/watch?v=sk3rpYkiHe8',
      },
      {
        title: 'Praise God',
        artist: 'Kanye West',
        album: 'Donda',
        cover: '/static/images/music/kanye-donda.jpg',
        spotify: 'https://open.spotify.com/track/0WSEq9Ko4kFPt8yo3ICd6T',
        youtube: 'https://www.youtube.com/watch?v=9sJZOGxRxwM',
      },
      {
        title: 'Free Mind',
        artist: 'Tems',
        album: 'For Broken Ears',
        cover: '/static/images/music/tems-for-broken-ears.jpg',
        spotify: 'https://open.spotify.com/track/2mzM4Y0Rnx2BDZqRnhQ5Q6',
        // Pas de vidéo officielle : lien vers la recherche YouTube
        youtube: 'https://www.youtube.com/results?search_query=Tems+Free+Mind',
      },
    ] as MusicItem[],
    // Ce que tu lis en ce moment. cover: 'COVER_ICI' tant que la photo n'est pas prise.
    reading: {
      title: 'Demian',
      author: 'Hermann Hesse',
      cover: '/static/images/perso/demian.jpg',
      note: "L'histoire d'un garçon qui apprend à ne plus emprunter ses certitudes aux autres.",
    } as ReadingItem,
  },
};

export type Profile = typeof profile;
