import { useTranslation } from 'react-i18next';
import { Link } from '@/i18n/router';
import { ArrowLeft, Check, Gift } from 'lucide-react';

const CHANGES = ['name', 'look', 'avatar', 'wishlist', 'create'] as const;
const SAME = ['people', 'address', 'account', 'free'] as const;

/** Page publique qui explique le passage d'Ami Secret à Kidonne. */
export default function NewName() {
  const { t } = useTranslation('landing', { keyPrefix: 'newName' });
  return (
    <div className="min-h-screen bg-camp-cream bg-topo px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-camp-pine hover:text-camp-pine-dark"
        >
          <ArrowLeft className="h-4 w-4" /> {t('back')}
        </Link>

        <article className="card-sign p-7 sm:p-10" data-testid="new-name-page">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-camp-ember/15 text-camp-ember">
              <Gift className="h-5 w-5" />
            </span>
            <h1 className="font-display text-3xl font-semibold text-camp-ink">
              {t('title')}
            </h1>
          </div>

          <p className="mb-8 text-[15.5px] leading-relaxed text-camp-ink">
            {t('intro')}
          </p>

          <section className="mb-8">
            <h2 className="mb-3 font-display text-lg font-bold text-camp-pine-dark">{t('changesTitle')}</h2>
            <ul className="space-y-2.5">
              {CHANGES.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[15px] text-camp-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-camp-ember" />
                  <span>{t(`changes.${c}`)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="mb-3 font-display text-lg font-bold text-camp-pine-dark">{t('sameTitle')}</h2>
            <ul className="space-y-2.5">
              {SAME.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[15px] text-camp-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-camp-pine" />
                  <span>{t(`same.${c}`)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 font-display text-lg font-bold text-camp-pine-dark">{t('whyTitle')}</h2>
            <p className="text-[15px] leading-relaxed text-camp-ink">
              {t('why')}
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
