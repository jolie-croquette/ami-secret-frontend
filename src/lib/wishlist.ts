import type { WishlistItem } from '@/api/types';

export const MAX_WISHLIST_ITEMS = 30;

export const badLink = (url?: string) => !!url?.trim() && !/^https?:\/\/\S+$/i.test(url.trim());

/** Nettoie la liste avant l'envoi (espaces, champs vides, lignes sans titre). */
export function cleanWishlist(items: WishlistItem[]): WishlistItem[] {
  return items
    .map((w) => ({
      title: w.title.trim(),
      url: w.url?.trim() || undefined,
      price: w.price?.trim() || undefined,
      note: w.note?.trim() || undefined,
    }))
    .filter((w) => w.title);
}

/** Premier lien invalide de la liste, s'il y en a un. */
export const firstBadLink = (items: WishlistItem[]) => items.find((w) => w.title.trim() && badLink(w.url));
