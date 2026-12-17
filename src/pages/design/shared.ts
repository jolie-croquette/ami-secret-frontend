import { useEffect } from 'react';

/**
 * Pages de revue « design v3 » : trois directions d'accueil à comparer.
 * Temporaires : elles disparaissent quand une direction est choisie.
 */

/** Charge une police Google une seule fois (la CSP autorise fonts.googleapis.com). */
export function useGoogleFont(href: string) {
  useEffect(() => {
    if (document.querySelector(`link[href="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }, [href]);
}

/** Met la couleur de la barre du navigateur, puis remet l'ancienne en sortant. */
export function useThemeColor(color: string) {
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    const before = meta?.getAttribute('content') ?? null;
    meta?.setAttribute('content', color);
    return () => {
      if (meta && before) meta.setAttribute('content', before);
    };
  }, [color]);
}

/**
 * Tirage de démonstration : chaque personne pige quelqu'un d'autre
 * (permutation sans point fixe, mélange puis décalage d'un cran).
 */
export function drawPairs(names: string[]): Array<[string, string]> {
  const shuffled = [...names];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.map((giver, i) => [giver, shuffled[(i + 1) % shuffled.length]]);
}

/** Formules de création (clés de l'API, lues par /game/create?formule=…). */
export const FORMULES = [
  { key: 'noel-famille', name: 'Noël en famille', how: 'Un tirage, un cadeau chacun, le jour que tu choisis.' },
  { key: 'party-bureau', name: 'Party de bureau', how: 'Même chose, pour une équipe. Les invités ont juste besoin du lien.' },
  { key: 'camp-7-semaines', name: 'Camp 7 semaines', how: 'Un petit cadeau par semaine. Billets QR à imprimer pour ceux qui n’ont pas de courriel.' },
  { key: 'groupe-mensuel', name: 'Groupe permanent', how: 'Un nouveau tirage chaque mois, avec une mission différente.' },
  { key: 'custom', name: 'Sur mesure', how: 'Tu règles la durée, les rappels et le rythme.' },
] as const;

export const createHref = (key: string) => (key === 'custom' ? '/game/create' : `/game/create?formule=${key}`);
