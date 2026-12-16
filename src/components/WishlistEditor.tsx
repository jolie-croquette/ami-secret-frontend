import { Gift, Link as LinkIcon, Tag, Plus, X, StickyNote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { WishlistItem } from '@/api/types';
import { MAX_WISHLIST_ITEMS, badLink } from '@/lib/wishlist';

/** Éditeur de la liste de cadeaux : idée, lien, prix indicatif et précision. */

export default function WishlistEditor({
  items,
  onChange,
}: {
  items: WishlistItem[];
  onChange: (next: WishlistItem[]) => void;
}) {
  const { t } = useTranslation('components', { keyPrefix: 'wishlist' });
  const update = (i: number, patch: Partial<WishlistItem>) => {
    onChange(items.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));
  };
  const removeAt = (i: number) => onChange(items.filter((_, idx) => idx !== i));
  const add = () => onChange([...items, { title: '', url: '', price: '', note: '' }]);

  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <div
          key={i}
          className="rounded-2xl border border-camp-ink/10 bg-camp-paper p-3"
        >
          <div className="mb-2 flex items-center gap-2">
            <Gift className="h-4 w-4 shrink-0 text-camp-pine" />
            <input
              className="field !py-1.5 flex-1"
              placeholder={t('titlePlaceholder')}
              aria-label={t('titleLabel', { n: i + 1 })}
              maxLength={120}
              value={it.title}
              onChange={(e) => update(i, { title: e.target.value })}
            />
            <button
              type="button"
              className="icon-btn icon-btn-danger !h-8 !w-8"
              title={t('remove')}
              aria-label={t('remove')}
              onClick={() => removeAt(i)}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="relative">
              <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-camp-bark/40" />
              <input
                className="field !py-1.5 pl-9"
                placeholder={t('urlPlaceholder')}
                aria-label={t('urlLabel', { n: i + 1 })}
                inputMode="url"
                maxLength={500}
                aria-invalid={badLink(it.url)}
                value={it.url ?? ''}
                onChange={(e) => update(i, { url: e.target.value })}
              />
            </div>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-camp-bark/40" />
              <input
                className="field !py-1.5 pl-9"
                placeholder={t('pricePlaceholder')}
                aria-label={t('priceLabel', { n: i + 1 })}
                maxLength={50}
                value={it.price ?? ''}
                onChange={(e) => update(i, { price: e.target.value })}
              />
            </div>
            <div className="relative sm:col-span-2">
              <StickyNote className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-camp-bark/40" />
              <input
                className="field !py-1.5 pl-9"
                placeholder={t('notePlaceholder')}
                aria-label={t('noteLabel', { n: i + 1 })}
                maxLength={200}
                value={it.note ?? ''}
                onChange={(e) => update(i, { note: e.target.value })}
              />
            </div>
          </div>
          {badLink(it.url) && (
            <p className="mt-1.5 text-xs font-semibold text-camp-berry">
              {t('badLink')}
            </p>
          )}
        </div>
      ))}
      {items.length < MAX_WISHLIST_ITEMS && (
        <button type="button" className="btn-ghost !px-4 !py-2 text-sm" onClick={add}>
          <Plus className="h-4 w-4" /> {t('add')}

        </button>
      )}
    </div>
  );
}
