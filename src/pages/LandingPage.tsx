import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from '@/i18n/router';
import { AuthContext } from '@/context/AuthContext';
import { PaperSlip, Tuque } from '@/components/visuals/CampVisuals';

/** Un vrai échange, du début à la fin : c'est plus clair qu'un « comment ça marche ». */
const TIMELINE = ['create', 'fill', 'draw', 'day'] as const;

const FORMULES = ['once', 'weeks', 'monthly', 'custom'] as const;

const FEATURES = ['rules', 'wishes', 'hints', 'reminders'] as const;

const SCREENSHOTS = [
  { key: 'dashboard', src: '/screenshots/app-dashboard.png' },
  { key: 'lobby', src: '/screenshots/app-lobby.png' },
  { key: 'chat', src: '/screenshots/app-chat.png' },
] as const;

export default function LandingPage() {
  const { t } = useTranslation('landing');
  const auth = useContext(AuthContext);
  const user = auth?.user;

  const primaryCta = user
    ? { to: '/dashboard', label: t('hero.ctaGames') }
    : { to: '/login?mode=signup', label: t('hero.ctaSignup') };

  return (
    <div className="bg-camp-cream text-camp-ink">
      {/* ── Ouverture ────────────────────────────────────────── */}
      <section className="border-b border-camp-ink/10 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pb-24 lg:pt-20">
          <div>
            <h1 className="wide max-w-[13ch] text-[44px] leading-[0.98] sm:text-[64px] lg:text-[76px]">
              {t('hero.title')}
            </h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-camp-bark sm:text-[18px]">
              {t('hero.body')}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to={primaryCta.to} className="btn-ember px-6 py-4 text-[16px]">
                {primaryCta.label}
              </Link>
              <Link to="/game/join" className="btn-ghost px-6 py-4 text-[16px]">
                {t('hero.ctaCode')}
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
              {t('timeline.title')}
            </h2>
            <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-camp-bark">
              {t('timeline.occasions')}
            </p>
          </div>
          <ol className="divide-y divide-camp-ink/10 border-y border-camp-ink/10">
            {TIMELINE.map((key) => (
              <li key={key} className="grid gap-1 py-5 sm:grid-cols-[150px_1fr] sm:gap-6">
                <span className="font-semibold text-camp-ember-dark">{t(`timeline.steps.${key}.date`)}</span>
                <span className="text-[16px] leading-relaxed">{t(`timeline.steps.${key}.text`)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── L’app, pour vrai ─────────────────────────────────── */}
      <section className="bg-camp-ink px-5 py-16 text-white sm:px-8 sm:py-24" aria-labelledby="tour-title">
        <div className="mx-auto max-w-6xl">
          <h2 id="tour-title" className="max-w-xl text-[32px] leading-[1.05] sm:text-[42px]">
            {t('tour.title')}
          </h2>
          <div className="scrollbar-none -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0">
            {SCREENSHOTS.map(({ key, src }) => (
              <figure key={src} className="w-[72%] shrink-0 snap-center sm:w-auto">
                <div className="overflow-hidden rounded-[26px] border-[6px] border-[#2b2e34] bg-[#2b2e34]">
                  <img src={src} alt={t(`tour.shots.${key}.alt`)} loading="lazy" className="block aspect-[390/760] w-full rounded-[20px] object-cover object-top" />
                </div>
                <figcaption className="mt-3 text-[15px] text-white/75">{t(`tour.shots.${key}.caption`)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── Formules ─────────────────────────────────────────── */}
      <section className="px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="formules-title">
        <div className="mx-auto max-w-6xl">
          <h2 id="formules-title" className="max-w-xl text-[32px] leading-[1.05] sm:text-[42px]">
            {t('formulas.title')}
          </h2>
          <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-camp-bark">
            {t('formulas.body')}
          </p>
          <div className="mt-10 overflow-hidden rounded-lg border border-camp-ink/15 bg-white">
            <table className="w-full text-left text-[15px]">
              <thead className="hidden bg-camp-sand/60 text-[14px] text-camp-bark sm:table-header-group">
                <tr>
                  <th className="px-5 py-3 font-semibold">{t('formulas.colName')}</th>
                  <th className="px-5 py-3 font-semibold">{t('formulas.colHow')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-camp-ink/10">
                {FORMULES.map((f) => (
                  <tr key={f} className="block px-5 py-4 sm:table-row sm:p-0">
                    <td className="block sm:table-cell sm:w-[42%] sm:px-5 sm:py-4">
                      <span className="block font-semibold">{t(`formulas.items.${f}.name`)}</span>
                      <span className="block text-[14px] text-camp-bark">{t(`formulas.items.${f}.note`)}</span>
                    </td>
                    <td className="mt-1 block text-[14.5px] sm:table-cell sm:px-5 sm:py-4 sm:text-[15px]">{t(`formulas.items.${f}.rythme`)}</td>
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
            {t('features.title')}
          </h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f}>
                <dt className="text-[17px] font-semibold">{t(`features.items.${f}.title`)}</dt>
                <dd className="mt-1.5 text-[15.5px] leading-relaxed text-camp-bark">{t(`features.items.${f}.text`)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="mx-auto mt-14 max-w-6xl border-t border-camp-ink/10 pt-6 text-[14.5px] text-camp-bark">
          {t('features.privacy')}
        </p>
      </section>

      {/* ── Dernier appel ────────────────────────────────────── */}
      <section className="bg-camp-ember px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="wide max-w-[16ch] text-[36px] leading-[1] sm:text-[52px]">
            {t('finalCta.title')}

          </h2>
          <Link to={primaryCta.to} className="btn bg-white px-6 py-4 text-[16px] text-camp-ink hover:bg-camp-cream">
            {primaryCta.label}
          </Link>
        </div>
      </section>
    </div>
  );
}
