/**
 * Garde en mémoire la page où la personne voulait aller (ex. un lien
 * d'invitation) pendant qu'elle se connecte, crée son compte et remplit
 * son profil, pour l'y ramener à la fin.
 */
import { stripLang } from '@/i18n/lang';

const KEY = 'kidonne_next';

/** Seulement des chemins internes : jamais « //site.com » ni une adresse complète. */
export function safeNext(path: string | null | undefined): string | null {
  if (!path || !path.startsWith('/') || path.startsWith('//') || path.startsWith('/\\')) return null;
  // `/en/login` compte aussi : la langue est retirée avant la vérification.
  if (stripLang(path).startsWith('/login')) return null;

  return path;
}

export function rememberNext(path: string | null | undefined) {
  const p = safeNext(path);
  try {
    if (p) sessionStorage.setItem(KEY, p);
  } catch {
    /* stockage indisponible : on retombera sur le tableau de bord */
  }
}

export function peekNext(): string | null {
  try {
    return safeNext(sessionStorage.getItem(KEY));
  } catch {
    return null;
  }
}

/** Renvoie la destination mémorisée (et l'oublie), sinon la page par défaut. */
export function takeNext(fallback = '/dashboard'): string {
  const p = peekNext();
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* rien */
  }
  return p ?? fallback;
}

export function clearNext() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* rien */
  }
}
