/**
 * Pages publiques indexables, partagées entre l'app (balises mises à jour au
 * changement de page) et le build (HTML pré-rendu, sitemap, robots.txt).
 * Rien ici ne touche au navigateur : le fichier est aussi lu par Node au build.
 */

/** Chemin sans préfixe de langue → clé de la page dans `locales/*\/seo.ts`. */
export const PUBLIC_PAGES = {
  '/': 'home',
  '/login': 'login',
  '/terms': 'terms',
  '/privacy': 'privacy',
  '/nouveau-nom': 'newName',
  '/saint-valentin': 'valentine',
} as const;

export type PublicPath = keyof typeof PUBLIC_PAGES;
export type PublicPageKey = (typeof PUBLIC_PAGES)[PublicPath];

export const isPublicPath = (path: string): path is PublicPath => path in PUBLIC_PAGES;

/**
 * Pages envoyées à Google dans le sitemap, de la plus importante à la moins
 * importante. La connexion n'y est pas : personne ne cherche « connexion Kidonne ».
 */
export const SITEMAP_PAGES: readonly { path: PublicPath; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/saint-valentin', priority: 0.8 },
  { path: '/nouveau-nom', priority: 0.4 },
  { path: '/privacy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
];

/**
 * Adresse publique du site. Pour passer à un autre domaine (ex. kidonne.com),
 * il suffit de définir VITE_SITE_URL dans Vercel : balises canoniques,
 * hreflang, Open Graph, sitemap et robots.txt suivent.
 */
export const DEFAULT_SITE_URL = 'https://amisecret.xyz';

export function normalizeSiteUrl(url: string | undefined): string {
  const value = url?.trim() || DEFAULT_SITE_URL;
  return value.replace(/\/+$/, '');
}

/** `/saint-valentin` → `/en/saint-valentin`, `/` → `/en` (même règle que l'app). */
export function pathForLang(path: string, lang: 'fr' | 'en'): string {
  if (lang === 'fr') return path;
  return path === '/' ? '/en' : `/en${path}`;
}
