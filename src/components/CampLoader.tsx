import { LogoMark } from '@/components/visuals/CampVisuals';

/** Écran de chargement plein écran. */
export function CampLoader({ label = 'Chargement…' }: { label?: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4" role="status" aria-live="polite">
      <LogoMark className="h-12 w-12 animate-pulse" />
      <p className="font-mono text-[11px] uppercase tracking-eyebrow text-camp-bark">{label}</p>
    </div>
  );
}

export default CampLoader;
