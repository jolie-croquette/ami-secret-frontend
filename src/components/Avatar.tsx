import { useState } from 'react';
import { apiAsset } from '@/api/client';

const SIZES = {
  xs: 'h-7 w-7 text-[11px]',
  sm: 'h-9 w-9 text-sm',
  md: 'h-12 w-12 text-base',
  lg: 'h-20 w-20 text-2xl',
  xl: 'h-28 w-28 text-3xl',
} as const;

// Fond des initiales choisi à partir du nom : toujours le même pour une personne.
const TONES = ['bg-camp-pine', 'bg-camp-lake', 'bg-camp-ember', 'bg-camp-bark', 'bg-camp-berry'];

const initialsOf = (name = '') =>
  name.trim().split(/\s+/).filter(Boolean).map((w) => w[0]?.toUpperCase()).slice(0, 2).join('') || '?';

function toneOf(name = '') {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length];
}

/** Photo de profil, ou les initiales si la personne n'en a pas (ou si l'image ne charge pas). */
export default function Avatar({
  name,
  url,
  size = 'sm',
  className = '',
}: {
  name?: string | null;
  url?: string | null;
  size?: keyof typeof SIZES;
  className?: string;
}) {
  const src = apiAsset(url);
  const [failed, setFailed] = useState<string | null>(null);
  const showImg = src && failed !== src;
  const base = `inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-bold ${SIZES[size]} ${className}`;

  if (showImg) {
    return (
      <img
        src={src}
        alt={name ? `Photo de ${name}` : ''}
        className={`${base} object-cover`}
        loading="lazy"
        onError={() => setFailed(src)}
      />
    );
  }
  return (
    <span className={`${base} ${toneOf(name ?? '')} text-camp-cream`} aria-hidden={!name} title={name ?? undefined}>
      {initialsOf(name ?? '')}
    </span>
  );
}
