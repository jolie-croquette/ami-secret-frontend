import { useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FORMULES, createHref, drawPairs, useThemeColor } from './shared';

/**
 * Direction B, « Les papiers ».
 * Noir et blanc, une seule police (Helvetica), le produit (les petits papiers)
 * comme seule image. Titres qui disent quoi faire. La FAQ est du vrai contenu.
 */

const HELV = '"Helvetica Neue", Helvetica, Arial, sans-serif';

function Slip({ children, rotate, style, small }: { children: ReactNode; rotate: number; style?: CSSProperties; small?: boolean }) {
  return (
    <div
      className={`absolute select-none bg-white text-black ${small ? 'px-4 py-3 text-base' : 'px-5 py-4 text-xl md:text-2xl'} font-bold leading-tight`}
      style={{
        transform: `rotate(${rotate}deg)`,
        boxShadow: '0 1px 0 rgba(0,0,0,.08), 0 18px 30px -12px rgba(0,0,0,.55)',
        // le pli du papier
        backgroundImage: 'linear-gradient(90deg, #fff 0 49.6%, #ececec 50%, #fff 50.4%)',
        letterSpacing: '-0.01em',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const FAQ: Array<[string, string]> = [
  ['Est-ce que c’est gratuit?', 'Oui. Il n’y a pas de version payante et pas de pub. Le budget des cadeaux, c’est votre groupe qui le décide.'],
  ['Est-ce que tout le monde a besoin d’un compte?', 'Non. La personne qui organise se crée un compte. Les autres peuvent entrer avec un code et leur prénom.'],
  ['Comment on empêche deux personnes de se piger?', 'Dans les règles du tirage, tu ajoutes des exclusions : un couple, des colocs, un frère et une sœur. Le tirage en tient compte.'],
  ['Et si on refait le tirage l’an prochain?', 'Kidonne évite de redonner la même personne que la dernière fois.'],
  ['Comment chacun sait quoi acheter?', 'Chaque personne remplit ce qu’elle aime, ce qu’elle évite, ses allergies et une liste de souhaits avec des liens.'],
  ['On peut se parler sans se trahir?', 'Oui. Tu écris à la personne que tu as pigée, elle te répond, et ton nom n’apparaît jamais.'],
  ['Et les enfants d’un camp qui n’ont pas de courriel?', 'Tu imprimes des billets avec un code QR. Jusqu’à 120 prénoms à la fois.'],
  ['Ça marche en anglais?', 'Oui. Chaque personne choisit sa langue, français ou anglais.'],
  ['Il faut télécharger une app?', 'Non. Ça s’ouvre dans le navigateur. Tu peux l’ajouter à ton écran d’accueil pour recevoir les rappels.'],
  ['Qu’est-ce que vous faites avec mes renseignements?', 'On ne les vend pas. Tu peux demander leur suppression en tout temps, comme le prévoit la Loi 25.'],
];

export default function DirectionB() {
  useThemeColor('#000000');
  const [names, setNames] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [pairs, setPairs] = useState<Array<[string, string]> | null>(null);

  const add = (e: FormEvent) => {
    e.preventDefault();
    const n = draft.trim();
    if (!n || names.includes(n) || names.length >= 8) return;
    setNames([...names, n]);
    setDraft('');
    setPairs(null);
  };

  return (
    <div style={{ fontFamily: HELV, background: '#000', color: '#fff' }} className="design-root min-h-screen overflow-x-hidden">
      {/* barre */}
      <header className="flex items-center justify-between px-5 md:px-10 py-5 text-[15px] font-bold">
        <span className="text-2xl tracking-tight">Kidonne.</span>
        <nav className="flex items-center gap-5 md:gap-8">
          <a href="#pige" className="hidden md:inline hover:underline">Essaie la pige</a>
          <a href="#formules" className="hidden md:inline hover:underline">Formules</a>
          <a href="#questions" className="hidden md:inline hover:underline">Questions</a>
          <Link to="/login" className="hover:underline">Se connecter</Link>
        </nav>
      </header>

      {/* ouverture : les papiers */}
      <section className="relative px-5 md:px-10 pt-10 md:pt-16 pb-24 md:pb-32 md:min-h-[680px]">
        <h1 className="text-[56px] leading-[0.95] md:text-[120px] font-bold tracking-[-0.04em] max-w-[7ch]">
          Pige des noms.
        </h1>
        <p className="mt-6 text-xl md:text-2xl max-w-[30ch] leading-snug">
          Le tirage de ton échange de cadeaux, fait en ligne. Gratuit, en français.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/login?mode=signup" className="bg-white text-black px-6 py-4 text-lg font-bold hover:bg-neutral-200">
            Crée ton échange
          </Link>
          <Link to="/game/join" className="border-2 border-white px-6 py-[14px] text-lg font-bold hover:bg-white hover:text-black">
            J’ai un code
          </Link>
        </div>

        {/* les papiers éparpillés */}
        <div className="relative mt-16 h-[360px] md:absolute md:right-8 md:top-24 md:mt-0 md:h-[540px] md:w-[46%]" aria-hidden>
          <Slip rotate={-7} style={{ left: '4%', top: '6%' }}>Exclusions pour<br />les couples.</Slip>
          <Slip rotate={5} style={{ left: '48%', top: '0%' }}>Liste de souhaits,<br />avec les liens.</Slip>
          <Slip rotate={-2} style={{ left: '18%', top: '36%' }}>Pas de compte pour<br />les invités.</Slip>
          <Slip rotate={9} style={{ left: '60%', top: '40%' }}>Allergies notées.</Slip>
          <Slip rotate={-11} style={{ left: '0%', top: '68%' }}>Messages sans<br />ton nom.</Slip>
          <Slip rotate={3} style={{ left: '42%', top: '74%' }}>Rappels avant<br />le jour J.</Slip>
        </div>
      </section>

      {/* démo */}
      <section id="pige" className="bg-white text-black px-5 md:px-10 py-20 md:py-28">
        <h2 className="text-[44px] md:text-[80px] font-bold tracking-[-0.03em] leading-none">Essaie la pige.</h2>
        <p className="mt-5 text-lg md:text-xl max-w-[46ch]">
          Écris entre 3 et 8 prénoms. Personne ne se pige soi-même. Ici, tu vois tout le résultat;
          dans un vrai échange, chacun voit seulement le nom qu’il a pigé.
        </p>

        <form onSubmit={add} className="mt-10 flex flex-wrap gap-3 max-w-2xl">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Un prénom"
            maxLength={24}
            className="flex-1 min-w-[200px] border-2 border-black px-4 py-4 text-xl font-bold outline-none focus:bg-neutral-100"
          />
          <button type="submit" className="bg-black text-white px-6 py-4 text-lg font-bold disabled:opacity-30" disabled={names.length >= 8}>
            Ajouter
          </button>
        </form>

        <div className="mt-6 flex flex-wrap gap-2 min-h-[48px]">
          {names.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => { setNames(names.filter((x) => x !== n)); setPairs(null); }}
              className="border-2 border-black px-3 py-2 text-lg font-bold hover:line-through"
              title="Retirer"
            >
              {n}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={names.length < 3}
          onClick={() => setPairs(drawPairs(names))}
          className="mt-8 bg-black text-white px-8 py-5 text-2xl font-bold disabled:opacity-25"
        >
          {pairs ? 'Repiger' : 'Piger'}
        </button>

        {pairs && (
          <ul className="mt-12 grid gap-4 md:grid-cols-2 max-w-4xl">
            {pairs.map(([giver, receiver], i) => (
              <li
                key={giver}
                className="bg-white border border-neutral-300 px-5 py-4 text-xl md:text-2xl"
                style={{ transform: `rotate(${(i % 2 ? 1 : -1) * (0.6 + (i % 3) * 0.5)}deg)`, boxShadow: '0 10px 24px -14px rgba(0,0,0,.5)' }}
              >
                <span className="text-neutral-500">{giver} pige</span> <b>{receiver}.</b>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* formules */}
      <section id="formules" className="px-5 md:px-10 py-20 md:py-28">
        <h2 className="text-[44px] md:text-[80px] font-bold tracking-[-0.03em] leading-none">Crée ton échange.</h2>
        <p className="mt-5 text-lg md:text-xl max-w-[44ch]">Choisis une formule. Tu peux tout changer après.</p>
        <ul className="mt-12 border-t border-white/30">
          {FORMULES.map((f) => (
            <li key={f.key} className="border-b border-white/30">
              <Link to={createHref(f.key)} className="group flex flex-col md:flex-row md:items-baseline gap-1 md:gap-10 py-6 md:py-7">
                <span className="text-3xl md:text-5xl font-bold tracking-tight md:w-[44%] group-hover:underline">{f.name}</span>
                <span className="text-lg md:text-xl text-white/70 flex-1">{f.how}</span>
                <span className="hidden md:inline text-4xl font-bold group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* questions */}
      <section id="questions" className="bg-white text-black px-5 md:px-10 py-20 md:py-28">
        <h2 className="text-[44px] md:text-[80px] font-bold tracking-[-0.03em] leading-none">Tes questions.</h2>
        <div className="mt-12 grid md:grid-cols-2 gap-x-16 gap-y-10 max-w-6xl">
          {FAQ.map(([q, a]) => (
            <div key={q}>
              <h3 className="text-xl md:text-2xl font-bold leading-tight">{q}</h3>
              <p className="mt-2 text-lg leading-snug text-neutral-700">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* fin */}
      <footer className="px-5 md:px-10 pt-20 pb-10">
        <Link to="/login?mode=signup" className="block text-[64px] md:text-[160px] font-bold tracking-[-0.05em] leading-[0.9] hover:underline">
          Kidonne.
        </Link>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-bold text-white/70">
          <Link to="/terms" className="hover:text-white">Conditions</Link>
          <Link to="/privacy" className="hover:text-white">Confidentialité</Link>
          <Link to="/en" className="hover:text-white">English</Link>
          <span>Fait au Québec.</span>
        </div>
      </footer>
    </div>
  );
}
