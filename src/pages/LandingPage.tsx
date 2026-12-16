import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Shuffle,
  MessageSquareHeart,
  Camera,
  BellRing,
  Smartphone,
  ListChecks,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { AuthContext } from '@/context/AuthContext';
import { CampScene, ScratchTicket } from '@/components/visuals/CampVisuals';

const AUDIENCES = ['entre amis', 'en famille', 'au bureau', 'à l’école', 'au camp', 'dans ton équipe'];

const STEPS = [
  { title: 'Crée ta partie', text: 'Choisis une formule, donne-lui un nom. Tu obtiens un code à 6 lettres.' },
  { title: 'Invite ta gang', text: 'Colle une liste de courriels ou partage le lien. Chacun remplit ses goûts.' },
  { title: 'Lance le tirage', text: 'Les couples ne se pigent pas, personne ne se pige lui-même. Promis.' },
  { title: 'Gâtez-vous', text: 'Indices anonymes, photos des cadeaux et rappels jusqu’au dévoilement.' },
];

const FORMULES = [
  { name: 'Noël en famille', meta: '1 cadeau · 50 $', text: 'Les couples ne se pigent pas entre eux.' },
  { name: 'Camp 7 semaines', meta: '7 semaines · 5 $', text: 'Un petit cadeau par semaine, tout l’été.' },
  { name: 'Party de bureau', meta: '1 cadeau · 25 $', text: 'Toute l’équipe invitée d’un seul coup.' },
  { name: 'Groupe permanent', meta: 'Chaque mois · 15 $', text: 'Un nouveau tirage et une mission par mois.' },
];

const FEATURES = [
  { icon: Shuffle, title: 'Un tirage qui suit tes règles', text: 'Exclusions pour les couples et les colocs, et personne ne retombe sur la même personne que l’an passé.' },
  { icon: ListChecks, title: 'Goûts et liste de souhaits', text: 'Ce que la personne aime, ce qu’elle évite, ses allergies et ses idées avec liens et prix.' },
  { icon: MessageSquareHeart, title: 'Messages anonymes', text: 'Envoie des indices à la personne que tu gâtes et réponds à celle qui te gâte, sans te trahir.' },
  { icon: Camera, title: 'Photos des cadeaux', text: 'Une surprise reçue ? Une photo, et tout le groupe en profite dans le fil de la partie.' },
  { icon: BellRing, title: 'Rappels automatiques', text: 'Tirage, nouveaux messages et rappel avant chaque échange, directement sur ton téléphone.' },
  { icon: Smartphone, title: 'S’installe comme une app', text: 'Sur l’écran d’accueil, sur iPhone comme sur Android, sans passer par un magasin d’apps.' },
];

const SCREENSHOTS = [
  { src: '/screenshots/app-dashboard.png', alt: 'Tes parties en cours', caption: 'Tes parties' },
  { src: '/screenshots/app-lobby.png', alt: 'La personne que tu gâtes et ses goûts', caption: 'Ton ami secret' },
  { src: '/screenshots/app-chat.png', alt: 'Messages anonymes entre participants', caption: 'Les indices' },
  { src: '/screenshots/app-profil.png', alt: 'Ton profil et ta liste de souhaits', caption: 'Ton profil' },
];

const rise = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
};

