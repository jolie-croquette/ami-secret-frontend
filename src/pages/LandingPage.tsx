import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/context/AuthContext';
import { PaperSlip, Tuque } from '@/components/visuals/CampVisuals';

/** Un vrai échange, du début à la fin : c'est plus clair qu'un « comment ça marche ». */
const TIMELINE = [
  { date: '2 février', text: 'Tu crées la partie « Saint-Valentin au bureau » et tu envoies le lien à l’équipe.' },
  { date: '4 février', text: 'Tout le monde a rempli ce qu’il aime et ce qu’il évite. Tu notes que Julie et Marc ne doivent pas se piger.' },
  { date: '6 février', text: 'Tu lances le tirage. Chacun reçoit une notification et découvre son nom en ouvrant la partie.' },
  { date: '14 février', text: 'Un rappel le jour prévu, puis l’échange au dîner d’équipe. Les photos des cadeaux restent dans la partie.' },
];

const OCCASIONS = ['Noël', 'une fête', 'la Saint-Valentin', 'un party de bureau', 'un camp d’été', 'une gang qui s’échange des cadeaux toute l’année'];

const FORMULES = [
  { name: 'Un échange, une fois', rythme: 'Un cadeau chacun, le jour que tu choisis', note: 'Noël en famille, une fête, la Saint-Valentin, un party de bureau.' },
  { name: 'Plusieurs semaines', rythme: 'Un petit cadeau par semaine, autant de semaines que tu veux', note: 'Pensé pour les camps d’été et les équipes de moniteurs.' },
  { name: 'Groupe permanent', rythme: 'Un nouveau tirage chaque mois', note: 'Avec une petite mission différente à chaque mois.' },
  { name: 'Ta formule', rythme: 'Tu règles la durée, les rappels et le rythme', note: 'Pour tout ce qui ne rentre pas dans les autres.' },
];

const FEATURES = [
  { title: 'Le tirage suit tes règles', text: 'Les couples et les colocs ne se pigent pas, et personne ne retombe sur la même personne que la dernière fois.' },
  { title: 'Chacun écrit ce qu’il veut', text: 'Ce qu’on aime, ce qu’on évite, les allergies et une liste de souhaits avec des liens.' },
  { title: 'Des indices sans se trahir', text: 'Tu écris à la personne que tu gâtes, elle te répond, et ton nom n’apparaît jamais.' },
  { title: 'Les rappels se font tout seuls', text: 'Le tirage, les nouveaux messages et le jour de remise des cadeaux, directement sur le téléphone.' },
];

const SCREENSHOTS = [
  { src: '/screenshots/app-dashboard.png', alt: 'La liste de tes parties en cours', caption: 'Toutes tes parties au même endroit.' },
  { src: '/screenshots/app-lobby.png', alt: 'La personne que tu gâtes et ses goûts', caption: 'Le nom que tu as pigé, avec ses goûts.' },
  { src: '/screenshots/app-chat.png', alt: 'Messages anonymes entre participants', caption: 'Les indices, sans dire qui tu es.' },
];

