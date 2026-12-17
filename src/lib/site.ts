import { normalizeSiteUrl } from '@/seo/pages';

/** Adresse publique du site (sans barre oblique finale), réglable par VITE_SITE_URL. */
export const SITE_URL = normalizeSiteUrl(import.meta.env.VITE_SITE_URL);
