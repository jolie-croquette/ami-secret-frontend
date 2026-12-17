import type { JSX } from 'react';
import { Link } from 'react-router-dom';
import { useGoogleFont, useThemeColor } from './shared';

/**
 * Direction C, « La fiche ».
 * Comme un catalogue d'objet bien fait : fond gris, texte en minuscules léger,
 * pictos au trait comme menu, les vraies captures de l'app présentées comme des
 * photos de produit, puis une fiche technique avec seulement des faits vrais.
 */

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500&display=swap';
const SANS = '"IBM Plex Sans", system-ui, sans-serif';
const MONO = '"IBM Plex Mono", ui-monospace, monospace';

const BG = '#e6e5e1';
const INK = '#141414';

/** Pictos au trait, tous dessinés sur la même grille de 48. */
const ICONS: Record<string, JSX.Element> = {
  pige: (
    <>
      <path d="M10 30 Q10 14 24 14 Q38 14 38 30 Z" />
      <path d="M8 30 H40 V35 H8 Z" />
      <circle cx="24" cy="10" r="3" />
      <path d="M20 22 L28 20" />
    </>
  ),
  listes: (
    <>
      <rect x="11" y="8" width="26" height="32" rx="2" />
      <path d="M16 17 H32 M16 23 H32 M16 29 H26" />
    </>
  ),
  messages: (
    <>
      <path d="M8 12 H40 V32 H22 L14 39 V32 H8 Z" />
      <path d="M15 20 H33 M15 25 H27" />
    </>
  ),
  rappels: (
    <>
      <path d="M14 32 V22 Q14 12 24 12 Q34 12 34 22 V32 L38 35 H10 Z" />
      <path d="M21 39 Q24 42 27 39" />
      <path d="M24 8 V12" />
    </>
  ),
  billets: (
    <>
      <path d="M8 14 H40 V20 Q36 24 40 28 V34 H8 V28 Q12 24 8 20 Z" />
      <rect x="15" y="19" width="10" height="10" />
      <path d="M30 19 V29" strokeDasharray="2 2.5" />
    </>
  ),
  cadeau: (
    <>
      <rect x="9" y="20" width="30" height="20" />
      <rect x="7" y="14" width="34" height="6" />
      <path d="M24 14 V40" />
      <path d="M24 14 Q16 4 13 11 Q12 15 24 14 Q36 15 35 11 Q32 4 24 14" />
    </>
  ),
};

const TILES: Array<{ id: keyof typeof ICONS; label: string; note: string }> = [
  { id: 'pige', label: 'pige', note: 'tirage avec exclusions' },
  { id: 'listes', label: 'listes', note: 'souhaits et liens' },
  { id: 'messages', label: 'messages', note: 'anonymes' },
  { id: 'rappels', label: 'rappels', note: 'sur le téléphone' },
  { id: 'billets', label: 'billets', note: 'qr, sans courriel' },
  { id: 'cadeau', label: 'révélation', note: 'image 1080 × 1920' },
];

const SHOTS = [
  { src: '/screenshots/app-dashboard.png', n: '01', label: 'tes échanges' },
  { src: '/screenshots/app-lobby.png', n: '02', label: 'la personne pigée' },
  { src: '/screenshots/app-chat.png', n: '03', label: 'messages anonymes' },
  { src: '/screenshots/app-profil.png', n: '04', label: 'ton profil' },
];

const SPECS: Array<[string, string]> = [
  ['prix', 'gratuit, sans pub'],
  ['invités', 'un prénom suffit, pas de compte'],
  ['grands groupes', 'billets qr imprimables, jusqu’à 120 prénoms'],
  ['tirage', 'exclusions (couples, colocs), pas de répétition d’une fois à l’autre'],
  ['formules', 'une fois · plusieurs semaines · chaque mois · sur mesure'],
  ['chaque mois', 'nouveau tirage et une mission différente'],
  ['profil', 'goûts, à éviter, allergies, liste de souhaits avec liens'],
  ['messages', 'anonymes, ton nom n’apparaît jamais'],
  ['rappels', 'tirage, nouveaux messages, jour de l’échange'],
  ['révélation', 'image format story 1080 × 1920'],
  ['appareil', 'navigateur, s’installe sur l’écran d’accueil'],
  ['langues', 'français, anglais'],
  ['données', 'jamais vendues, suppression sur demande (loi 25)'],
];

function Icon({ id }: { id: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 md:w-12 md:h-12" fill="none" stroke={INK} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {ICONS[id]}
    </svg>
  );
}

