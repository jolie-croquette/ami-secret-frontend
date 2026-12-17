import { useState } from 'react';
import { Link } from 'react-router-dom';
import { createHref, useGoogleFont, useThemeColor } from './shared';

/**
 * Direction A, « L'invitation ».
 * La page d'accueil EST l'outil : on commence à créer l'échange dès l'ouverture.
 * L'occasion choisie change la couleur pleine de la page et le dessin à la craie.
 */

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap';
const FONT = '"Bricolage Grotesque", system-ui, sans-serif';

type OccasionKey = 'noel-famille' | 'party-bureau' | 'camp-7-semaines' | 'groupe-mensuel';

const OCCASIONS: Array<{ key: OccasionKey; label: string; bg: string; ink: string; placeholder: string }> = [
  { key: 'noel-famille', label: 'Noël en famille', bg: '#1e4b3a', ink: '#fbf6ea', placeholder: 'Noël 2026' },
  { key: 'party-bureau', label: 'Party de bureau', bg: '#f2602b', ink: '#fff8f2', placeholder: 'Party de l’équipe' },
  { key: 'camp-7-semaines', label: 'Camp d’été', bg: '#2448c9', ink: '#f3f6ff', placeholder: 'Moniteurs été 2027' },
  { key: 'groupe-mensuel', label: 'Chaque mois', bg: '#5b2a86', ink: '#fbf5ff', placeholder: 'La gang du jeudi' },
];

/** Filtre « craie » : un contour légèrement irrégulier, comme dessiné à la main. */
function Chalk({ id }: { id: string }) {
  return (
    <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="wobble" />
      <feDisplacementMap in="SourceGraphic" in2="wobble" scale="7" result="moved" />
      <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="9" result="grain" />
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.6 1.25" result="holes" />
      <feComposite in="moved" in2="holes" operator="in" />
    </filter>
  );
}

function Doodle({ which, color }: { which: OccasionKey; color: string }) {
  const common = { fill: 'none', stroke: color, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden>
      <defs><Chalk id="chalk" /></defs>
      <g filter="url(#chalk)" {...common}>
        {which === 'noel-famille' && (
          <>
            <path d="M200 52 L208 72 L230 73 L213 86 L219 107 L200 95 L181 107 L187 86 L170 73 L192 72 Z" />
            <path d="M200 118 L142 192 L168 190 L118 262 L150 260 L92 330 L308 330 L250 260 L282 262 L232 190 L258 192 Z" />
            <path d="M184 330 L184 366 L216 366 L216 330" />
            <path d="M150 210 Q200 236 250 206" />
            <path d="M128 282 Q200 312 274 278" />
            <circle cx="170" cy="222" r="6" /><circle cx="226" cy="219" r="6" />
            <circle cx="150" cy="292" r="6" /><circle cx="204" cy="300" r="6" /><circle cx="256" cy="290" r="6" />
          </>
        )}
        {which === 'party-bureau' && (
          <>
            <path d="M110 170 L118 330 Q120 352 144 352 L236 352 Q260 352 262 330 L270 170 Z" />
            <path d="M270 202 Q332 198 328 250 Q324 296 264 292" />
            <path d="M70 366 Q190 382 330 364" />
            <path d="M150 140 Q132 116 150 92 Q168 68 150 44" />
            <path d="M196 140 Q178 112 196 86 Q214 60 196 34" />
            <path d="M242 140 Q224 116 242 92 Q260 68 242 44" />
            <path d="M150 240 L230 240" /><path d="M160 270 L220 270" />
          </>
        )}
        {which === 'camp-7-semaines' && (
          <>
            <path d="M60 300 L180 96 L300 300 Z" />
            <path d="M180 96 L180 300" />
            <path d="M152 300 L180 238 L208 300" />
            <path d="M30 330 L370 330" />
            <path d="M270 352 L350 314" /><path d="M270 314 L350 352" />
            <path d="M310 312 Q284 286 300 256 Q306 276 318 270 Q312 246 330 226 Q332 258 344 268 Q352 292 326 312" />
            <path d="M300 60 L300 84" /><path d="M288 72 L312 72" />
            <path d="M70 70 L70 86" /><path d="M62 78 L78 78" />
          </>
        )}
        {which === 'groupe-mensuel' && (
          <>
            <rect x="70" y="92" width="260" height="250" rx="14" />
            <path d="M70 150 L330 150" />
            <path d="M130 72 L130 112" /><path d="M270 72 L270 112" />
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3, 4].map((c) => (
                <path key={`${r}-${c}`} d={`M${104 + c * 48} ${186 + r * 42} l6 0`} />
              )),
            )}
            <ellipse cx="203" cy="270" rx="30" ry="22" transform="rotate(-8 203 270)" />
          </>
        )}
      </g>
    </svg>
  );
}