export default function LandingPage() {
  const auth = useContext(AuthContext);
  const user = auth?.user;

  const primaryCta = user
    ? { to: '/dashboard', label: 'Ouvrir mes parties' }
    : { to: '/login?mode=signup', label: 'Créer un échange' };

  return (
    <div className="bg-camp-cream text-camp-ink">
      {/* ── Ouverture ────────────────────────────────────────── */}
      <section className="border-b border-camp-ink/10 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pb-24 lg:pt-20">
          <div>
            <h1 className="wide max-w-[13ch] text-[44px] leading-[0.98] sm:text-[64px] lg:text-[76px]">
              Fini les petits papiers dans la tuque.
            </h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-camp-bark sm:text-[18px]">
              Ami Secret fait le tirage de ton échange de cadeaux, peu importe l’occasion, garde chaque nom secret et envoie les
              rappels jusqu’au jour J. Gratuit, sans pub, en français.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to={primaryCta.to} className="btn-ember px-6 py-4 text-[16px]">
                {primaryCta.label}
              </Link>
              <Link to="/game/join" className="btn-ghost px-6 py-4 text-[16px]">
                J’ai reçu un code
              </Link>
            </div>
          </div>

          <div className="relative mx-auto h-[400px] w-full max-w-[440px] sm:h-[440px]" aria-hidden>
            <Tuque className="absolute bottom-0 left-1/2 w-[300px] -translate-x-1/2 sm:w-[340px]" />
            <PaperSlip className="absolute left-1/2 top-0 -translate-x-1/2 rotate-[-5deg]" />
          </div>
        </div>
      </section>

      {/* ── Un mois de décembre ──────────────────────────────── */}
      <section className="px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="dec-title">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="dec-title" className="text-[32px] leading-[1.05] sm:text-[42px]">
              Un échange de cadeaux, de l’invitation au jour J.
            </h2>
            <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-camp-bark">
              Ça marche pour {OCCASIONS.slice(0, -1).join(', ')} ou {OCCASIONS[OCCASIONS.length - 1]}.
            </p>
          </div>
          <ol className="divide-y divide-camp-ink/10 border-y border-camp-ink/10">
            {TIMELINE.map((t) => (
              <li key={t.date} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                <span className="font-semibold text-camp-ember-dark">{t.date}</span>
                <span className="text-[16px] leading-relaxed">{t.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── L’app, pour vrai ─────────────────────────────────── */}
      <section className="bg-camp-ink px-5 py-16 text-white sm:px-8 sm:py-24" aria-labelledby="tour-title">
        <div className="mx-auto max-w-6xl">
          <h2 id="tour-title" className="max-w-xl text-[32px] leading-[1.05] sm:text-[42px]">
            Ça marche sur n’importe quel téléphone, sans rien télécharger.
          </h2>
          <div className="scrollbar-none -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0">
            {SCREENSHOTS.map(({ src, alt, caption }) => (
              <figure key={src} className="w-[72%] shrink-0 snap-center sm:w-auto">
                <div className="overflow-hidden rounded-[26px] border-[6px] border-[#2b2e34] bg-[#2b2e34]">
                  <img src={src} alt={alt} loading="lazy" className="block aspect-[390/760] w-full rounded-[20px] object-cover object-top" />
                </div>
                <figcaption className="mt-3 text-[15px] text-white/75">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Formules ─────────────────────────────────────────── */}
      <section className="px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="formules-title">
        <div className="mx-auto max-w-6xl">
          <h2 id="formules-title" className="max-w-xl text-[32px] leading-[1.05] sm:text-[42px]">
            Une formule prête, ou la tienne.
          </h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-camp-bark">
            Toutes les formules sont gratuites. Le budget des cadeaux, c’est ta gang qui le décide.
          </p>
          <div className="mt-10 overflow-hidden rounded-lg border border-camp-ink/15 bg-white">
            <table className="w-full text-left text-[15px]">
              <thead className="hidden bg-camp-sand/60 text-[14px] text-camp-bark sm:table-header-group">
                <tr>
                  <th className="px-5 py-3 font-semibold">Formule</th>
                  <th className="px-5 py-3 font-semibold">Comment ça se passe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-camp-ink/10">
                {FORMULES.map((f) => (
                  <tr key={f.name} className="block px-5 py-4 sm:table-row sm:p-0">
                    <td className="block sm:table-cell sm:w-[42%] sm:px-5 sm:py-4">
                      <span className="block font-semibold">{f.name}</span>
                      <span className="block text-[14px] text-camp-bark">{f.note}</span>
                    </td>
                    <td className="mt-1 block text-[14.5px] sm:table-cell sm:px-5 sm:py-4 sm:text-[15px]">{f.rythme}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Ce qui est inclus ────────────────────────────────── */}
      <section className="border-t border-camp-ink/10 bg-white px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="inclus-title">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 id="inclus-title" className="text-[32px] leading-[1.05] sm:text-[42px]">
            Ce que le chapeau ne faisait pas.
          </h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title}>
                <dt className="text-[17px] font-semibold">{f.title}</dt>
                <dd className="mt-1.5 text-[15.5px] leading-relaxed text-camp-bark">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mx-auto mt-14 max-w-6xl border-t border-camp-ink/10 pt-6 text-[14.5px] text-camp-bark">
          On ne vend pas tes renseignements personnels. Tu peux demander leur suppression en tout temps,
          comme le prévoit la Loi 25.
        </p>
      </section>

      {/* ── Dernier appel ────────────────────────────────────── */}
      <section className="bg-camp-ember px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="wide max-w-[16ch] text-[36px] leading-[1] sm:text-[52px]">
            Ta gang est prête pour le tirage?
          </h2>
          <Link to={primaryCta.to} className="btn bg-white px-6 py-4 text-[16px] text-camp-ink hover:bg-camp-cream">
            {primaryCta.label}
          </Link>
        </div>
      </section>
    </div>
  );
}
