/**
 * Illustrations vectorielles d'Ami Secret, direction « Veillée ».
 * Tout est dessiné à la main en SVG : aucune image externe, aucun emoji.
 * Les noms d'export sont conservés pour ne pas toucher aux pages.
 */
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { title?: string };

const INK = '#1c1a17';
const FOREST = '#234237';
const FOREST_DARK = '#142a23';
const PAPER = '#fbf8f2';
const EMBER = '#dd5a2a';
const SUN = '#e9ae3b';

/** Marque : une étiquette-cadeau avec sa bande à gratter. */
export function LogoMark({ title, className = '', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      {title && <title>{title}</title>}
      <rect width="40" height="40" rx="11" fill={FOREST} />
      <g transform="rotate(-14 20 20)">
        <path d="M10.5 14.5 L15 10 H30 a1.5 1.5 0 0 1 1.5 1.5 V28.5 A1.5 1.5 0 0 1 30 30 H15 L10.5 25.5 Z" fill={PAPER} />
        <circle cx="14.8" cy="20" r="1.7" fill={FOREST} />
        <rect x="18.8" y="17.4" width="9.6" height="5.2" rx="1.2" fill={EMBER} />
      </g>
    </svg>
  );
}

/** Sceau-monogramme : remplace l'ancien insigne festonné. */
export function MeritBadge({
  title,
  label,
  tone = FOREST,
  className = '',
  ...props
}: IconProps & { label?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} xmlns="http://www.w3.org/2000/svg" {...props}>
      {title && <title>{title}</title>}
      <rect x="1" y="1" width="62" height="62" rx="16" fill={tone} />
      <rect x="6" y="6" width="52" height="52" rx="12" fill="none" stroke={PAPER} strokeOpacity="0.28" strokeWidth="1" />
      {label && (
        <text
          x="32"
          y={label.length > 1 ? 40 : 42}
          textAnchor="middle"
          fontFamily="'Fraunces Variable', Fraunces, Georgia, serif"
          fontWeight="560"
          fontSize={label.length > 1 ? 22 : 29}
          fill={PAPER}
          letterSpacing="-0.5"
        >
          {label}
        </text>
      )}
    </svg>
  );
}

/** Sapin en aplat. */
export function PineTree({ title, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {title && <title>{title}</title>}
      <path d="M32 6 L46 28 H38 L50 46 H40 L54 66 H10 L24 46 H14 L26 28 H18 Z" fill={FOREST} />
      <rect x="30" y="66" width="4" height="9" fill={FOREST_DARK} />
    </svg>
  );
}

/** Feu de camp minimal (chargement). */
export function Campfire({ title, className = '', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      {title && <title>{title}</title>}
      <path d="M18 66 L62 58" stroke={INK} strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 58 L62 66" stroke={INK} strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" />
      <g className="origin-bottom animate-flicker">
        <path d="M40 12 C54 28 52 42 40 54 C28 42 26 28 40 12 Z" fill={EMBER} />
        <path d="M40 26 C47 34 46 43 40 51 C34 43 33 34 40 26 Z" fill={SUN} />
      </g>
    </svg>
  );
}

/** Les fanions ont pris leur retraite : composant gardé pour la compatibilité. */
export function Pennants(_props: IconProps) {
  void _props;
  return null;
}

/** Tente en aplat. */
export function Tent({ title, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 80 64" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {title && <title>{title}</title>}
      <path d="M40 8 L72 56 H8 Z" fill={FOREST} />
      <path d="M40 8 L72 56 H40 Z" fill={FOREST_DARK} />
      <path d="M40 26 L52 56 H28 Z" fill={SUN} fillOpacity="0.9" />
      <path d="M4 56 H76" stroke={INK} strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Boussole au trait. */
export function Compass({ title, className = '', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
      {title && <title>{title}</title>}
      <circle cx="32" cy="32" r="27" fill={PAPER} stroke={INK} strokeOpacity="0.8" strokeWidth="2" />
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d="M32 8 V13" stroke={INK} strokeOpacity="0.5" strokeWidth="2" transform={`rotate(${a} 32 32)`} />
      ))}
      <path d="M32 15 L37 32 L32 49 L27 32 Z" fill={FOREST} />
      <path d="M32 15 L37 32 H27 Z" fill={EMBER} />
      <circle cx="32" cy="32" r="2.5" fill={PAPER} stroke={INK} strokeWidth="1.5" />
    </svg>
  );
}

