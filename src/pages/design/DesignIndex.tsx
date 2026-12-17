import { Link } from 'react-router-dom';

/** Sommaire des trois directions d'accueil à comparer (page de revue temporaire). */
const ITEMS = [
  { to: '/design/a', name: 'A · L’invitation', note: 'La page d’accueil sert déjà à créer l’échange. Inspirée de Partiful.' },
  { to: '/design/b', name: 'B · Les papiers', note: 'Noir et blanc, les petits papiers comme seule image, une pige à essayer. Inspirée de Cards Against Humanity.' },
  { to: '/design/c', name: 'C · La fiche', note: 'Catalogue gris, pictos au trait, fiche technique. Inspirée de Teenage Engineering.' },
];

export default function DesignIndex() {
  return (
    <main className="min-h-screen bg-white text-black px-6 py-12" style={{ fontFamily: 'system-ui, sans-serif' }}>
      <h1 className="text-3xl font-bold">Kidonne : 3 directions d’accueil</h1>
      <ul className="mt-8 space-y-4 max-w-2xl">
        {ITEMS.map((i) => (
          <li key={i.to}>
            <Link to={i.to} className="block border-2 border-black p-5 hover:bg-neutral-100">
              <span className="text-xl font-bold">{i.name}</span>
              <span className="block mt-1 text-neutral-700">{i.note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
