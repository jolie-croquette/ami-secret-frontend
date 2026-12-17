import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';
import {
  PUBLIC_PAGES,
  SITEMAP_PAGES,
  DEFAULT_SITE_URL,
  normalizeSiteUrl,
  pathForLang,
  type PublicPath,
} from '../src/seo/pages';
import seoFr from '../src/i18n/locales/fr/seo';
import seoEn from '../src/i18n/locales/en/seo';
import landingFr from '../src/i18n/locales/fr/landing';
import landingEn from '../src/i18n/locales/en/landing';

/**
 * Pré-rendu SEO au build, sans dépendance ajoutée.
 *
 * Le site est une app à page unique : sans ça, Google reçoit pour chaque URL
 * le même `<head>` (titre et canonique de l'accueil) et un `<div id="root">`
 * vide tant que le JavaScript n'a pas roulé. Ce plugin :
 *
 * 1. écrit un fichier HTML par page publique et par langue
 *    (`saint-valentin.html`, `en/saint-valentin.html`…) avec le bon titre,
 *    la bonne description, la canonique et les liens hreflang ;
 * 2. met dans `#root` le texte réel de la page (titre, paragraphe, FAQ…) et
 *    des liens vers les autres pages publiques. React remplace ce contenu au
 *    démarrage : le visiteur voit l'app, le robot voit déjà le texte ;
 * 3. génère `sitemap.xml` et `robots.txt` à partir de la même liste ;
 * 4. remplace l'ancien domaine par VITE_SITE_URL dans tout le HTML, pour que
 *    le passage à kidonne.com se fasse sans toucher au code.
 *
 * Les rewrites de `vercel.json` envoient `/saint-valentin` vers
 * `/saint-valentin.html`, et toutes les autres URL vers `app.html` (même app,
 * `#root` vide, `noindex`). Le build échoue si une page publique n'a pas sa
 * rewrite, pour qu'une nouvelle page ne parte jamais en `noindex` par oubli.
 */

type Lang = 'fr' | 'en';
type SeoTexts = typeof seoFr;
type LandingTexts = typeof landingFr;

const SEO: Record<Lang, SeoTexts> = { fr: seoFr, en: seoEn as unknown as SeoTexts };
const LANDING: Record<Lang, LandingTexts> = { fr: landingFr, en: landingEn as unknown as LandingTexts };

/**
 * Pages qui reçoivent un fichier HTML pré-rendu : toutes les pages publiques
 * sauf l'accueil, qui est servi par `index.html` / `index.en.html`.
 */
const PRERENDERED = (Object.keys(PUBLIC_PAGES) as PublicPath[]).filter((p) => p !== '/');

/** Coquilles de l'app (pages privées, liens perso, 404) : jamais indexées. */
export const APP_SHELLS: Record<Lang, string> = { fr: 'app.html', en: 'app.en.html' };

