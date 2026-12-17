import { useTranslation } from 'react-i18next';
import { LogoMark } from '@/components/visuals/CampVisuals';

/** Écran de chargement plein écran. */
export function CampLoader({ label }: { label?: string }) {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4" role="status" aria-live="polite">
      <LogoMark className="h-12 w-12 motion-safe:animate-pulse" />
      <p className="text-[14px] text-camp-bark">{label ?? t('loading')}</p>
    </div>
  );
}

export default CampLoader;
