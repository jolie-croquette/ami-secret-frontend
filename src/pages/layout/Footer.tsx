import { Link } from 'react-router-dom';
import { LogoMark } from '@/components/visuals/CampVisuals';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer role="contentinfo" className="w-full bg-camp-night text-camp-cream">
      <div className="mx-auto max-w-screen-xl px-5 pb-8 pt-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-8 w-8" />
              <p className="font-display text-xl font-semibold tracking-tight">Ami Secret</p>
            </div>
            <p className="mt-4 font-display text-[22px] italic leading-snug text-camp-cream/85">
              Le chapeau plein de papiers, en mieux.
            </p>
          </div>
          <nav aria-label="Liens du pied de page" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-camp-cream/70">
            <Link to="/game/create" className="transition-colors hover:text-camp-cream">Créer une partie</Link>
            <Link to="/game/join" className="transition-colors hover:text-camp-cream">Rejoindre</Link>
            <Link to="/privacy" className="transition-colors hover:text-camp-cream">Confidentialité</Link>
            <Link to="/terms" className="transition-colors hover:text-camp-cream">Conditions d'utilisation</Link>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-camp-cream/10 pt-6 font-mono text-[11px] uppercase tracking-eyebrow text-camp-cream/45 sm:flex-row sm:justify-between">
          <p>© {year} Ami Secret · Fait au Québec par Splash (Xavier Samson)</p>
          <p>Gratuit · Sans pub · Conforme à la Loi 25</p>
        </div>
      </div>
    </footer>
  );
}
