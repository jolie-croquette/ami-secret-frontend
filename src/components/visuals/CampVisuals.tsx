/**
 * Illustrations de Kidonne, direction « La pige ».
 * Tout part de l'objet réel : des bouts de papier pliés qu'on pige dans une tuque.
 * Dessiné à la main en SVG et en CSS : aucune image externe, aucun emoji.
 */
import type { SVGProps } from 'react';
import { useTranslation } from 'react-i18next';

type IconProps = SVGProps<SVGSVGElement> & { title?: string };

const INK = '#17191d';
const RED = '#d4202c';
const RED_DARK = '#a8131e';
const PAPER = '#ffffff';
const FOLD = '#e6e8e4';

/** Marque : une tuque rouge avec un papier plié qui dépasse. */
export function LogoMark({ title, className = '', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      {title && <title>{title}</title>}
      <rect width="40" height="40" rx="6" fill={INK} />
      {/* le papier */}
      <g transform="rotate(-12 25 14)">
        <path d="M18 6h13l3 3v11H18z" fill={PAPER} />
        <path d="M31 6v3h3z" fill={FOLD} />
        <path d="M21 12.5c2-1.6 3.8 1.2 6-.4" stroke="#2541b2" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      {/* la tuque */}
      <path d="M8 31c0-8 5.4-13 12-13s12 5 12 13z" fill={RED} />
      <rect x="6.5" y="28.5" width="27" height="6" rx="1.5" fill={RED_DARK} />
      <path d="M10 29v5M14 29v5M18 29v5M22 29v5M26 29v5M30 29v5" stroke={RED} strokeWidth="1.2" />
    </svg>
  );
}

/** Initiales sur un carré d'encre (profil, admin). */
export function MeritBadge({
  label,
  title,
  className = '',
  ...props
}: IconProps & { label?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      {title && <title>{title}</title>}
      <rect width="64" height="64" rx="6" fill={INK} />
      <text
        x="32"
        y="33"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="'Archivo Variable', Archivo, sans-serif"
        fontWeight={760}
        fontSize={label && label.length > 1 ? 24 : 30}
        fill={PAPER}
      >
        {label ?? 'AS'}
      </text>
    </svg>
  );
}

/** Une tuque vue de côté, pompon compris. */
export function Tuque({ title, className = '', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 120 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      {title && <title>{title}</title>}
      <circle cx="60" cy="14" r="10" fill={PAPER} stroke={INK} strokeWidth="2" />
      <path d="M18 74c0-28 18.8-50 42-50s42 22 42 50z" fill={RED} stroke={INK} strokeWidth="2" />
      <path d="M34 40c8 4 44 4 52 0M26 56c12 5 56 5 68 0" stroke={RED_DARK} strokeWidth="3" />
      <rect x="12" y="70" width="96" height="20" rx="3" fill={RED_DARK} stroke={INK} strokeWidth="2" />
      {Array.from({ length: 11 }).map((_, i) => (
        <path key={i} d={`M${20 + i * 8} 72v16`} stroke={RED} strokeWidth="2" />
      ))}
    </svg>
  );
}

/** Un papier plié en deux, fermé : le secret. */
export function FoldedSlip({ title, className = '', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 96 72" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      {title && <title>{title}</title>}
      <path d="M8 20l40-12 40 12v44H8z" fill={FOLD} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 20h80v44H8z" fill={PAPER} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 20l40 22 40-22" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 54h22" stroke="#2541b2" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* Noms d'origine gardés pour les écrans qui les importent encore. */
export const Campfire = Tuque;
export const Tent = FoldedSlip;
export const PineTree = FoldedSlip;
export const Compass = FoldedSlip;
export function Pennants(_props: IconProps) {
  void _props;
  return null;
}
export function CampScene(_props: { className?: string; tone?: string }) {
  void _props;
  return null;
}

/**
 * Le papier pigé, déplié : un nom écrit au stylo, et ce que la personne aime.
 * C'est la seule « carte » décorative du site, parce que c'est l'objet du jeu.
 */
export function PaperSlip({
  name = 'Sophie',
  likes,
  avoid,
  budget,
  className = '',
}: {
  name?: string;
  likes?: string;
  avoid?: string;
  budget?: string;
  className?: string;
}) {
  const { t } = useTranslation('components', { keyPrefix: 'slip' });
  return (
    <div className={`slip w-[300px] px-6 pb-6 pt-5 text-camp-ink sm:w-[340px] ${className}`}>
      <p className="text-[14px] text-camp-bark">{t('drew')}</p>
      <p className="pen mt-1 text-[64px]">{name}</p>
      <div className="perforation my-4" aria-hidden />
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[14px]">
        <dt className="text-camp-bark">{t('likes')}</dt>
        <dd className="font-medium">{likes ?? t('sampleLikes')}</dd>
        <dt className="text-camp-bark">{t('avoid')}</dt>
        <dd className="font-medium">{avoid ?? t('sampleAvoid')}</dd>
        <dt className="text-camp-bark">{t('budget')}</dt>
        <dd className="font-medium">{budget ?? t('sampleBudget')}</dd>

      </dl>
    </div>
  );
}

/** Ancien nom, gardé pour compatibilité. */
export const ScratchTicket = PaperSlip;
