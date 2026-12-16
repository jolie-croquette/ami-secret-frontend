/**
 * Note de mise à jour affichée une fois par utilisateur à sa prochaine connexion.
 *
 * Pour publier une nouvelle note : change `version` (chaîne unique, ex. une date)
 * et mets à jour `title` / `date` / `items`. Tous les utilisateurs la reverront
 * une seule fois. Garde la même `version` pour ne rien réafficher.
 */
export interface UpdateNote {
  version: string;
  date: string;
  title: string;
  items: string[];
  /** Lien facultatif vers une page qui en dit plus. */
  moreLink?: { to: string; label: string };
}

export const UPDATE_NOTE: UpdateNote = {
  version: '2026-12-kidonne',
  date: 'Décembre 2026',
  title: 'Ami Secret devient Kidonne',
  items: [
    'Nouveau nom, nouveau look, mais c’est encore nous autres. Ton compte, tes parties et tes messages sont tous là, t’as rien à faire.',
    'Photo de profil : ajoute-la dans ton profil. Elle s’affiche dans tes parties, mais jamais dans les messages anonymes.',
    'Liste de cadeaux : ajoute des idées avec un lien et une précision, comme la taille ou la couleur.',
    'Créer une partie, c’est plus simple : choisis une formule ou personnalise. Toutes les règles du tirage sont encore là.',
  ],
  moreLink: { to: '/nouveau-nom', label: 'Ce qui change avec Kidonne' },
};

/**
 * Instructions d'installation « Ajouter à l'écran d'accueil » (PWA légère, sans
 * mode hors-ligne). Affichées dans l'aide / le pied de page plutôt que dans la
 * modale de mise à jour, pour rester accessibles en tout temps.
 */
export const PWA_INSTALL_INSTRUCTIONS = {
  ios: [
    'Ouvre amisecret.xyz dans Safari.',
    'Touche l’icône de partage (carré avec une flèche vers le haut).',
    'Choisis « Sur l’écran d’accueil ».',
    'Touche « Ajouter » : l’icône Kidonne apparaît sur ton écran d’accueil.',
  ],
  android: [
    'Ouvre amisecret.xyz dans Chrome.',
    'Touche le menu (⋮) en haut à droite.',
    'Choisis « Ajouter à l’écran d’accueil » (ou « Installer l’application »).',
    'Confirme : l’icône Kidonne apparaît sur ton écran d’accueil.',
  ],
};