export default function DirectionA() {
  useGoogleFont(FONT_HREF);
  const [occ, setOcc] = useState<OccasionKey>('noel-famille');
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [budget, setBudget] = useState('');
  const current = OCCASIONS.find((o) => o.key === occ) ?? OCCASIONS[0];
  useThemeColor(current.bg);

  const title = name.trim() || current.placeholder;
  const dateLabel = date
    ? new Date(`${date}T12:00:00`).toLocaleDateString('fr-CA', { weekday: 'long', day: 'numeric', month: 'long' })
    : 'Date à choisir';

  return (
    <div style={{ fontFamily: FONT, background: current.bg, color: current.ink, transition: 'background-color .45s ease' }} className="design-root min-h-screen">
      {/* barre */}
      <header className="flex items-center justify-between px-5 md:px-12 py-5">
        <span className="text-[26px] font-extrabold tracking-[-0.03em]">kidonne</span>
        <nav className="flex items-center gap-2 md:gap-3 text-[15px] font-semibold">
          <Link to="/game/join" className="px-4 py-2 rounded-full hover:bg-white/10">J’ai un code</Link>
          <Link to="/login" className="px-4 py-2 rounded-full border-2" style={{ borderColor: current.ink }}>Se connecter</Link>
        </nav>
      </header>

      {/* l'outil */}
      <section className="relative grid md:grid-cols-[1.25fr_1fr] gap-6 md:gap-10 px-5 md:px-12 pt-6 md:pt-10 pb-16 md:pb-24 items-center">
        <div className="relative z-10">
          <p className="text-[15px] font-semibold opacity-80">Échange de cadeaux, tirage au sort en ligne</p>

          <label className="block mt-3">
            <span className="sr-only">Nom de ton échange</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={current.placeholder}
              maxLength={40}
              className="w-full bg-transparent outline-none font-extrabold tracking-[-0.045em] leading-[0.95] text-[54px] md:text-[104px] placeholder:opacity-60"
              style={{ color: current.ink, caretColor: current.ink }}
            />
          </label>
          <p className="mt-1 text-[15px] opacity-70">Clique sur le titre pour nommer ton échange.</p>

          <div className="mt-8 flex flex-wrap gap-2">
            {OCCASIONS.map((o) => {
              const on = o.key === occ;
              return (
                <button
                  key={o.key}
                  type="button"
                  onClick={() => setOcc(o.key)}
                  className="rounded-full px-4 py-2 text-[15px] font-semibold border-2 transition-colors"
                  style={on ? { background: current.ink, color: current.bg, borderColor: current.ink } : { borderColor: `${current.ink}66` }}
                >
                  {o.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 max-w-xl">
            <label className="block">
              <span className="text-[13px] font-semibold opacity-70">Date de l’échange</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full bg-white/10 rounded-2xl px-4 py-3 text-lg font-semibold outline-none focus:bg-white/20"
                style={{ color: current.ink, colorScheme: 'dark' }}
              />
            </label>
            <label className="block">
              <span className="text-[13px] font-semibold opacity-70">Budget suggéré</span>
              <div className="mt-1 flex items-center bg-white/10 rounded-2xl px-4 focus-within:bg-white/20">
                <input
                  inputMode="numeric"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
                  placeholder="25"
                  className="w-full bg-transparent py-3 text-lg font-semibold outline-none placeholder:opacity-40"
                  style={{ color: current.ink }}
                />
                <span className="text-lg font-semibold opacity-70">$</span>
              </div>
            </label>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to={createHref(occ)}
              className="rounded-full px-8 py-4 text-xl font-extrabold tracking-tight shadow-[0_6px_0_rgba(0,0,0,.25)] active:translate-y-[3px] active:shadow-[0_3px_0_rgba(0,0,0,.25)]"
              style={{ background: current.ink, color: current.bg }}
            >
              Créer l’échange
            </Link>
            <span className="text-[15px] opacity-75 max-w-[30ch]">Gratuit. Tu crées ton compte à l’étape suivante.</span>
          </div>
        </div>

        <div className="order-first md:order-none mx-auto w-[200px] h-[200px] md:w-full md:h-auto md:aspect-square max-w-[520px]">
          <Doodle which={occ} color={current.ink} />
        </div>
      </section>

      {/* ce que tu partages */}
      <section className="bg-[#fbf8f2] text-[#1b1b1b] rounded-t-[36px] px-5 md:px-12 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center max-w-6xl mx-auto">
          <div>
            <h2 className="text-[38px] md:text-[60px] font-extrabold tracking-[-0.04em] leading-[1]">
              Tu partages un lien. Tes invités entrent avec leur prénom.
            </h2>
            <p className="mt-5 text-lg md:text-xl leading-relaxed text-[#444] max-w-[42ch]">
              Pas besoin que tout le monde se crée un compte. Chacun remplit ce qu’il aime, ce qu’il évite
              et sa liste de souhaits. Quand tout le monde est là, tu lances le tirage.
            </p>
          </div>

          {/* aperçu qui suit ce que la personne a tapé plus haut */}
          <div className="rounded-[28px] p-7 md:p-9 shadow-[0_30px_60px_-30px_rgba(0,0,0,.45)]" style={{ background: current.bg, color: current.ink, transition: 'background-color .45s ease' }}>
            <p className="text-[13px] font-semibold opacity-70">Aperçu de ton échange</p>
            <p className="mt-2 text-[40px] md:text-[48px] font-extrabold tracking-[-0.04em] leading-[1] break-words">{title}</p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-[15px]">
              <div className="rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,.12)' }}>
                <div className="opacity-70">Quand</div>
                <div className="font-semibold first-letter:uppercase">{dateLabel}</div>
              </div>
              <div className="rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,.12)' }}>
                <div className="opacity-70">Budget</div>
                <div className="font-semibold">{budget ? `${budget} $` : 'À décider'}</div>
              </div>
            </div>
            <div className="mt-3 rounded-2xl px-4 py-3 flex items-center justify-between" style={{ background: current.ink, color: current.bg }}>
              <span className="font-semibold">Code pour entrer</span>
              <span className="font-extrabold tracking-[0.2em]">• • • • • •</span>
            </div>
          </div>
        </div>
      </section>

      {/* ce qui vient avec */}
      <section className="bg-[#fbf8f2] text-[#1b1b1b] px-5 md:px-12 pb-20 md:pb-28">
        <div className="max-w-6xl mx-auto border-t-2 border-[#1b1b1b] pt-10">
          <h2 className="text-[28px] md:text-[36px] font-extrabold tracking-[-0.03em]">Ce qui vient avec, sans rien payer</h2>
          <ul className="mt-8 grid md:grid-cols-3 gap-x-12 gap-y-6 text-lg leading-snug">
            <li><b>Exclusions.</b> Les couples ou les colocs ne se pigent pas.</li>
            <li><b>Pas de répétition.</b> On évite de redonner la même personne que la dernière fois.</li>
            <li><b>Listes de souhaits.</b> Avec des liens, la taille, les allergies.</li>
            <li><b>Messages anonymes.</b> Tu écris à ta personne sans que ton nom apparaisse.</li>
            <li><b>Rappels.</b> Le tirage, les messages et le jour de l’échange, sur le téléphone.</li>
            <li><b>Billets QR.</b> Pour un camp, jusqu’à 120 prénoms sans courriel.</li>
          </ul>
        </div>
      </section>

      <footer className="px-5 md:px-12 py-10 flex flex-wrap items-center justify-between gap-4 text-[15px] font-semibold">
        <span className="text-[22px] font-extrabold tracking-[-0.03em]">kidonne</span>
        <div className="flex gap-6 opacity-80">
          <Link to="/terms">Conditions</Link>
          <Link to="/privacy">Confidentialité</Link>
          <Link to="/en">English</Link>
        </div>
      </footer>
    </div>
  );
}
