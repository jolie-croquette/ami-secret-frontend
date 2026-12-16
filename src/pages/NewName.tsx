import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Gift } from 'lucide-react';

/** Page publique qui explique le passage d'Ami Secret à Kidonne. */
export default function NewName() {
  return (
    <div className="min-h-screen bg-camp-cream bg-topo px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-camp-pine hover:text-camp-pine-dark"
        >
          <ArrowLeft className="h-4 w-4" /> Retour
        </Link>

        <article className="card-sign p-7 sm:p-10" data-testid="new-name-page">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-camp-ember/15 text-camp-ember">
              <Gift className="h-5 w-5" />
            </span>
            <h1 className="font-display text-3xl font-semibold text-camp-ink">
              Ami Secret s’appelle maintenant Kidonne
            </h1>
          </div>

          <p className="mb-8 text-[15.5px] leading-relaxed text-camp-ink">
            On a changé de nom et de look, mais c’est encore nous autres. Même équipe, même site,
            même compte. Si tu jouais déjà sur Ami Secret, t’as rien à faire : tout est encore là.
          </p>

          <section className="mb-8">
            <h2 className="mb-3 font-display text-lg font-bold text-camp-pine-dark">Ce qui change</h2>
            <ul className="space-y-2.5">
              {CHANGES.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[15px] text-camp-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-camp-ember" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 font-display text-lg font-bold text-camp-pine-dark">Ce qui change pas</h2>
            <ul className="space-y-2.5">
              {SAME.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[15px] text-camp-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-camp-pine" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-bold text-camp-pine-dark">Pourquoi un nouveau nom?</h2>
            <p className="text-[15px] leading-relaxed text-camp-ink">
              « Ami secret », c’est juste une sorte d’échange. Les gens s’en servent aussi pour la
              Saint-Valentin au bureau, les fêtes de famille, les camps et les groupes qui pigent
              chaque mois. Kidonne, ça marche pour toutes les occasions.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}

const CHANGES = [
  'Le nom : Kidonne, au lieu d’Ami Secret.',
  'Le look au complet, plus clair et plus facile à lire sur ton téléphone.',
  'Une photo de profil, si tu veux. Elle reste toujours cachée dans les messages anonymes.',
  'Une liste de cadeaux avec des liens et des précisions, comme la taille ou la couleur.',
  'Créer une partie, c’est plus simple. Toutes les règles du tirage sont encore là.',
];

const SAME = [
  'Les mêmes personnes, au Québec.',
  'La même adresse : amisecret.xyz.',
  'Ton compte, ton mot de passe, tes parties et tes messages.',
  'C’est toujours gratuit.',
];