export default function DirectionC() {
  useGoogleFont(FONT_HREF);
  useThemeColor(BG);

  return (
    <div style={{ fontFamily: SANS, background: BG, color: INK }} className="design-root min-h-screen">
      {/* barre */}
      <header className="flex items-baseline justify-between px-5 md:px-10 pt-6 pb-4 border-b" style={{ borderColor: '#bdbcb7' }}>
        <span className="text-[28px] md:text-[32px] font-light tracking-[-0.02em]">kidonne</span>
        <nav className="flex gap-5 text-[13px]" style={{ fontFamily: MONO }}>
          <a href="#fiche" className="hidden md:inline hover:underline">fiche</a>
          <Link to="/game/join" className="hover:underline">j’ai un code</Link>
          <Link to="/login" className="hover:underline">connexion</Link>
        </nav>
      </header>

      {/* menu en pictos */}
      <section className="grid grid-cols-3 md:grid-cols-6 border-b" style={{ borderColor: '#bdbcb7' }}>
        {TILES.map((t, i) => (
          <a
            key={t.id}
            href="#fiche"
            className={`group flex flex-col gap-6 md:gap-10 p-4 md:p-6 hover:bg-white/60 transition-colors ${i % 3 !== 2 ? 'border-r' : ''} ${i < 3 ? 'border-b md:border-b-0' : ''} md:border-r`}
            style={{ borderColor: '#bdbcb7' }}
          >
            <Icon id={t.id} />
            <span>
              <span className="block text-[17px] md:text-[19px] font-light">{t.label}</span>
              <span className="block text-[11px] md:text-[12px] text-[#6b6a66]" style={{ fontFamily: MONO }}>{t.note}</span>
            </span>
          </a>
        ))}
      </section>

      {/* présentation */}
      <section className="grid md:grid-cols-12 gap-8 px-5 md:px-10 pt-14 md:pt-20 pb-12">
        <div className="md:col-span-7">
          <p className="text-[12px] text-[#6b6a66]" style={{ fontFamily: MONO }}>kidonne · échange de cadeaux en ligne</p>
          <h1 className="mt-4 text-[42px] leading-[1.02] md:text-[76px] font-light tracking-[-0.035em]">
            le tirage au sort pour ton échange de cadeaux.
          </h1>
        </div>
        <div className="md:col-span-5 md:pt-10 flex flex-col justify-end">
          <p className="text-[18px] md:text-[20px] font-light leading-[1.45] max-w-[34ch]">
            tu crées l’échange, tu partages un code, chacun remplit son profil. au tirage,
            chaque personne voit seulement le nom qu’elle a pigé.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-[14px]" style={{ fontFamily: MONO }}>
            <Link to="/login?mode=signup" className="px-5 py-3 text-white hover:opacity-85" style={{ background: INK }}>créer un échange</Link>
            <Link to="/game/join" className="px-5 py-3 border hover:bg-white/60" style={{ borderColor: INK }}>entrer un code</Link>
          </div>
        </div>
      </section>

      {/* captures, comme des photos de produit */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-px border-y" style={{ background: '#bdbcb7', borderColor: '#bdbcb7' }}>
        {SHOTS.map((s) => (
          <figure key={s.n} className="flex flex-col" style={{ background: '#f4f3f0' }}>
            <div className="px-6 md:px-10 pt-8 md:pt-12 pb-4 flex justify-center">
              <img
                src={s.src}
                alt={s.label}
                loading="lazy"
                className="w-full max-w-[220px] rounded-[18px]"
                style={{ boxShadow: '0 1px 0 #d6d5d0, 0 24px 40px -28px rgba(0,0,0,.45)' }}
              />
            </div>
            <figcaption className="flex justify-between px-4 md:px-5 py-3 text-[12px] text-[#6b6a66]" style={{ fontFamily: MONO }}>
              <span>{s.n}</span>
              <span>{s.label}</span>
            </figcaption>
          </figure>
        ))}
      </section>

      {/* fiche technique */}
      <section id="fiche" className="grid md:grid-cols-12 gap-8 px-5 md:px-10 py-16 md:py-24">
        <div className="md:col-span-4">
          <h2 className="text-[34px] md:text-[44px] font-light tracking-[-0.03em] leading-none">fiche technique</h2>
          <p className="mt-4 text-[13px] text-[#6b6a66] max-w-[28ch]" style={{ fontFamily: MONO }}>
            ce que l’app fait aujourd’hui. rien d’autre.
          </p>
        </div>
        <dl className="md:col-span-8 border-t" style={{ borderColor: INK }}>
          {SPECS.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[120px_1fr] md:grid-cols-[200px_1fr] gap-4 py-3 border-b" style={{ borderColor: '#bdbcb7' }}>
              <dt className="text-[12px] md:text-[13px] pt-[3px] text-[#6b6a66]" style={{ fontFamily: MONO }}>{k}</dt>
              <dd className="text-[16px] md:text-[18px] font-light">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="flex flex-wrap justify-between gap-4 px-5 md:px-10 py-6 border-t text-[12px] text-[#6b6a66]" style={{ fontFamily: MONO, borderColor: '#bdbcb7' }}>
        <span>kidonne · fait au québec</span>
        <span className="flex gap-5">
          <Link to="/terms" className="hover:text-black">conditions</Link>
          <Link to="/privacy" className="hover:text-black">confidentialité</Link>
          <Link to="/en" className="hover:text-black">english</Link>
        </span>
      </footer>
    </div>
  );
}
