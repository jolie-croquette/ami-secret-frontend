import { useTranslation } from 'react-i18next';
import { Heart, Shuffle, Gift, Users } from 'lucide-react';
import { Link } from '@/i18n/router';
import { PaperSlip } from '@/components/visuals/CampVisuals';

const STEPS = [
  { key: 'create', icon: Users },
  { key: 'draw', icon: Shuffle },
  { key: 'give', icon: Gift },
] as const;

const IDEAS = ['coffee', 'plant', 'note', 'snack', 'desk', 'playlist'] as const;

const FAQ = ['awkward', 'cost', 'account', 'when', 'remote'] as const;

/**
 * /saint-valentin — page d'occasion pour Google : un échange d'attentions
 * anonyme entre collègues le 14 février. Le bouton ouvre la création de partie
 * avec la formule « Saint-Valentin au bureau » déjà choisie.
 */
export default function ValentinePage() {
  const { t } = useTranslation('landing', { keyPrefix: 'valentine' });
  const createTo = '/game/create?formule=saint-valentin-bureau';

  return (
    <div className="bg-camp-cream text-camp-ink">
      <section className="border-b border-camp-ink/10 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:pb-24 lg:pt-20">
          <div>
            <p className="flex items-center gap-2 font-semibold text-camp-ember-dark">
              <Heart className="h-5 w-5" /> {t('kicker')}
            </p>
            <h1 className="wide mt-3 max-w-[15ch] text-[42px] leading-[0.98] sm:text-[60px]">{t('title')}</h1>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-camp-bark">{t('body')}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to={createTo} className="btn-ember px-6 py-4 text-[16px]">{t('cta')}</Link>
              <Link to="/game/join" className="btn-ghost px-6 py-4 text-[16px]">{t('ctaCode')}</Link>
            </div>
            <p className="mt-3 text-sm text-camp-bark">{t('free')}</p>
          </div>
          <div className="relative mx-auto h-[300px] w-full max-w-[380px]" aria-hidden>
            <PaperSlip
              name={t('slip.name')}
              likes={t('slip.likes')}
              avoid={t('slip.avoid')}
              budget={t('slip.budget')}
              className="absolute left-1/2 top-6 -translate-x-1/2 rotate-[4deg]"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8" aria-labelledby="how-title">
        <div className="mx-auto max-w-6xl">
          <h2 id="how-title" className="text-[32px] leading-[1.05] sm:text-[40px]">{t('how.title')}</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {STEPS.map(({ key, icon: Icon }, i) => (
              <li key={key} className="card-sign p-6">
                <Icon className="h-6 w-6 text-camp-ember" />
                <p className="mt-3 font-semibold">{i + 1}. {t(`how.${key}.title`)}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-camp-bark">{t(`how.${key}.text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-camp-ink/10 bg-white px-5 py-16 sm:px-8" aria-labelledby="ideas-title">
        <div className="mx-auto max-w-6xl">
          <h2 id="ideas-title" className="text-[32px] leading-[1.05] sm:text-[40px]">{t('ideas.title')}</h2>
          <p className="mt-3 max-w-xl text-camp-bark">{t('ideas.intro')}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {IDEAS.map((key) => (
              <li key={key} className="rounded-md border border-camp-ink/10 bg-camp-paper p-4 text-[15px]">
                {t(`ideas.list.${key}`)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8" aria-labelledby="faq-title">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq-title" className="text-[32px] leading-[1.05] sm:text-[40px]">{t('faq.title')}</h2>
          <dl className="mt-8 divide-y divide-camp-ink/10 border-y border-camp-ink/10">
            {FAQ.map((key) => (
              <div key={key} className="py-5">
                <dt className="font-semibold">{t(`faq.${key}.q`)}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-camp-bark">{t(`faq.${key}.a`)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 text-center">
            <Link to={createTo} className="btn-ember px-6 py-4 text-[16px]">{t('cta')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
