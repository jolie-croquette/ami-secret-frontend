/** Composants globaux : tutoriel mobile, profil incomplet, liste de souhaits. */
const components = {
  tutorial: {
    dialogLabel: 'Tutoriel Kidonne',
    skipLabel: 'Passer le tutoriel',
    steps: {
      welcome: {
        title: 'Bienvenue au camp !',
        body: [
          'Ton tableau de bord regroupe toutes tes parties d’ami secret.',
          'Rejoins une partie avec le code à 6 lettres fourni par l’organisateur, ou crée la tienne.',
        ],
      },
      friend: {
        title: 'Ton ami secret',
        body: [
          'Après le tirage, découvre à qui tu offres des cadeaux. Chut, c’est secret !',
          'Remplis tes préférences (j’aime, allergies, liste de souhaits) pour aider ton propre ami secret.',
        ],
      },
      messages: {
        title: 'Messages et photos',
        body: [
          'Écris des messages anonymes à ton ami secret directement dans la partie.',
          'Partage une photo quand tu reçois un cadeau : tout le camp en profite !',
        ],
      },
      install: {
        title: 'Installe l’app !',
        body: [
          'Ajoute Kidonne à ton écran d’accueil pour l’ouvrir comme une vraie application et recevoir les notifications.',
        ],
      },
    },
    installCta: 'Installer l’application',
    back: 'Retour',
    skip: 'Passer',
    next: 'Suivant',
    done: 'C’est parti !',
  },
  completeProfile: {
    title: 'Complète ton profil',
    intro:
      'L’app affiche maintenant les joueurs par leur <strong>nom de camp</strong> (ou leur prénom) dans les parties. Pour que tout le monde te reconnaisse et que tes parties s’affichent correctement, ton prénom et ton nom sont désormais requis.',
    onceOnly: 'Cette étape est obligatoire et ne te sera demandée qu’une seule fois.',
    firstName: 'Prénom',
    firstNamePlaceholder: 'Ton prénom',
    lastName: 'Nom',
    lastNamePlaceholder: 'Ton nom',
    campName: 'Nom de camp (optionnel)',
    campNamePlaceholder: 'Ex : Castor',
    campNameHint: 'S’il est renseigné, c’est lui qui sera affiché dans les parties.',
    firstNameRequired: 'Le prénom est requis.',
    lastNameRequired: 'Le nom est requis.',
    saveError: 'Erreur de sauvegarde. Réessaie.',
    submit: 'Enregistrer et continuer',
  },
  avatar: {
    title: 'Ma photo de profil',
    intro: 'Elle s’affiche à côté de ton nom dans tes parties. Jamais dans les messages anonymes.',
    close: 'Fermer',
    previewLabel: 'Aperçu : glisse pour placer la photo, ou utilise les flèches du clavier',
    zoomOut: 'Dézoomer',
    zoom: 'Zoom',
    zoomIn: 'Zoomer',
    dragHint: 'Glisse la photo pour la placer dans le cercle.',
    other: 'Autre photo',
    save: 'Enregistrer',
    choose: 'Choisir une photo',
    formats: 'JPEG, PNG ou WebP',
    remove: 'Retirer ma photo',
    badType: 'Choisis une photo en JPEG, PNG ou WebP.',
    tooBig: 'Cette photo est trop lourde (15 Mo max.).',
    unreadable: 'Impossible de lire cette image.',
    cropUnsupported: 'Recadrage impossible sur ce navigateur.',
    saveError: 'Envoi impossible.',
    removeError: 'Suppression impossible.',
  },
  slip: {
    drew: 'Tu as pigé',
    likes: 'Aime',
    avoid: 'Évite',
    budget: 'Budget',
    sampleLikes: 'Tricot, thé chai',
    sampleAvoid: 'Le parfum',
    sampleBudget: '50 $',
  },
  wishlist: {

    titlePlaceholder: 'Idée de cadeau (ex : tasse à café)',
    titleLabel: 'Idée {{n}}',
    remove: 'Retirer',
    urlPlaceholder: 'Lien (facultatif)',
    urlLabel: "Lien de l'idée {{n}}",
    pricePlaceholder: 'Prix indicatif (ex : ~25 $)',
    priceLabel: "Prix de l'idée {{n}}",
    notePlaceholder: 'Précision (taille, couleur, « pas de pompon »…)',
    noteLabel: "Précision de l'idée {{n}}",
    badLink: 'Le lien doit commencer par https:// (copie-le depuis la barre d’adresse).',
    add: 'Ajouter une idée',

  },
};

export default components;
