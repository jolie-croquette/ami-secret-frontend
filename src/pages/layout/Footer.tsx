import { Link } from 'react-router-dom';
import { LogoMark } from '@/components/visuals/CampVisuals';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer role="contentinfo" className="w-full border-t border-camp-ink/10 bg-white text-camp-ink">
      <div className="mx-auto flex max-w-screen-xl flex-col gap-6 px-5 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <LogoMark className="h-8 w-8" />
          <div>
            <p className="text-[17px] font-semibold">Kidonne</p>
            <p className="text-[13.5px] text-camp-bark">Fait au Québec par Splash, {year}.</p>
            <Link to="/nouveau-nom" className="text-[13.5px] text-camp-bark underline underline-offset-2 hover:text-camp-ink">
              Anciennement Ami Secret
            </Link>
          </div>
        </div>
        <nav aria-label="Liens du pied de page" className="flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] text-camp-bark">
          <Link to="/game/create" className="hover:text-camp-ink hover:underline">Créer une partie</Link>
          <Link to="/game/join" className="hover:text-camp-ink hover:underline">Rejoindre</Link>
          <Link to="/privacy" className="hover:text-camp-ink hover:underline">Confidentialité</Link>
          <Link to="/terms" className="hover:text-camp-ink hover:underline">Conditions d'utilisation</Link>
        </nav>
      </div>
    </footer>
  );
}
