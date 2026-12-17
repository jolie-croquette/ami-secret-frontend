import { useContext, useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from '@/i18n/router';
import { useNavigate } from '@/i18n/navigation';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { AuthContext } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { UserRound, LayoutGrid, LogIn, Plus, LogOut, ChevronDown, ShieldCheck, CircleHelp } from 'lucide-react';
import NotificationBell from '@/components/NotificationBell';
import { OPEN_TUTORIAL_EVENT } from '@/components/MobileTutorial';
import { isMobileDevice } from '@/lib/pwa';
import { LogoMark } from '@/components/visuals/CampVisuals';
import Avatar from '@/components/Avatar';

function capitalizeWords(s?: string) {
  if (!s) return '';
  return s
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export default function Header() {
  const { t } = useTranslation();
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const close = () => setOpen(false);

  const handleLogout = () => {
    auth?.logout?.();
    close();
    navigate('/', { replace: true });
  };

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) close();
    };
    const onEsc = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const userName = capitalizeWords(auth?.user?.name) || t('nav.myAccount');

  const menuItems = [
    { to: '/profile', icon: UserRound, label: t('nav.profile') },
    { to: '/dashboard', icon: LayoutGrid, label: t('nav.games') },
    { to: '/game/join', icon: LogIn, label: t('nav.joinGame') },
    { to: '/game/create', icon: Plus, label: t('nav.createGame') },
    ...(auth?.isAdmin ? [{ to: '/admin', icon: ShieldCheck, label: t('nav.admin') }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-camp-ink/10 bg-white">
      <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 sm:px-6">
        <Link to={auth?.user ? '/dashboard' : '/'} className="group flex items-center gap-2.5" aria-label={t('nav.homeLabel')}>
          <LogoMark className="h-9 w-9 " />
          <span className="whitespace-nowrap font-display text-[19px] font-semibold tracking-tight text-camp-ink sm:text-[21px]">
            {t('brand')}
          </span>
        </Link>

        {!auth?.user && (
          <nav className="flex items-center gap-1.5 sm:gap-3">
            <LanguageSwitcher />
            <Link
              to="/login"
              className="whitespace-nowrap rounded-lg border border-camp-ink/15 px-3 py-2 text-sm font-semibold text-camp-ink/85 transition hover:bg-camp-ink/5 hover:text-camp-ink sm:border-transparent"
            >
              {t('nav.login')}
            </Link>
            <Link to="/login?mode=signup" className="btn-primary hidden !px-4 !py-2.5 !text-sm sm:inline-flex">
              {t('nav.getStarted')}
            </Link>
          </nav>
        )}

        {auth?.user && (
          <div className="flex items-center gap-2">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            {isMobileDevice() && (
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event(OPEN_TUTORIAL_EVENT))}
                aria-label={t('nav.helpLabel')}
                title={t('nav.help')}
                className="icon-btn"
              >
                <CircleHelp className="h-5 w-5" />
              </button>
            )}
            <NotificationBell />
            <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={open}
              className="flex h-9 items-center gap-2 rounded-xl border border-camp-ink/10 bg-camp-paper py-1 pl-1 pr-2 font-body font-semibold text-camp-ink transition hover:border-camp-ink/25"
            >
              <Avatar name={auth?.user?.name} url={auth?.user?.avatarUrl} size="xs" />
              <span className="hidden sm:inline text-sm">{userName}</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {open && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16 }}
                  className="card-sign absolute right-0 mt-2 w-60 overflow-hidden p-1.5 shadow-lift"
                >
                  {menuItems.map(({ to, icon: Icon, label }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={close}
                      role="menuitem"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-camp-ink hover:bg-camp-ink/5"
                    >
                      <Icon className="h-4 w-4 text-camp-bark" />
                      {label}
                    </Link>
                  ))}
                  <div className="my-1 border-t border-camp-ink/10" />
                  <button
                    onClick={handleLogout}
                    role="menuitem"
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-camp-berry hover:bg-camp-berry/5"
                  >
                    <LogOut className="h-4 w-4" />
                    {t('nav.logout')}

                  </button>
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
