import { useTranslation } from 'react-i18next';
import { Link } from '@/i18n/router';
import { LogoMark } from '@/components/visuals/CampVisuals';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer role="contentinfo" className="w-full border-t border-camp-ink/10 bg-white text-camp-ink">
      <div className="mx-auto flex max-w-screen-xl flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <LogoMark className="h-8 w-8" />
          <div>
            <p className="text-[17px] font-semibold">{t('brand')}</p>
            <p className="text-[13.5px] text-camp-bark">{t('footer.madeBy', { year })}</p>
            <Link to="/nouveau-nom" className="text-[13.5px] text-camp-bark underline underline-offset-2 hover:text-camp-ink">
              {t('footer.formerly')}
            </Link>
          </div>
        </div>
        <nav aria-label={t('footer.navLabel')} className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14.5px] text-camp-bark">
          <Link to="/game/create" className="hover:text-camp-ink hover:underline">{t('footer.create')}</Link>
          <Link to="/game/join" className="hover:text-camp-ink hover:underline">{t('footer.join')}</Link>
          <Link to="/privacy" className="hover:text-camp-ink hover:underline">{t('footer.privacy')}</Link>
          <Link to="/terms" className="hover:text-camp-ink hover:underline">{t('footer.terms')}</Link>
          <LanguageSwitcher />
        </nav>
      </div>
    </footer>
  );
}
