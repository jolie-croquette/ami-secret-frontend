import { useTranslation } from 'react-i18next';
import { useSwitchLang } from '@/i18n/useSwitchLang';
import { useLang } from '@/i18n/navigation';

/**
 * Bascule FR / EN : affiche la même page dans l'autre langue et mémorise le
 * choix. Même allure que les boutons icône de l'en-tête.
 */
export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  const lang = useLang();
  const switchLang = useSwitchLang();
  const other = lang === 'en' ? 'fr' : 'en';

  return (
    <button
      type="button"
      onClick={() => switchLang(other)}
      lang={other}
      aria-label={t('language.switchTo')}
      title={t('language.switchTo')}
      className={`icon-btn w-auto min-w-9 px-2 font-mono text-[12px] font-semibold tracking-wide ${className}`}
    >
      {other.toUpperCase()}
    </button>
  );
}