/** Ligne d'horizon : crêtes et sapins, en aplats de forêt. */
export function CampScene({ className = '', tone = 'forest' }: { className?: string; tone?: 'forest' | 'night' }) {
  const back = tone === 'night' ? '#1b3a30' : '#31594b';
  const front = tone === 'night' ? '#0f1f1a' : FOREST_DARK;
  return (
    <svg
      viewBox="0 0 1200 160"
      preserveAspectRatio="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M0 96 L90 70 L180 88 L300 52 L420 84 L520 66 L640 90 L760 48 L880 80 L1000 62 L1110 86 L1200 70 V160 H0 Z" fill={back} />
      <path d="M0 122 L140 104 L260 118 L400 98 L560 120 L700 102 L860 122 L1000 104 L1200 118 V160 H0 Z" fill={front} />
      {Array.from({ length: 34 }).map((_, i) => {
        // Sapins irréguliers mais stables (pas de hasard au rendu).
        const x = 12 + i * 35.5 + ((i * 37) % 13) - 6;
        const h = 18 + ((i * 53) % 5) * 7;
        const w = h * 0.34;
        const base = 124 - ((i * 29) % 4) * 3;
        return (
          <path
            key={i}
            d={`M${x} ${base - h} L${x + w * 0.6} ${base - h * 0.55} L${x + w * 0.35} ${base - h * 0.55} L${x + w} ${base + 2} H${x - w} L${x - w * 0.35} ${base - h * 0.55} L${x - w * 0.6} ${base - h * 0.55} Z`}
            fill={front}
          />
        );
      })}
    </svg>
  );
}

/**
 * Billet à gratter : l'objet-signature d'Ami Secret.
 * Montre qui on gâte, avec le nom à moitié gratté.
 */
export function ScratchTicket({ className = '' }: { className?: string }) {
  return (
    <div className={`ticket w-full max-w-[340px] text-camp-ink ${className}`} aria-hidden="true">
      <div className="px-6 pb-5 pt-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10.5px] uppercase tracking-eyebrow text-camp-bark">N° 03 / 07</span>
          <span className="font-mono text-[10.5px] uppercase tracking-eyebrow text-camp-ember-dark">Tirage fait</span>
        </div>
        <p className="mt-5 font-display text-[15px] italic text-camp-bark">Cette année, tu gâtes…</p>
        <div className="relative mt-1.5 h-12">
          <span className="absolute inset-y-0 left-0 flex items-center font-display text-[40px] font-semibold leading-none tracking-tight">
            Sophie
          </span>
          <span
            className="scratch absolute inset-y-0 left-[46%] right-0"
            style={{ clipPath: 'polygon(7% 0, 100% 0, 100% 100%, 0 100%, 5% 74%, 1% 46%, 8% 20%)' }}
          />
        </div>
      </div>
      <div className="perforation mx-5" />
      <div className="grid grid-cols-2 gap-4 px-6 pb-6 pt-5 text-[13px]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-eyebrow text-camp-bark">Aime</p>
          <p className="mt-1 font-medium">Tricot, thé chai</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-eyebrow text-camp-bark">Budget</p>
          <p className="mt-1 font-medium">50 $</p>
        </div>
        <div className="col-span-2">
          <p className="font-mono text-[10px] uppercase tracking-eyebrow text-camp-bark">Évite</p>
          <p className="mt-1 font-medium">Le parfum, sans exception</p>
        </div>
      </div>
    </div>
  );
}
