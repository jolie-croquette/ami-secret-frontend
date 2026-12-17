/** Page d'accueil publique (promotion de l'app). */
const landing = {
  hero: {
    title: 'Fini les petits papiers dans la tuque.',
    body: 'Kidonne fait le tirage de ton échange de cadeaux, peu importe l’occasion, garde chaque nom secret et envoie les rappels jusqu’au jour J. Gratuit, sans pub, en français.',
    ctaSignup: 'Créer un échange',
    ctaGames: 'Ouvrir mes parties',
    ctaCode: 'J’ai reçu un code',
  },
  timeline: {
    title: 'Un échange de cadeaux, de l’invitation au jour J.',
    occasions:
      'Ça marche pour Noël, une fête, la Saint-Valentin, un party de bureau, un camp d’été ou une gang qui s’échange des cadeaux toute l’année.',
    steps: {
      create: {
        date: '2 février',
        text: 'Tu crées la partie « Saint-Valentin au bureau » et tu envoies le lien à l’équipe.',
      },
      fill: {
        date: '4 février',
        text: 'Tout le monde a rempli ce qu’il aime et ce qu’il évite. Tu notes que Julie et Marc ne doivent pas se piger.',
      },
      draw: {
        date: '6 février',
        text: 'Tu lances le tirage. Chacun reçoit une notification et découvre son nom en ouvrant la partie.',
      },
      day: {
        date: '14 février',
        text: 'Un rappel le jour prévu, puis l’échange au dîner d’équipe. Les photos des cadeaux restent dans la partie.',
      },
    },
  },
  tour: {
    title: 'Ça marche sur n’importe quel téléphone, sans rien télécharger.',
    shots: {
      dashboard: { alt: 'La liste de tes parties en cours', caption: 'Toutes tes parties au même endroit.' },
      lobby: { alt: 'La personne que tu gâtes et ses goûts', caption: 'Le nom que tu as pigé, avec ses goûts.' },
      chat: { alt: 'Messages anonymes entre participants', caption: 'Les indices, sans dire qui tu es.' },
    },
  },
  formulas: {
    title: 'Une formule prête, ou la tienne.',
    body: 'Toutes les formules sont gratuites. Le budget des cadeaux, c’est ta gang qui le décide.',
    colName: 'Formule',
    colHow: 'Comment ça se passe',
    items: {
      once: {
        name: 'Un échange, une fois',
        rythme: 'Un cadeau chacun, le jour que tu choisis',
        note: 'Noël en famille, une fête, la Saint-Valentin, un party de bureau.',
      },
      weeks: {
        name: 'Plusieurs semaines',
        rythme: 'Un petit cadeau par semaine, autant de semaines que tu veux',
        note: 'Pensé pour les camps d’été et les équipes de moniteurs.',
      },
      monthly: {
        name: 'Groupe permanent',
        rythme: 'Un nouveau tirage chaque mois',
        note: 'Avec une petite mission différente à chaque mois.',
      },
      custom: {
        name: 'Ta formule',
        rythme: 'Tu règles la durée, les rappels et le rythme',
        note: 'Pour tout ce qui ne rentre pas dans les autres.',
      },
    },
  },
  features: {
    title: 'Ce que le chapeau ne faisait pas.',
    items: {
      rules: {
        title: 'Le tirage suit tes règles',
        text: 'Les couples et les colocs ne se pigent pas, et personne ne retombe sur la même personne que la dernière fois.',
      },
      wishes: {
        title: 'Chacun écrit ce qu’il veut',
        text: 'Ce qu’on aime, ce qu’on évite, les allergies et une liste de souhaits avec des liens.',
      },
      hints: {
        title: 'Des indices sans se trahir',
        text: 'Tu écris à la personne que tu gâtes, elle te répond, et ton nom n’apparaît jamais.',
      },
      reminders: {
        title: 'Les rappels se font tout seuls',
        text: 'Le tirage, les nouveaux messages et le jour de remise des cadeaux, directement sur le téléphone.',
      },
    },
    privacy:
      'On ne vend pas tes renseignements personnels. Tu peux demander leur suppression en tout temps, comme le prévoit la Loi 25.',
  },
  finalCta: {
    title: 'Ta gang est prête pour le tirage?',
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