const NAV: Record<Lang, { path: PublicPath; label: string }[]> = {
  fr: [
    { path: '/', label: 'Accueil' },
    { path: '/saint-valentin', label: 'Saint-Valentin au bureau' },
    { path: '/nouveau-nom', label: 'Ami Secret devient Kidonne' },
    { path: '/privacy', label: 'Confidentialité' },
    { path: '/terms', label: "Conditions d'utilisation" },
  ],
  en: [
    { path: '/', label: 'Home' },
    { path: '/saint-valentin', label: "Valentine's Day at the office" },
    { path: '/nouveau-nom', label: 'Ami Secret is now Kidonne' },
    { path: '/privacy', label: 'Privacy' },
    { path: '/terms', label: 'Terms of use' },
  ],
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Fichier émis pour une page : `saint-valentin.html` ou `en/saint-valentin.html`. */
export function prerenderFileName(path: PublicPath, lang: Lang): string {
  return `${pathForLang(path, lang).slice(1)}.html`;
}

function pageTexts(path: PublicPath, lang: Lang) {
  const seo = SEO[lang];
  const key = PUBLIC_PAGES[path];
  const page = seo[key] as { title: string; description: string; ogTitle?: string; ogDescription?: string };
  return {
    title: page.title,
    description: page.description,
    ogTitle: page.ogTitle ?? page.title,
    ogDescription: page.ogDescription ?? page.description,
    ogImageAlt: seo.ogImageAlt,
  };
}

/** Contenu lisible sans JavaScript, tiré des mêmes textes que la page affichée. */
function staticBody(path: PublicPath, lang: Lang, site: string): string {
  const landing = LANDING[lang];
  const { title, description } = pageTexts(path, lang);
  const parts: string[] = [];

  if (path === '/') {
    parts.push(`<h1>${escapeHtml(landing.hero.title)}</h1>`, `<p>${escapeHtml(landing.hero.body)}</p>`);
  } else if (path === '/saint-valentin') {
    const v = landing.valentine;
    parts.push(`<h1>${escapeHtml(v.title)}</h1>`, `<p>${escapeHtml(v.body)}</p>`);
    parts.push(`<h2>${escapeHtml(v.how.title)}</h2><ol>`);
    for (const step of [v.how.create, v.how.draw, v.how.give]) {
      parts.push(`<li><strong>${escapeHtml(step.title)}</strong> ${escapeHtml(step.text)}</li>`);
    }
    parts.push('</ol>');
    parts.push(`<h2>${escapeHtml(v.ideas.title)}</h2><ul>`);
    for (const idea of Object.values(v.ideas.list)) parts.push(`<li>${escapeHtml(idea)}</li>`);
    parts.push('</ul>');
    parts.push(`<h2>${escapeHtml(v.faq.title)}</h2>`);
    for (const item of [v.faq.awkward, v.faq.cost, v.faq.account, v.faq.when, v.faq.remote]) {
      parts.push(`<h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p>`);
    }
  } else {
    // Le titre d'onglet finit par « | Kidonne » : inutile dans le titre de la page.
    const heading = title.replace(/\s*\|\s*Kidonne$/, '');
    parts.push(`<h1>${escapeHtml(heading)}</h1>`, `<p>${escapeHtml(description)}</p>`);
  }

  const links = NAV[lang]
    .filter((item) => item.path !== path)
    .map((item) => `<li><a href="${site}${pathForLang(item.path, lang)}">${escapeHtml(item.label)}</a></li>`)
    .join('');

  return `<main class="mx-auto max-w-3xl px-5 py-16">${parts.join('')}<nav><ul>${links}</ul></nav></main>`;
}

function replaceTag(html: string, pattern: RegExp, replacement: string): string {
  if (!pattern.test(html)) throw new Error(`[seo-prerender] balise introuvable : ${pattern}`);
  return html.replace(pattern, replacement);
}

const metaContent = (attr: 'name' | 'property', key: string) =>
  new RegExp(`(<meta\\s+${attr}="${key.replace(/[:.]/g, '\\$&')}"\\s+content=")[^"]*(")`);

/** Remplace le `<head>` et le contenu de `#root` du gabarit pour une page donnée. */
export function renderPage(template: string, path: PublicPath, lang: Lang, site: string): string {
  const t = pageTexts(path, lang);
  const url = `${site}${pathForLang(path, lang)}`;
  let html = template;

  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${escapeHtml(t.title)}</title>`);
  // La description de l'accueil est sur plusieurs lignes dans le gabarit.
  html = replaceTag(
    html,
    /(<meta\s+name="description"\s+content=")[^"]*(")/,
    `$1${escapeHtml(t.description)}$2`,
  );
  html = replaceTag(html, metaContent('property', 'og:url'), `$1${url}$2`);
  html = replaceTag(html, metaContent('property', 'og:title'), `$1${escapeHtml(t.ogTitle)}$2`);
  html = replaceTag(html, metaContent('property', 'og:description'), `$1${escapeHtml(t.ogDescription)}$2`);
  html = replaceTag(html, metaContent('name', 'twitter:title'), `$1${escapeHtml(t.ogTitle)}$2`);
  html = replaceTag(html, metaContent('name', 'twitter:description'), `$1${escapeHtml(t.ogDescription)}$2`);
  html = replaceTag(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`);
  html = replaceTag(html, /(hreflang="fr"\s+href=")[^"]*(")/, `$1${site}${pathForLang(path, 'fr')}$2`);
  html = replaceTag(html, /(hreflang="en"\s+href=")[^"]*(")/, `$1${site}${pathForLang(path, 'en')}$2`);
  html = replaceTag(html, /(hreflang="x-default"\s+href=")[^"]*(")/, `$1${site}${pathForLang(path, 'fr')}$2`);
  html = replaceTag(html, /<div id="root"><\/div>/, `<div id="root">${staticBody(path, lang, site)}</div>`);
  return html;
}

export function sitemapXml(site: string, lastmod: string): string {
  const urls = SITEMAP_PAGES.flatMap(({ path, priority }) =>
    (['fr', 'en'] as const).map((lang) => {
      const alternates = (['fr', 'en'] as const)
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${site}${pathForLang(path, l)}" />`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${pathForLang(path, 'fr')}" />`)
        .join('\n');
      return [
        '  <url>',
        `    <loc>${site}${pathForLang(path, lang)}</loc>`,
        alternates,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <priority>${priority.toFixed(1)}</priority>`,
        '  </url>',
      ].join('\n');
    }),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

/** Zones privées : comptes, parties, liens perso (billets) et pages utilitaires. */
const PRIVATE_PREFIXES = [
  '/admin',
  '/dashboard',
  '/profile',
  '/onboard',
  '/lobby/',
  '/game/',
  '/billet/',
  '/share-photo',
  '/forgot-password',
  '/reset-password',
];

export function robotsTxt(site: string): string {
  const disallow = PRIVATE_PREFIXES.flatMap((p) => (p === '/admin' ? [p] : [p, `/en${p}`]));
  return ['User-agent: *', 'Allow: /', ...disallow.map((p) => `Disallow: ${p}`), '', `Sitemap: ${site}/sitemap.xml`, ''].join(
    '\n',
  );
}

/** Vérifie que chaque fichier émis a sa rewrite dans vercel.json, avant le fourre-tout. */
export function checkVercelRewrites(vercelJson: string): void {
  const config = JSON.parse(vercelJson) as { rewrites?: { source: string; destination: string }[] };
  const rewrites = config.rewrites ?? [];
  const firstCatchAll = rewrites.findIndex((r) => r.source.includes('(.*)'));
  const missing: string[] = [];
  for (const path of PRERENDERED) {
    for (const lang of ['fr', 'en'] as const) {
      const source = pathForLang(path, lang);
      const destination = `/${prerenderFileName(path, lang)}`;
      const index = rewrites.findIndex((r) => r.source === source && r.destination === destination);
      if (index === -1 || (firstCatchAll !== -1 && index > firstCatchAll)) missing.push(`${source} -> ${destination}`);
    }
  }
  if (missing.length) {
    throw new Error(`[seo-prerender] rewrites manquantes dans vercel.json (avant les fourre-tout) : ${missing.join(', ')}`);
  }
}

export default function seoPrerender(siteUrl: string, vercelJsonPath: string): Plugin {
  return {
    name: 'kidonne-seo-prerender',
    apply: 'build',
    // Après le plugin HTML de Vite, qui émet index.html dans son propre generateBundle.
    enforce: 'post',
    buildStart() {
      checkVercelRewrites(readFileSync(vercelJsonPath, 'utf8'));
    },
    generateBundle(_options, bundle) {
      const site = normalizeSiteUrl(siteUrl);
      const templates: Partial<Record<Lang, string>> = {};

      for (const [fileName, lang] of [
        ['index.html', 'fr'],
        ['index.en.html', 'en'],
      ] as const) {
        const asset = bundle[fileName];
        if (!asset || asset.type !== 'asset') {
          throw new Error(`[seo-prerender] ${fileName} absent du build`);
        }
        let html = String(asset.source);
        // Domaine : un seul réglage (VITE_SITE_URL) pour tout le HTML.
        if (site !== DEFAULT_SITE_URL) html = html.split(DEFAULT_SITE_URL).join(site);
        templates[lang] = html;

        // Accueil : son texte lisible sans JavaScript.
        asset.source = replaceTag(html, /<div id="root"><\/div>/, `<div id="root">${staticBody('/', lang, site)}</div>`);

        // Coquille de l'app : même gabarit, #root vide, hors de l'index.
        this.emitFile({
          type: 'asset',
          fileName: APP_SHELLS[lang],
          source: replaceTag(
            html,
            /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
            '<meta name="robots" content="noindex, follow" />',
          ),
        });
      }

      for (const path of PRERENDERED) {
        for (const lang of ['fr', 'en'] as const) {
          this.emitFile({
            type: 'asset',
            fileName: prerenderFileName(path, lang),
            source: renderPage(templates[lang]!, path, lang, site),
          });
        }
      }

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemapXml(site, new Date().toISOString().slice(0, 10)),
      });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robotsTxt(site) });
    },
  };
}
