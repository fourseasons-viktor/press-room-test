export const frenchSiteSettings = {
  siteName: "DXT TEST SITE",
  siteDescription: "Un lieu pour les idées, les récits et l’inspiration.",
  languageSwitcherLabel: "Langue",
  englishLanguageName: "English",
  frenchLanguageName: "Français",
  headerLinks: {
    items: [
      { label: "Accueil", href: "/" },
      { label: "Galerie", href: "/#gallery" },
      { label: "Articles", href: "/#articles" },
      { label: "À propos", href: "/#about" },
    ],
  },
  headerCtaLabel: "Nous joindre",
  headerCtaHref: "/#contact",
  headerNavigationLabel: "Navigation principale",
  footerLinks: {
    items: [
      { label: "À propos", href: "/#about" },
      { label: "Contact", href: "/#contact" },
      { label: "Confidentialité", href: "/#privacy", id: "privacy" },
    ],
  },
  footerNavigationLabel: "Navigation de pied de page",
  footerCopyrightName: "DXT TEST SITE",
  storyCardReadLabel: "Lire l’article",
  storyCardReadTimeSuffix: "min de lecture",
  storyCardImageLabel: "Image de l’article",
  articleLabels: {
    breadcrumbNavigationLabel: "Fil d’Ariane",
    homeBreadcrumb: "Accueil",
    articlesBreadcrumb: "Articles",
    bylinePrefix: "Par",
    readTimeSuffix: "min de lecture",
    dateFallback: "Date à venir",
    articleImageLabel: "Image principale de l’article",
    imageCaptionPrefix: "Légende de l’image :",
    topicPrefix: "Sujet :",
    shareArticleLabel: "Partager l’article",
    shareSubject: "Un article à lire",
    tableOfContentsTitle: "Dans cet article",
    journalCardTitle: "Dans le journal",
    journalCardDescription:
      "Des récits réfléchis et des idées nouvelles, réunis au même endroit.",
    browseArticlesLabel: "Voir tous les articles",
    keepReadingLabel: "À lire aussi",
    moreStoriesTitle: "D’autres récits du journal",
  },
};

export const frenchHomePage = {
  heroEyebrow: "Bienvenue",
  heroTitle: "Un lieu pour les idées, les récits et l’inspiration.",
  heroDescription:
    "Découvrez nos derniers articles, parcourez la galerie et trouvez une idée qui mérite qu’on s’y attarde.",
  heroPrimaryCtaLabel: "Découvrir les articles",
  heroSecondaryCtaLabel: "Voir la galerie",
  heroImageLabel: "Image principale",
  heroImageDescription: "Paysage / illustration",
  featureBarMessage: "À la une cette semaine : de nouvelles perspectives et idées.",
  featureBarCtaLabel: "Lire les nouveautés",
  aboutEyebrow: "01 / À propos",
  aboutTitle: "Les belles histoires commencent par la curiosité.",
  aboutSubtitle: "Un espace pour faire de nouvelles découvertes.",
  aboutBody:
    "Nous réunissons des articles réfléchis, des idées utiles et de l’inspiration visuelle. Explorez, suivez ce qui vous intéresse et revenez découvrir la prochaine histoire.",
  aboutLinkLabel: "En savoir plus",
  galleryEyebrow: "02 / Galerie",
  galleryTitle: "Quelques images à découvrir de plus près.",
  galleryLinkLabel: "Voir toutes les images",
  galleryCaption: "Une collection de moments, de lieux et d’idées.",
  galleryImages: {
    items: Array.from({ length: 6 }, (_, index) => ({
      label: `Image de la galerie ${index + 1}`,
      description: "Paysage / illustration",
      imageUrl: "",
    })),
  },
  articlesEyebrow: "03 / Articles récents",
  articlesTitle: "Les dernières nouvelles du journal",
  articlesBrowseLabel: "Parcourir les articles",
};

export const frenchArticles = [
  {
    slug: "finding-inspiration-in-the-everyday",
    category: "Journal",
    title: "Trouver l’inspiration dans le quotidien",
    excerpt:
      "Un nouveau regard sur les petits moments qui donnent du sens à nos journées.",
    author: "Taylor Morgan",
    imageDescription: "Paysage / couverture pleine largeur",
    imageCaption: "Une courte description de la photo présentée.",
    body: [
      {
        heading: "Commencer par ce que l’on remarque",
        paragraphs: [
          "Les idées les plus intéressantes naissent parfois de ce qui nous entoure déjà. Une rue familière, une conversation ou un moment de calme peut nous faire voir le monde autrement.",
          "On cherche souvent l’inspiration très loin. Pourtant, le quotidien a son propre rythme et ses propres détails. En ralentissant, on peut repérer des liens, poser de meilleures questions et aller un peu plus loin.",
          "Faites une place à un petit rituel : marchez sans destination, notez une observation ou redécouvrez quelque chose que vous pensiez connaître. Il ne s’agit pas de trouver l’idée parfaite, mais de rester ouvert à la prochaine.",
        ],
        quote: "Un peu de curiosité peut transformer notre regard sur le familier.",
      },
      {
        heading: "Faire d’un moment le point de départ d’une idée",
        paragraphs: [
          "Gardez une trace de ce qui attire votre attention. Recueillez quelques mots, une image ou une question. Avec le temps, ces fragments peuvent devenir le point de départ d’un récit, d’un projet ou d’une conversation enrichissante.",
          "La prochaine fois que votre journée vous semblera ordinaire, prenez un instant pour faire une pause. Il y a peut-être plus à découvrir que vous ne le pensez.",
        ],
      },
    ],
  },
  {
    slug: "a-slower-way-to-see-the-world",
    category: "Journal",
    title: "Prendre le temps de voir le monde autrement",
    excerpt: "Quelques gestes simples peuvent transformer le rythme d’une journée.",
    author: "Jordan Lee",
    imageDescription: "Paysage paisible",
    imageCaption: "Une courte description de la photo présentée.",
    body: [
      {
        heading: "Se laisser un peu d’espace",
        paragraphs: [
          "En ralentissant, on remarque des détails qui nous échappaient. Commencez simplement : prenez un autre chemin, rangez votre téléphone ou concentrez-vous pleinement sur une tâche.",
          "Il n’y a pas de méthode parfaite. L’essentiel est de créer assez d’espace pour remarquer ce qui est déjà là.",
        ],
      },
      {
        heading: "Accorder du temps aux détails",
        paragraphs: [
          "La lumière qui change dans une pièce ou une voix familière peut nous rappeler de faire une pause. Ces petits détails peuvent transformer l’ambiance de toute une journée.",
        ],
      },
    ],
  },
  {
    slug: "small-ideas-meaningful-changes",
    category: "Journal",
    title: "De petites idées pour des changements importants",
    excerpt: "Un nouveau regard sur les petites choses qui façonnent nos journées.",
    author: "Alex Rivera",
    imageDescription: "Objets du quotidien réunis",
    imageCaption: "Une courte description de la photo présentée.",
    body: [
      {
        heading: "Commencer par une petite chose",
        paragraphs: [
          "Les grands changements commencent souvent par une petite observation. Une question, un croquis ou une note peut devenir un premier pas utile si on lui accorde du temps et de l’attention.",
        ],
      },
      {
        heading: "Continuer à suivre sa curiosité",
        paragraphs: [
          "Recueillez ce qui vous intéresse et prenez le temps d’y revenir. Les liens ne sont pas toujours évidents au début, mais ils peuvent mener à des découvertes inattendues.",
        ],
      },
    ],
  },
];
