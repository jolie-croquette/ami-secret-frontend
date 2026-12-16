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
};

export default landing;
