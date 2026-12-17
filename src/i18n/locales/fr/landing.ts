/** Page d'accueil publique (promotion de l'app). */
const landing = {
  hero: {
    title: 'Personne pige son chum.',
    body: 'Ni la même personne que la dernière fois. Kidonne fait le tirage de ton échange de cadeaux selon tes règles, et ta gang embarque avec un lien et son prénom, sans se créer de compte. C’est gratuit et y’a pas de pub.',
    ctaSignup: 'Créer un échange',
    ctaGames: 'Ouvrir mes parties',
    ctaCode: 'J’ai reçu un code',
  },
  timeline: {
    title: 'Douze jours. Pas un seul « Répondre à tous ».',
    occasions:
      'L’exemple, c’est la Saint-Valentin au bureau. Ça marche pareil pour le réveillon chez ta grand-mère, le chalet entre chums ou un camp de 80 jeunes.',
    steps: {
      create: {
        date: '2 février',
        text: 'Tu crées « Saint-Valentin au bureau » et tu colles le lien dans le canal de l’équipe. Un prénom suffit pour embarquer.',
      },
      fill: {
        date: '4 février',
        text: 'Chacun a écrit ce qu’il aime et ce qu’il endure pas. Tu indiques que Julie et Marc se pigent pas : ils sortent ensemble depuis l’été.',
      },
      draw: {
        date: '6 février',
        text: 'Tu lances le tirage. Chacun découvre son nom en ouvrant la partie et peut écrire à la personne qu’il gâte, sans signer.',
      },
      day: {
        date: '14 février',
        text: 'Rappel le jour même. Au dîner, tu révèles qui gâtait qui, et ceux qui veulent publient leur « c’était moi » en story.',
      },
    },
  },
  tour: {
    title: 'Pas d’app à installer. C’est un lien.',
    shots: {
      dashboard: {
        alt: 'La liste de tes parties en cours',
        caption: 'Une partie par gang. Le bureau se mêle pas à la famille.',
      },
      lobby: {
        alt: 'La personne que tu gâtes et ses goûts',
        caption: 'Sophie veut pas de parfum. C’est écrit, t’as pas d’excuse.',
      },
      chat: {
        alt: 'Messages anonymes entre participants',
        caption: 'Tu peux lui demander sa pointure sans te trahir.',
      },
    },
  },
  formulas: {
    title: 'Un soir de Noël ou sept semaines de camp.',
    body: 'Toutes les formules sont gratuites. Le budget des cadeaux, c’est ta gang qui le fixe, pas nous.',
    colName: 'Formule',
    colHow: 'Comment ça se passe',
    items: {
      once: {
        name: 'Un échange, une fois',
        rythme: 'Un cadeau chacun, le jour que tu choisis',
        note: 'Le réveillon, le party de bureau, la fête d’une amie.',
      },
      weeks: {
        name: 'Plusieurs semaines',
        rythme: 'Un petit cadeau par semaine, aussi longtemps que tu veux',
        note: 'Pensé pour les camps. Les jeunes ont pas besoin de courriel : ils pigent avec un billet imprimé et son code QR.',
      },
      monthly: {
        name: 'Groupe permanent',
        rythme: 'Un nouveau tirage chaque mois, qui se fait tout seul',
        note: 'Avec une petite mission par mois. Les nouveaux peuvent embarquer en cours de route.',
      },
      custom: {
        name: 'Ta formule',
        rythme: 'Tu choisis la durée et le moment des rappels',
        note: 'Pour la gang qui fait rien comme les autres.',
      },
    },
  },
  features: {
    title: 'Tout ce qui fait rater un échange de cadeaux.',
    items: {
      rules: {
        title: 'Les colocs qui se pigent entre eux',
        text: 'Tu dis qui ne doit pas se piger, et quand tu refais un tirage, personne retombe sur la même personne.',
      },
      wishes: {
        title: 'Le troisième foulard de l’année',
        text: 'Chacun note ce qu’il aime, ce qu’il veut pas et ses allergies, avec une liste de souhaits et des liens.',
      },
      hints: {
        title: 'Le « c’est quoi ta pointure? » qui vend la mèche',
        text: 'Tu écris à la personne que tu gâtes, elle te répond, et ton nom apparaît jamais.',
      },
      reminders: {
        title: 'Celui qui arrive les mains vides',
        text: 'Le tirage, les nouveaux messages et le jour J arrivent en notification sur le téléphone.',
      },
    },
    privacy:
      'Tes infos restent à toi. On les vend pas, et tu peux demander qu’on les efface n’importe quand, comme le prévoit la Loi 25.',
  },
  finalCta: {
    title: 'Ta gang a juste à écrire son prénom.',
  },
  newName: {
    back: 'Retour',
    title: 'Ami Secret s’appelle maintenant Kidonne',
    intro:
      'On a changé de nom et de look, mais c’est encore nous autres. Même équipe, même site, même compte. Si tu jouais déjà sur Ami Secret, t’as rien à faire : tout est encore là.',
    changesTitle: 'Ce qui change',
    changes: {
      name: 'Le nom : Kidonne, au lieu d’Ami Secret.',
      look: 'Le look au complet, plus clair et plus facile à lire sur ton téléphone.',
      avatar: 'Une photo de profil, si tu veux. Elle reste toujours cachée dans les messages anonymes.',
      wishlist: 'Une liste de cadeaux avec des liens et des précisions, comme la taille ou la couleur.',
      create: 'Créer une partie, c’est plus simple. Toutes les règles du tirage sont encore là.',
    },
    sameTitle: 'Ce qui change pas',
    same: {
      people: 'Les mêmes personnes, au Québec.',
      address: 'La même adresse : amisecret.xyz.',
      account: 'Ton compte, ton mot de passe, tes parties et tes messages.',
      free: 'C’est toujours gratuit.',
    },
    whyTitle: 'Pourquoi un nouveau nom?',
    why:
      '« Ami secret », c’est juste une sorte d’échange. Les gens s’en servent aussi pour la Saint-Valentin au bureau, les fêtes de famille, les camps et les groupes qui pigent chaque mois. Kidonne, ça marche pour toutes les occasions.',
  },
  valentine: {
    kicker: 'Saint-Valentin au bureau',
    title: 'Un ami secret pour la Saint-Valentin au bureau.',
    body: 'Chaque collègue pige quelqu’un en secret et lui offre une petite attention le 14 février. Pas de romance, juste de l’appréciation. C’est prêt en deux minutes.',
    cta: 'Créer l’échange de mon bureau',
    ctaCode: 'J’ai un code',
    free: 'Gratuit. Tes collègues peuvent jouer avec juste leur prénom.',
    slip: { name: 'Mathieu', likes: 'Café noir, plantes', avoid: 'Chocolat', budget: '10 $' },
    how: {
      title: 'Comment ça marche',
      create: { title: 'Tu crées la partie', text: 'Choisis « Saint-Valentin au bureau » : budget de 10 $ suggéré et rappel deux jours avant.' },
      draw: { title: 'Tu fais le tirage début février', text: 'Partage le lien dans le canal de l’équipe. Chacun pige quelqu’un, en secret.' },
      give: { title: 'Le 14, on se gâte', text: 'Une attention sur le bureau, puis tu révèles qui gâtait qui. Chacun peut partager sa révélation.' },
    },
    ideas: {
      title: 'Des idées à moins de 10 $',
      intro: 'Petit, personnel et facile à laisser sur un bureau.',
      list: {
        coffee: 'Le café préféré de la personne, avec un mot',
        plant: 'Une petite plante grasse pour son bureau',
        note: 'Une carte qui dit ce que tu apprécies de travailler avec elle',
        snack: 'Sa collation favorite (vérifie les allergies dans sa liste)',
        desk: 'Un gadget de bureau : stylo cool, post-it drôles, tasse',
        playlist: 'Une liste de lecture faite pour elle, avec un code QR',
      },
    },
    faq: {
      title: 'Questions fréquentes',
      awkward: { q: 'Ce n’est pas gênant, la Saint-Valentin au bureau ?', a: 'On parle d’appréciation entre collègues, pas de romance. Le tirage est anonyme, et l’organisateur peut empêcher certaines paires de se piger.' },
      cost: { q: 'Combien ça coûte ?', a: 'Kidonne est gratuit. Tu suggères un budget, et Kidonne ne demande jamais de payer.' },
      account: { q: 'Mes collègues doivent-ils créer un compte ?', a: 'Non. Avec le lien, un prénom suffit. Ceux qui veulent peuvent ajouter un courriel plus tard.' },
      when: { q: 'Quand faire le tirage ?', a: 'Vers le début de février, pour laisser une semaine ou deux à chacun.' },
      remote: { q: 'Et si l’équipe est en télétravail ?', a: 'Ça marche aussi : une carte-cadeau, une livraison ou un mot. Les messages anonymes permettent de demander l’adresse sans se trahir.' },
    },
  },
};

export default landing;