export default function LandingPage() {
  const auth = useContext(AuthContext);
  const user = auth?.user;

  const primaryCta = user
    ? { to: '/dashboard', label: 'Ouvrir mes parties' }
    : { to: '/login?mode=signup', label: 'Créer mon échange' };

  return (
    <div className="relative overflow-hidden">
      {/* ── Héros : veillée ──────────────────────────────────── */}
      <section className="relative overflow-hidden bg-camp-night bg-stars text-camp-cream">
        <div className="mx-auto grid max-w-screen-xl items-center gap-14 px-5 pb-36 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pb-44 lg:pt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow !text-camp-sun">Échange de cadeaux anonyme · Gratuit</p>
            <h1 className="mt-6 font-display text-[46px] font-medium leading-[0.98] tracking-[-0.03em] sm:text-[64px] lg:text-[78px]">
              Pige des noms.
              <br />
              Garde le <em className="font-soft text-camp-sun">secret.</em>
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-camp-cream/75">
              Ami Secret fait le tirage, garde le mystère et anime ton échange du début à la fin :
              goûts, indices anonymes, photos et rappels. En français, sans pub.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to={primaryCta.to} className="btn-ember !px-6 !py-4 !text-base">
                {primaryCta.label} <ArrowRight className="h-[18px] w-[18px]" />
              </Link>
              {!user && (
                <Link
                  to="/game/join"
                  className="btn border border-camp-cream/20 !px-6 !py-4 !text-base text-camp-cream hover:border-camp-cream/45"
                >
                  J’ai reçu un code
                </Link>
              )}
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-eyebrow text-camp-cream/45">
              Prêt en 2 minutes · Aucune carte demandée
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[340px] lg:mr-10"
          >
            <ScratchTicket className="relative shadow-lift" />
            <div className="absolute -bottom-10 -left-4 z-10 w-[220px] rotate-[7deg] rounded-2xl bg-camp-pine p-4 text-camp-cream/90 shadow-lift ring-1 ring-camp-cream/10 sm:-left-16 sm:w-[240px]">
              <p className="font-mono text-[10px] uppercase tracking-eyebrow text-camp-sun/85">Indice anonyme</p>
              <p className="mt-2 font-display text-[15px] italic leading-snug">« Ton cadeau est vert forêt. Il se boit chaud. »</p>
            </div>
          </motion.div>
        </div>
        <CampScene tone="night" className="pointer-events-none absolute bottom-0 left-0 h-24 w-full sm:h-32" />
      </section>

      {/* ── Pour qui ─────────────────────────────────────────── */}
      <section className="border-b border-camp-ink/10 px-5 py-7 sm:px-6">
        <p className="mx-auto max-w-screen-xl text-center font-display text-[21px] italic leading-relaxed text-camp-bark sm:text-[26px]">
          {AUDIENCES.map((a, i) => (
            <span key={a} className="whitespace-nowrap">
              {a}
              {i < AUDIENCES.length - 1 && <span className="mx-3 font-mono text-sm not-italic text-camp-ember">/</span>}
            </span>
          ))}
        </p>
      </section>

      {/* ── Comment ça marche ────────────────────────────────── */}
      <section className="px-5 py-20 sm:px-6 sm:py-28" aria-labelledby="how-title">
        <div className="mx-auto max-w-screen-xl">
          <div className="max-w-2xl">
            <p className="eyebrow">Comment ça marche</p>
            <h2 id="how-title" className="mt-4 font-display text-[34px] font-medium leading-[1.05] sm:text-[48px]">
              Quatre étapes, zéro chapeau plein de papiers.
            </h2>
          </div>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ title, text }, i) => (
              <motion.li key={title} {...rise} transition={{ duration: 0.45, delay: i * 0.07 }} className="border-t border-camp-ink/15 pt-6">
                <span className="font-display text-[56px] font-light leading-none text-camp-ember">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-display text-[21px] font-semibold">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-camp-bark">{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Formules ─────────────────────────────────────────── */}
      <section className="bg-camp-sand/60 px-5 py-20 sm:px-6 sm:py-28" aria-labelledby="formules-title">
        <div className="mx-auto max-w-screen-xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="eyebrow">Formules prêtes</p>
              <h2 id="formules-title" className="mt-4 font-display text-[34px] font-medium leading-[1.05] sm:text-[48px]">
                Choisis ton genre d’échange.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-camp-bark">
              Chaque formule règle la durée, les rappels et le budget pour toi. Tu peux tout ajuster après.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FORMULES.map((f, i) => (
              <motion.article key={f.name} {...rise} transition={{ duration: 0.45, delay: i * 0.06 }} className="ticket flex flex-col">
                <div className="flex-1 px-6 pb-6 pt-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-eyebrow text-camp-bark">Formule {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-display text-[24px] font-semibold leading-tight">{f.name}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-camp-bark">{f.text}</p>
                </div>
                <div className="perforation mx-5" />
                <p className="px-6 py-4 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-camp-pine">{f.meta}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── L’app en vrai ────────────────────────────────────── */}
      <section className="px-5 py-20 sm:px-6 sm:py-28" aria-labelledby="tour-title">
        <div className="mx-auto max-w-screen-xl">
          <div className="max-w-2xl">
            <p className="eyebrow">Sur ton téléphone</p>
            <h2 id="tour-title" className="mt-4 font-display text-[34px] font-medium leading-[1.05] sm:text-[48px]">
              Tout le monde suit la partie, même ta tante.
            </h2>
          </div>
          <div className="scrollbar-none -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {SCREENSHOTS.map(({ src, alt, caption }, i) => (
              <motion.figure key={src} {...rise} transition={{ duration: 0.5, delay: i * 0.07 }} className="w-[68%] shrink-0 snap-center sm:w-auto">
                <div className="overflow-hidden rounded-[28px] border-[5px] border-camp-ink bg-camp-ink shadow-lift">
                  <img src={src} alt={alt} loading="lazy" className="block aspect-[390/780] w-full rounded-[23px] object-cover object-top" />
                </div>
                <figcaption className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-eyebrow text-camp-bark">
                  <span className="text-camp-ember">{String(i + 1).padStart(2, '0')}</span> {caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Fonctionnalités ──────────────────────────────────── */}
      <section className="border-t border-camp-ink/10 px-5 py-20 sm:px-6 sm:py-28" aria-labelledby="features-title">
        <div className="mx-auto grid max-w-screen-xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Tout est inclus</p>
            <h2 id="features-title" className="mt-4 font-display text-[34px] font-medium leading-[1.05] sm:text-[48px]">
              Tout ce qu’il faut, rien de trop.
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-camp-bark">
              Tes données restent les tiennes : pas de pub, pas de revente. Tu peux tout exporter ou tout effacer, comme le prévoit la Loi 25.
            </p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-camp-ink/10 py-7">
                <Icon className="h-5 w-5 text-camp-ember" strokeWidth={1.75} />
                <h3 className="mt-4 font-display text-[19px] font-semibold">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-camp-bark">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Appel final ──────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-camp-pine px-5 pb-40 pt-20 text-camp-cream sm:px-6 sm:pt-28">
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="eyebrow !text-camp-sun">À toi de jouer</p>
          <h2 className="mt-5 font-display text-[38px] font-medium leading-[1.02] tracking-tight sm:text-[56px]">
            Ta gang mérite mieux qu’un chapeau plein de papiers.
          </h2>
          <Link to={primaryCta.to} className="btn-ember mt-10 inline-flex !px-7 !py-4 !text-base">
            {primaryCta.label} <ArrowUpRight className="h-[18px] w-[18px]" />
          </Link>
        </div>
        <CampScene tone="night" className="pointer-events-none absolute bottom-0 left-0 h-28 w-full" />
      </section>
    </div>
  );
}
