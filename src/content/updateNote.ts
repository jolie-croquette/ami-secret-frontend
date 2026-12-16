/**
 * Note de mise à jour affichée une fois par utilisateur à sa prochaine connexion.
 *
 * Pour publier une nouvelle note : change `VERSION` (chaîne unique, ex. une date)
 * et mets à jour `title` / `date` / `items` dans les deux langues. Tous les
 * utilisateurs la reverront une seule fois. Garde la même `VERSION` pour ne
 * rien réafficher.
 */
export interface UpdateNote {
  version: string;
  date: string;
  title: string;
  items: string[];
  /** Lien facultatif vers une page qui en dit plus. */
  moreLink?: { to: string; label: string };
}

type Lang = 'fr' | 'en';

const VERSION = '2026-12-kidonne';

const UPDATE_NOTES: Record<Lang, UpdateNote> = {
  fr: {
    version: VERSION,
    date: 'Décembre 2026',
    title: 'Ami Secret devient Kidonne',
    items: [
      'Nouveau nom, nouveau look, mais c’est encore nous autres. Ton compte, tes parties et tes messages sont tous là, t’as rien à faire.',
      'Photo de profil : ajoute-la dans ton profil. Elle s’affiche dans tes parties, mais jamais dans les messages anonymes.',
      'Liste de cadeaux : ajoute des idées avec un lien et une précision, comme la taille ou la couleur.',
      'Créer une partie, c’est plus simple : choisis une formule ou personnalise. Toutes les règles du tirage sont encore là.',
    ],
    moreLink: { to: '/nouveau-nom', label: 'Ce qui change avec Kidonne' },
  },
  en: {
    version: VERSION,
    date: 'December 2026',
    title: 'Ami Secret is now Kidonne',
    items: [
      'New name, new look, same team. Your account, your games and your messages are all still here. There’s nothing you need to do.',
      'Profile picture: add one from your profile. It shows up in your games, but never in anonymous messages.',
      'Wishlist: add gift ideas with a link and a detail, like the size or colour.',
      'Creating a game is simpler: pick a formula or customize it. All the draw rules are still there.',
    ],
    moreLink: { to: '/nouveau-nom', label: 'What changes with Kidonne' },
  },
};

/** Version courante, identique dans toutes les langues (suivi en base). */
export const UPDATE_NOTE_VERSION = VERSION;

export const getUpdateNote = (lang: string): UpdateNote =>
  UPDATE_NOTES[lang === 'en' ? 'en' : 'fr'];

/**
 * Instructions d'installation « Ajouter à l'écran d'accueil » (PWA légère, sans
 * mode hors-ligne). Affichées dans l'aide / le pied de page plutôt que dans la
 * modale de mise à jour, pour rester accessibles en tout temps.
 */
const PWA_INSTALL_INSTRUCTIONS: Record<Lang, { ios: string[]; android: string[] }> = {
  fr: {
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
  },
  en: {
    ios: [
      'Open amisecret.xyz in Safari.',
      'Tap the Share icon (the square with an arrow pointing up).',
      'Choose “Add to Home Screen”.',
      'Tap “Add”: the Kidonne icon now appears on your home screen.',
    ],
    android: [
      'Open amisecret.xyz in Chrome.',
      'Tap the menu (⋮) in the top-right corner.',
      'Choose “Add to Home screen” (or “Install app”).',
      'Confirm: the Kidonne icon now appears on your home screen.',
    ],
  },
};

export const getInstallInstructions = (lang: string) =>
  PWA_INSTALL_INSTRUCTIONS[lang === 'en' ? 'en' : 'fr'];
