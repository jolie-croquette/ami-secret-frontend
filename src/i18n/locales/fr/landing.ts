/** Page d'accueil publique (promotion de l'app). */
const landing = {
  hero: {
    title: 'Organise ton échange de cadeaux en ligne, gratuitement.',
    body: 'Fais la pige en ligne, ajoute tes exclusions et laisse chacun remplir sa liste de souhaits. Tes participants se joignent avec un lien et leur prénom, sans créer de compte. Gratuit et sans publicité.',
    ctaSignup: 'Créer un échange',
    ctaGames: 'Ouvrir mes parties',
    ctaCode: 'J’ai reçu un code',
  },
  timeline: {
    title: 'Comment ça marche',
    occasions:
      'Pour Noël en famille, un party de bureau, la Saint-Valentin, un camp ou un groupe d’amis.',
    steps: {
      create: {
        date: '1. Crée l’échange',
        text: 'Donne un nom à ton échange, choisis la date et le budget, puis partage le lien d’invitation.',
      },
      fill: {
        date: '2. Chacun s’inscrit',
        text: 'Les participants entrent leur prénom, remplissent leur liste de souhaits et indiquent ce qu’ils n’aiment pas. Tu ajoutes les exclusions, comme les couples.',
      },
      draw: {
        date: '3. Lance la pige',
        text: 'Chacun découvre en privé la personne à qui il offre un cadeau et peut lui écrire de façon anonyme.',
      },
      day: {
        date: '4. Le jour de l’échange',
        text: 'Un rappel est envoyé le jour même. Après la révélation, chacun peut partager une image de son ami secret.',
      },
    },
  },
  tour: {
    title: 'Aucune application à télécharger. Tout fonctionne avec un lien.',
    shots: {
      dashboard: {
        alt: 'La liste de tes parties en cours',
        caption: 'Toutes tes parties au même endroit : famille, amis, bureau.',
      },
      lobby: {
        alt: 'La personne que tu gâtes et ses goûts',
        caption: 'Les goûts et la liste de souhaits de la personne que tu as pigée.',
      },
      chat: {
        alt: 'Messages anonymes entre participants',
        caption: 'Des messages anonymes pour poser tes questions sans te dévoiler.',
      },
    },
  },
  formulas: {
    title: 'Une formule pour chaque occasion',
    body: 'Toutes les formules sont gratuites. Le budget des cadeaux, c’est ton groupe qui le fixe.',
    colName: 'Formule',
    colHow: 'Fonctionnement',
    items: {
      once: {
        name: 'Un échange, une fois',
        rythme: 'Un cadeau chacun, le jour que tu choisis',
        note: 'Noël, un party de bureau, un anniversaire.',
      },
      weeks: {
        name: 'Plusieurs semaines',
        rythme: 'Un petit cadeau par semaine, aussi longtemps que tu veux',
        note: 'Idéal pour les camps : les jeunes pigent avec un billet imprimé et son code QR, sans courriel.',
      },
      monthly: {
        name: 'Groupe permanent',
        rythme: 'Un nouveau tirage chaque mois, automatiquement',
        note: 'Une petite mission chaque mois. De nouvelles personnes peuvent se joindre en cours de route.',
      },
      custom: {
        name: 'Ta formule',
        rythme: 'Tu choisis la durée et le moment des rappels',
        note: 'Pour les échanges qui sortent de l’ordinaire.',
      },
    },
  },
  features: {
    title: 'Tout ce qu’il faut pour un échange réussi',
    items: {
      rules: {
        title: 'Exclusions',
        text: 'Indique qui ne doit pas se piger, comme les couples ou les colocs. Lors d’un nouveau tirage, personne ne retombe sur la même personne.',
      },
      wishes: {
        title: 'Listes de souhaits',
        text: 'Chacun indique ce qu’il aime, ce qu’il n’aime pas et ses allergies, avec des liens vers les cadeaux souhaités.',
      },
      hints: {
        title: 'Messages anonymes',
        text: 'Écris à la personne que tu as pigée et lis ses réponses, sans jamais révéler ton nom.',
      },
      reminders: {
        title: 'Rappels',
        text: 'Le tirage, les nouveaux messages et le jour de l’échange arrivent en notification.',
      },
    },
    privacy:
      'Tes données restent privées. Elles ne sont jamais vendues et tu peux demander leur suppression en tout temps, conformément à la Loi 25.',
  },
  finalCta: {
    title: 'Crée ton échange de cadeaux en quelques minutes.',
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
